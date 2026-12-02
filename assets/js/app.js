document.addEventListener('DOMContentLoaded', () => {
    // Official Admissions & Registrar WhatsApp Number (Update before launch)
    const COLLEGE_WHATSAPP = '254700000000';

    // Helper: Submit form data asynchronously to Netlify Forms without page reload
    function postToNetlify(formElement, extraFields = {}) {
        const formData = new FormData(formElement);
        Object.entries(extraFields).forEach(([key, value]) => {
            formData.append(key, value);
        });

        return fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(formData).toString()
        });
    }

    // 1. MOBILE NAVIGATION TOGGLE
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            mobileToggle.innerHTML = isOpen ? '&times;' : '&#9776;';
            mobileToggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    // 2. SMART COURSE FINDER LOGIC (courses.html)
    const coursesGrid = document.getElementById('coursesGrid');
    if (coursesGrid && typeof DYKAAN_COURSES !== 'undefined') {
        const searchInput = document.getElementById('searchCourse');
        const categorySelect = document.getElementById('filterCategory');
        const levelSelect = document.getElementById('filterLevel');
        const resetBtn = document.getElementById('resetFilters');
        const resultsCount = document.getElementById('resultsCount');

        // Read URL parameters if coming from Homepage Quick Finder or Category Cards
        const urlParams = new URLSearchParams(window.location.search);
        const initialCat = urlParams.get('category');
        const initialLevel = urlParams.get('level');

        if (initialCat && categorySelect) categorySelect.value = initialCat;
        if (initialLevel && levelSelect) {
            Array.from(levelSelect.options).forEach(opt => {
                if (opt.value.toLowerCase() === initialLevel.toLowerCase()) {
                    levelSelect.value = opt.value;
                }
            });
        }

        function renderCourses() {
            const query = searchInput.value.trim().toLowerCase();
            const selectedCat = categorySelect.value;
            const selectedLevel = levelSelect.value;

            const filtered = DYKAAN_COURSES.filter(course => {
                const matchesSearch = course.title.toLowerCase().includes(query) ||
                                      course.overview.toLowerCase().includes(query) ||
                                      course.categoryLabel.toLowerCase().includes(query);
                const matchesCat = !selectedCat || course.category === selectedCat;
                const matchesLevel = !selectedLevel || course.levels.some(l => l.toLowerCase().includes(selectedLevel.toLowerCase()));
                return matchesSearch && matchesCat && matchesLevel;
            });

            resultsCount.textContent = `Showing ${filtered.length} of ${DYKAAN_COURSES.length} programmes`;

            if (filtered.length === 0) {
                coursesGrid.innerHTML = `
                    <div style="grid-column: 1 / -1; text-align: center; padding: 50px 20px; background: var(--bg-white); border-radius: var(--radius-md);">
                        <h3>No matching programmes found</h3>
                        <p style="color: var(--text-muted); margin: 10px 0 20px;">Try clearing your search filters or contact our admissions team for guidance.</p>
                        <button type="button" class="btn btn-primary" onclick="document.getElementById('resetFilters').click()">Show All Courses</button>
                    </div>
                `;
                return;
            }

            coursesGrid.innerHTML = filtered.map(course => `
                <article class="course-item-card">
                    <div class="course-thumb">
                        <span class="course-cat-pill">${course.categoryLabel}</span>
                        <img src="${course.image}" alt="${course.title} training at Dykaan College" loading="lazy">
                    </div>
                    <div class="course-body">
                        <div>
                            <h3>${course.title}</h3>
                            <p>${course.overview}</p>
                            <div class="level-tags">
                                ${course.levels.map(lvl => `<span class="level-tag">${lvl}</span>`).join('')}
                            </div>
                        </div>
                        <div class="course-card-footer">
                            <a href="course-detail.html?id=${course.id}" class="btn btn-navy" style="padding: 9px 16px; font-size: 0.84rem;">Course Details</a>
                            <a href="apply.html?course=${encodeURIComponent(course.title)}" class="category-link" style="font-size: 0.85rem;">Apply &rarr;</a>
                        </div>
                    </div>
                </article>
            `).join('');
        }

        searchInput.addEventListener('input', renderCourses);
        categorySelect.addEventListener('change', renderCourses);
        levelSelect.addEventListener('change', renderCourses);
        resetBtn.addEventListener('click', () => {
            searchInput.value = '';
            categorySelect.value = '';
            levelSelect.value = '';
            window.history.replaceState({}, '', 'courses.html');
            renderCourses();
        });

        renderCourses();
    }

    // 3. INDIVIDUAL COURSE DETAIL PAGE RENDERER (course-detail.html)
    const courseDetailContainer = document.getElementById('courseDetailContainer');
    if (courseDetailContainer && typeof DYKAAN_COURSES !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const courseId = params.get('id');
        const course = DYKAAN_COURSES.find(c => c.id === courseId) || DYKAAN_COURSES[0];

        document.title = `${course.title} | Dykaan College Kenya`;
        document.getElementById('courseBreadcrumb').textContent = course.title;
        document.getElementById('courseCategoryBadge').textContent = course.categoryLabel;
        document.getElementById('courseTitle').textContent = course.title;
        document.getElementById('courseHeroImage').src = course.image;
        document.getElementById('courseHeroImage').alt = `${course.title} at Dykaan College`;
        document.getElementById('courseOverview').textContent = course.overview;
        document.getElementById('courseRequirements').textContent = course.entryRequirements;

        document.getElementById('courseOutcomes').innerHTML = course.learnOutcomes.map(item => `<li>${item}</li>`).join('');
        document.getElementById('courseModules').innerHTML = course.modules.map(mod => `<div class="module-pill">${mod}</div>`).join('');
        document.getElementById('courseCareers').innerHTML = course.careers.map(car => `<li>${car}</li>`).join('');

        document.getElementById('sideLevels').textContent = course.levels.join(', ');
        document.getElementById('sideDuration').textContent = course.duration;
        document.getElementById('sideCampuses').textContent = course.campuses.join(', ');
        document.getElementById('sideExamBody').textContent = course.examBody;
        document.getElementById('sideFees').textContent = course.feeStatus;

        document.getElementById('sideApplyBtn').href = `apply.html?course=${encodeURIComponent(course.title)}`;
        const waMsg = encodeURIComponent(`Hello Dykaan College Admissions, I would like to enquire about the ${course.title} programme.`);
        document.getElementById('sideWhatsappBtn').href = `https://wa.me/${COLLEGE_WHATSAPP}?text=${waMsg}`;
    }

    // 4. CAMPUS DIRECTORY COURSE PILLS RENDERER (campuses.html)
    const githuraiCoursesList = document.getElementById('githuraiCoursesList');
    if (githuraiCoursesList && typeof DYKAAN_COURSES !== 'undefined') {
        const githuraiCourses = DYKAAN_COURSES.filter(c => c.campuses.includes('Githurai Campus'));
        githuraiCoursesList.innerHTML = githuraiCourses.map(course => `
            <a href="course-detail.html?id=${course.id}" class="campus-course-pill">${course.title}</a>
        `).join('');
    }

    // 5. ONLINE APPLICATION FORM HANDLER (apply.html)
    const appForm = document.getElementById('dykaanApplicationForm');
    const selectedCourseDropdown = document.getElementById('selectedCourse');

    if (appForm && selectedCourseDropdown && typeof DYKAAN_COURSES !== 'undefined') {
        // Populate dropdown from master courses list
        DYKAAN_COURSES.forEach(course => {
            const option = document.createElement('option');
            option.value = course.title;
            option.textContent = `${course.title} (${course.categoryLabel})`;
            selectedCourseDropdown.appendChild(option);
        });

        // Pre-fill course or campus from URL parameters
        const urlParams = new URLSearchParams(window.location.search);
        const preCourse = urlParams.get('course');
        const preCampus = urlParams.get('campus');

        if (preCourse) {
            selectedCourseDropdown.value = preCourse;
        }
        if (preCampus) {
            const campusSelect = document.getElementById('selectedCampus');
            if (campusSelect) campusSelect.value = preCampus;
        }

        // Handle Form Submission
        appForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Trigger browser validation UI since novalidate is set on the form
            if (!appForm.checkValidity()) {
                appForm.reportValidity();
                return;
            }

            const submitBtn = document.getElementById('submitApplicationBtn');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Submitting Application...';
            }

            const name = document.getElementById('applicantName').value.trim();
            const phone = document.getElementById('applicantPhone').value.trim();
            const course = selectedCourseDropdown.value;
            const level = document.getElementById('selectedLevel').value;
            const campus = document.getElementById('selectedCampus').value;
            const intake = document.getElementById('preferredIntake').value;
            const mode = document.getElementById('studyMode').value;

            const randomCode = Math.floor(1000 + Math.random() * 9000);
            const refNumber = `DC-2026-${randomCode}`;

            try {
                await postToNetlify(appForm, { reference_number: refNumber });
            } catch (err) {
                console.warn('Local test mode or offline submission:', err);
            }

            document.getElementById('confirmStudentName').textContent = name;
            document.getElementById('confirmRefNumber').textContent = refNumber;

            const waSummary = encodeURIComponent(
                `Hello Dykaan College Admissions,\n` +
                `I have submitted an online application:\n` +
                `• Ref: ${refNumber}\n` +
                `• Name: ${name}\n` +
                `• Phone: ${phone}\n` +
                `• Course: ${course} (${level})\n` +
                `• Campus: ${campus}\n` +
                `• Intake: ${intake} (${mode})`
            );

            document.getElementById('sendAppWhatsappBtn').href = `https://wa.me/${COLLEGE_WHATSAPP}?text=${waSummary}`;

            const successBox = document.getElementById('applicationSuccessBox');
            successBox.hidden = false;
            successBox.style.display = 'block';
            successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });

            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit Online Application';
            }
        });
    }

    // 6. GALLERY DEPARTMENT FILTER (gallery.html)
    const galleryFilters = document.getElementById('galleryFilters');
    const galleryCards = document.querySelectorAll('.gallery-card');
    if (galleryFilters && galleryCards.length > 0) {
        galleryFilters.addEventListener('click', (e) => {
            const btn = e.target.closest('.filter-tab-btn');
            if (!btn) return;

            galleryFilters.querySelectorAll('.filter-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            galleryCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-group') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // 7. FAQ ACCORDION TOGGLE (faq.html)
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        if (questionBtn) {
            questionBtn.addEventListener('click', () => {
                item.classList.toggle('open');
            });
        }
    });

    // 8. CONTACT ENQUIRY FORM HANDLER (contact.html)
    const contactForm = document.getElementById('dykaanContactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending Enquiry...';
            }

            const name = document.getElementById('contactName').value.trim();
            const phone = document.getElementById('contactPhone').value.trim();
            const subject = document.getElementById('contactSubject').value;
            const message = document.getElementById('contactMessage').value.trim();

            try {
                await postToNetlify(contactForm);
            } catch (err) {
                console.warn('Local test mode or offline submission:', err);
            }

            const waText = encodeURIComponent(
                `Hello Dykaan College Admissions,\n` +
                `• Name: ${name}\n` +
                `• Phone: ${phone}\n` +
                `• Topic: ${subject}\n` +
                `• Message: ${message}`
            );

            document.getElementById('sendContactWhatsappBtn').href = `https://wa.me/${COLLEGE_WHATSAPP}?text=${waText}`;
            const contactSuccessBox = document.getElementById('contactSuccessBox');
            contactSuccessBox.style.display = 'block';
            contactSuccessBox.scrollIntoView({ behavior: 'smooth', block: 'center' });

            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Enquiry';
            }
        });
    }

    // 9. GRADUATION STATUS & CLEARANCE ENQUIRY (graduations.html)
    const gradForm = document.getElementById('graduationEnquiryForm');
    if (gradForm) {
        gradForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = gradForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Submitting Request...';
            }

            const name = document.getElementById('gradName').value.trim();
            const admNo = document.getElementById('gradAdmNo').value.trim();
            const course = document.getElementById('gradCourse').value.trim();
            const phone = document.getElementById('gradPhone').value.trim();

            try {
                await postToNetlify(gradForm);
            } catch (err) {
                console.warn('Local test mode or offline submission:', err);
            }

            const waText = encodeURIComponent(
                `Hello Dykaan College Registrar,\n` +
                `I would like to verify my graduation clearance status:\n` +
                `• Full Name: ${name}\n` +
                `• Admission No: ${admNo}\n` +
                `• Course: ${course}\n` +
                `• Phone: ${phone}`
            );

            document.getElementById('sendGradWhatsappBtn').href = `https://wa.me/${COLLEGE_WHATSAPP}?text=${waText}`;
            const gradSuccessBox = document.getElementById('gradSuccessBox');
            gradSuccessBox.style.display = 'block';
            gradSuccessBox.scrollIntoView({ behavior: 'smooth', block: 'center' });

            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Verify Graduation Status';
            }
        });
    }
});