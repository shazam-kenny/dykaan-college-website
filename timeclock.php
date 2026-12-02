<?php
// timeclock.php - Staff Clock In / Clock Out & Shift Attendance
if (file_exists(__DIR__ . '/auth.php')) {
    require_once __DIR__ . '/auth.php';
} else {
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
    require_once __DIR__ . '/db_connect.php';
}

date_default_timezone_set('Africa/Nairobi');

$tenant_id = (int)($_SESSION['tenant_id'] ?? 0);
$user_id   = (int)($_SESSION['user_id'] ?? 0);
$role      = strtolower(trim((string)($_SESSION['role'] ?? 'cashier')));
$full_name = $_SESSION['full_name'] ?? $_SESSION['username'] ?? 'Staff Member';
$business  = $_SESSION['business_name'] ?? 'Bookshop Workspace';

if ($tenant_id <= 0 || $user_id <= 0) {
    header('Location: index.php');
    exit();
}

if (empty($_SESSION['csrf'])) {
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
}

if (!function_exists('e')) {
    function e($v): string {
        return htmlspecialchars((string)$v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }
}

// 1. Auto-create timeclock table on first load
try {
    $pdo->exec("CREATE TABLE IF NOT EXISTS staff_timeclock (
        id INT AUTO_INCREMENT PRIMARY KEY,
        tenant_id INT NOT NULL,
        user_id INT NOT NULL,
        clock_in DATETIME NOT NULL,
        clock_out DATETIME NULL,
        duration_minutes INT NULL,
        ip_address VARCHAR(45) NULL,
        notes VARCHAR(255) NULL,
        INDEX idx_tenant_user (tenant_id, user_id),
        INDEX idx_open_shift (tenant_id, user_id, clock_out)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");
} catch (PDOException $e) {
    error_log('Timeclock table init error: ' . $e->getMessage());
}

function get_open_shift(PDO $pdo, int $tid, int $uid) {
    $stmt = $pdo->prepare("SELECT * FROM staff_timeclock WHERE tenant_id = ? AND user_id = ? AND clock_out IS NULL ORDER BY id DESC LIMIT 1");
    $stmt->execute([$tid, $uid]);
    return $stmt->fetch(PDO::FETCH_ASSOC);
}

$open_shift        = get_open_shift($pdo, $tenant_id, $user_id);
$required_redirect = isset($_GET['required']);

// 2. Handle POST Actions (CSRF Protected)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!hash_equals($_SESSION['csrf'], (string)($_POST['csrf'] ?? ''))) {
        $_SESSION['tc_flash'] = ['type' => 'err', 'msg' => 'Security token expired. Please try again.'];
        header('Location: timeclock.php' . ($required_redirect ? '?required=1' : ''));
        exit();
    }

    $action = (string)($_POST['action'] ?? '');
    $now    = date('Y-m-d H:i:s');
    $ip     = substr((string)($_SERVER['REMOTE_ADDR'] ?? ''), 0, 45);

    // --- CLOCK IN ---
    if ($action === 'clock_in') {
        if ($open_shift) {
            $_SESSION['tc_flash'] = ['type' => 'warn', 'msg' => 'You are already clocked in.'];
        } else {
            $ins = $pdo->prepare("INSERT INTO staff_timeclock (tenant_id, user_id, clock_in, ip_address) VALUES (?, ?, ?, ?)");
            $ins->execute([$tenant_id, $user_id, $now, $ip]);
            unset($_SESSION['owner_pos_bypass']);

            if (!empty($_POST['redirect_pos'])) {
                header('Location: pos.php');
                exit();
            }
            $_SESSION['tc_flash'] = ['type' => 'ok', 'msg' => 'Clocked in at ' . date('h:i A') . '. POS access is now unlocked.'];
        }
        header('Location: timeclock.php');
        exit();
    }

    // --- CLOCK OUT ---
    if ($action === 'clock_out') {
        if (!$open_shift) {
            $_SESSION['tc_flash'] = ['type' => 'warn', 'msg' => 'No active shift found to clock out from.'];
        } else {
            $mins = max(1, (int)round((strtotime($now) - strtotime($open_shift['clock_in'])) / 60));
            $upd  = $pdo->prepare("UPDATE staff_timeclock SET clock_out = ?, duration_minutes = ? WHERE id = ? AND tenant_id = ? AND user_id = ?");
            $upd->execute([$now, $mins, (int)$open_shift['id'], $tenant_id, $user_id]);
            unset($_SESSION['owner_pos_bypass']);

            $hrs = floor($mins / 60);
            $rem = $mins % 60;
            $dur_text = ($hrs > 0 ? "{$hrs}h " : '') . "{$rem}m";
            $_SESSION['tc_flash'] = ['type' => 'ok', 'msg' => 'Clocked out at ' . date('h:i A') . " (Shift duration: {$dur_text})."];
        }
        header('Location: timeclock.php');
        exit();
    }

    // --- OWNER / ADMIN BYPASS ---
    if ($action === 'owner_bypass' && in_array($role, ['owner', 'admin'], true)) {
        $_SESSION['owner_pos_bypass'] = true;
        header('Location: pos.php');
        exit();
    }
}

$flash = $_SESSION['tc_flash'] ?? null;
unset($_SESSION['tc_flash']);

// 3. Personal Shift History
$my_shifts = [];
try {
    $st = $pdo->prepare("SELECT * FROM staff_timeclock WHERE tenant_id = ? AND user_id = ? ORDER BY id DESC LIMIT 15");
    $st->execute([$tenant_id, $user_id]);
    $my_shifts = $st->fetchAll(PDO::FETCH_ASSOC);
} catch (PDOException $e) {}

// 4. Team Live Attendance (Owners, Admins, Managers)
$is_manager  = in_array($role, ['owner', 'admin', 'manager'], true);
$team_shifts = [];
if ($is_manager) {
    try {
        $tq = $pdo->prepare("
            SELECT tc.*, COALESCE(NULLIF(u.full_name, ''), u.username) AS staff_name, u.role AS staff_role
            FROM staff_timeclock tc
            JOIN users u ON u.id = tc.user_id AND u.tenant_id = tc.tenant_id
            WHERE tc.tenant_id = ? AND (tc.clock_out IS NULL OR DATE(tc.clock_in) = CURDATE())
            ORDER BY (tc.clock_out IS NULL) DESC, tc.clock_in DESC
            LIMIT 30
        ");
        $tq->execute([$tenant_id]);
        $team_shifts = $tq->fetchAll(PDO::FETCH_ASSOC);
    } catch (PDOException $e) {}
}

function fmt_duration(?int $mins): string {
    if ($mins === null) return 'Active';
    $h = floor($mins / 60);
    $m = $mins % 60;
    return ($h > 0 ? $h . 'h ' : '') . $m . 'm';
}
?>
<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Staff Timeclock | <?= e($business) ?></title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root { --bg-main: #0b0f19; --c-card: #151b26; --c-text: #e8ecf3; --c-muted: #8b95a7; --c-line: rgba(255,255,255,0.09); --c-accent: #00e5ff; }
        body { background: var(--bg-main); color: var(--c-text); font-family: 'Poppins', sans-serif; margin: 0; }
        .main-content { margin-left: 260px; padding: 36px; }
        @media (max-width: 991px) { .main-content { margin-left: 0; padding: 20px; } }

        .tc-card { background: var(--c-card); border: 1px solid var(--c-line); border-radius: 16px; padding: 28px; margin-bottom: 24px; }
        .clock-display { font-family: 'JetBrains Mono', monospace; font-size: 2.6rem; font-weight: 700; color: var(--c-accent); letter-spacing: 1px; }
        .status-pill { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 30px; font-size: 0.82rem; font-weight: 700; text-transform: uppercase; }
        .status-in { background: rgba(16, 185, 129, 0.15); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.35); }
        .status-out { background: rgba(245, 165, 36, 0.15); color: #f5a524; border: 1px solid rgba(245, 165, 36, 0.35); }
        .dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
        .dot-in { background: #10b981; box-shadow: 0 0 8px #10b981; }
        .dot-out { background: #f5a524; }

        .btn-clock-in { background: #10b981; color: #04130d; border: 0; padding: 14px 32px; border-radius: 12px; font-weight: 700; font-size: 1.05rem; cursor: pointer; transition: 0.2s; display: inline-flex; align-items: center; gap: 10px; }
        .btn-clock-in:hover { background: #34d399; transform: translateY(-1px); }
        .btn-clock-out { background: #ef4444; color: #fff; border: 0; padding: 14px 32px; border-radius: 12px; font-weight: 700; font-size: 1.05rem; cursor: pointer; transition: 0.2s; display: inline-flex; align-items: center; gap: 10px; }
        .btn-clock-out:hover { background: #f87171; transform: translateY(-1px); }
        .btn-pos-go { background: var(--c-accent); color: #000; border: 0; padding: 14px 26px; border-radius: 12px; font-weight: 700; font-size: 1rem; text-decoration: none; display: inline-flex; align-items: center; gap: 8px; }
        .btn-pos-go:hover { background: #33ebff; color: #000; }

        .tbl { width: 100%; border-collapse: collapse; }
        .tbl th { padding: 12px 14px; font-size: 0.75rem; text-transform: uppercase; color: var(--c-muted); border-bottom: 1px solid var(--c-line); text-align: left; }
        .tbl td { padding: 13px 14px; border-bottom: 1px solid var(--c-line); font-size: 0.9rem; }
        .tbl tr:last-child td { border-bottom: 0; }
    </style>
</head>
<body>

<?php if (file_exists(__DIR__ . '/sidebar.php')) include 'sidebar.php'; ?>

<div class="main-content">
    <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <div>
            <h1 class="fw-bold mb-1 h3"><i class="fas fa-user-clock me-2 text-info"></i> Staff Timeclock</h1>
            <p class="text-muted mb-0">Signed in as <strong class="text-white"><?= e($full_name) ?></strong> (<?= e(ucfirst($role)) ?>)</p>
        </div>
        <div class="text-end">
            <span class="status-pill <?= $open_shift ? 'status-in' : 'status-out' ?>">
                <span class="dot <?= $open_shift ? 'dot-in' : 'dot-out' ?>"></span>
                <?= $open_shift ? 'On Shift (POS Unlocked)' : 'Off Shift (POS Locked)' ?>
            </span>
        </div>
    </div>

    <?php if ($required_redirect && !$open_shift): ?>
        <div class="alert border-0 rounded-3 mb-4 d-flex justify-content-between align-items-center flex-wrap gap-3" style="background: rgba(245, 165, 36, 0.12); border-left: 4px solid #f5a524 !important; color: #fbbf24;">
            <div>
                <h6 class="fw-bold mb-1"><i class="fas fa-lock me-2"></i> Clock-In Required to Access POS</h6>
                <p class="mb-0 small text-light opacity-75">Please clock in below to start your shift and unlock the Point of Sale register.</p>
            </div>
            <?php if (in_array($role, ['owner', 'admin'], true)): ?>
                <form method="POST" class="m-0">
                    <input type="hidden" name="csrf" value="<?= e($_SESSION['csrf']) ?>">
                    <input type="hidden" name="action" value="owner_bypass">
                    <button type="submit" class="btn btn-sm btn-outline-warning fw-semibold">Owner Bypass &rarr; Open POS</button>
                </form>
            <?php endif; ?>
        </div>
    <?php endif; ?>

    <?php if ($flash): ?>
        <div class="alert border-0 rounded-3 mb-4 <?= $flash['type'] === 'err' ? 'bg-danger bg-opacity-25 text-danger' : 'bg-success bg-opacity-25 text-success' ?>">
            <i class="fas <?= $flash['type'] === 'err' ? 'fa-circle-exclamation' : 'fa-circle-check' ?> me-2"></i>
            <?= e($flash['msg']) ?>
        </div>
    <?php endif; ?>

    <!-- Main Clock-In / Clock-Out Card -->
    <div class="tc-card text-center py-4">
        <div class="text-muted small text-uppercase fw-bold mb-1"><?= date('l, d F Y') ?> (EAT)</div>
        <div class="clock-display mb-2" id="liveClock"><?= date('h:i:s A') ?></div>

        <?php if ($open_shift): ?>
            <p class="text-muted mb-4">
                Shift started at <strong class="text-white"><?= date('h:i A', strtotime($open_shift['clock_in'])) ?></strong>
                &bull; Elapsed: <span class="text-info font-monospace fw-bold" id="shiftTimer" data-start="<?= strtotime($open_shift['clock_in']) ?>">00:00:00</span>
            </p>
            <div class="d-flex justify-content-center flex-wrap gap-3">
                <a href="pos.php" class="btn-pos-go">
                    <i class="fas fa-cash-register"></i> Open POS Register
                </a>
                <form method="POST" class="m-0" onsubmit="return confirm('Clock out now? Your POS access will be locked until your next shift.');">
                    <input type="hidden" name="csrf" value="<?= e($_SESSION['csrf']) ?>">
                    <input type="hidden" name="action" value="clock_out">
                    <button type="submit" class="btn-clock-out">
                        <i class="fas fa-right-from-bracket"></i> Clock Out
                    </button>
                </form>
            </div>
        <?php else: ?>
            <p class="text-muted mb-4">You are currently off shift. Clock in to unlock the POS terminal.</p>
            <form method="POST" class="m-0">
                <input type="hidden" name="csrf" value="<?= e($_SESSION['csrf']) ?>">
                <input type="hidden" name="action" value="clock_in">
                <?php if ($required_redirect): ?>
                    <input type="hidden" name="redirect_pos" value="1">
                <?php endif; ?>
                <button type="submit" class="btn-clock-in">
                    <i class="fas fa-play"></i> <?= $required_redirect ? 'Clock In & Enter POS' : 'Clock In Now' ?>
                </button>
            </form>
        <?php endif; ?>
    </div>

    <div class="row g-4">
        <div class="<?= $is_manager ? 'col-lg-6' : 'col-12' ?>">
            <div class="tc-card h-100">
                <h5 class="fw-bold mb-3 pb-2 border-bottom border-secondary border-opacity-25">
                    <i class="fas fa-history me-2 text-info"></i> My Recent Shifts
                </h5>
                <div class="table-responsive">
                    <table class="tbl">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Clock In</th>
                                <th>Clock Out</th>
                                <th>Duration</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php if (!$my_shifts): ?>
                                <tr><td colspan="4" class="text-muted text-center py-4">No shift records yet.</td></tr>
                            <?php endif; ?>
                            <?php foreach ($my_shifts as $s): ?>
                                <tr>
                                    <td><?= date('d M Y', strtotime($s['clock_in'])) ?></td>
                                    <td class="font-monospace text-success"><?= date('h:i A', strtotime($s['clock_in'])) ?></td>
                                    <td class="font-monospace">
                                        <?= $s['clock_out'] ? date('h:i A', strtotime($s['clock_out'])) : '<span class="badge bg-success bg-opacity-25 text-success">Active</span>' ?>
                                    </td>
                                    <td class="font-monospace text-muted"><?= fmt_duration($s['duration_minutes'] !== null ? (int)$s['duration_minutes'] : null) ?></td>
                                </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <?php if ($is_manager): ?>
        <div class="col-lg-6">
            <div class="tc-card h-100">
                <h5 class="fw-bold mb-3 pb-2 border-bottom border-secondary border-opacity-25">
                    <i class="fas fa-users me-2 text-info"></i> Team Attendance (Today & Active)
                </h5>
                <div class="table-responsive">
                    <table class="tbl">
                        <thead>
                            <tr>
                                <th>Staff Member</th>
                                <th>Role</th>
                                <th>In / Out</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php if (!$team_shifts): ?>
                                <tr><td colspan="4" class="text-muted text-center py-4">No staff shifts recorded today.</td></tr>
                            <?php endif; ?>
                            <?php foreach ($team_shifts as $ts): ?>
                                <tr>
                                    <td class="fw-semibold text-white"><?= e($ts['staff_name']) ?></td>
                                    <td><span class="small text-muted text-uppercase"><?= e($ts['staff_role']) ?></span></td>
                                    <td class="font-monospace small">
                                        <?= date('h:i A', strtotime($ts['clock_in'])) ?>
                                        <?= $ts['clock_out'] ? ' &rarr; ' . date('h:i A', strtotime($ts['clock_out'])) : '' ?>
                                    </td>
                                    <td>
                                        <?php if (!$ts['clock_out']): ?>
                                            <span class="badge bg-success bg-opacity-25 text-success">On Shift</span>
                                        <?php else: ?>
                                            <span class="badge bg-secondary bg-opacity-25 text-muted"><?= fmt_duration((int)$ts['duration_minutes']) ?></span>
                                        <?php endif; ?>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        <?php endif; ?>
    </div>
</div>

<script>
setInterval(() => {
    const now = new Date();
    const clockEl = document.getElementById('liveClock');
    if (clockEl) {
        clockEl.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
    const timerEl = document.getElementById('shiftTimer');
    if (timerEl) {
        const startSec = parseInt(timerEl.dataset.start, 10);
        const diff = Math.max(0, Math.floor(Date.now() / 1000) - startSec);
        const h = String(Math.floor(diff / 3600)).padStart(2, '0');
        const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
        const s = String(diff % 60).padStart(2, '0');
        timerEl.textContent = `${h}:${m}:${s}`;
    }
}, 1000);
</script>
</body>
</html>