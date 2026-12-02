/* =========================================================
   DYKAAN COLLEGE — MASTER COURSE DIRECTORY DATABASE
   Note: Proposed taxonomy consolidated from initial research.
   Confirm exact levels, durations, fees & campus availability
   with official college administration prior to launch.
   ========================================================= */

const DYKAAN_COURSES = [
    // 01. BEAUTY, COSMETOLOGY & PERSONAL CARE
    {
        id: "hairdressing",
        title: "Hairdressing & Styling",
        category: "beauty",
        categoryLabel: "Beauty, Cosmetology & Personal Care",
        levels: ["Artisan", "Certificate", "Diploma", "Short Course"],
        duration: "3 Months – 2 Years (Level Dependent)",
        campuses: ["Githurai Campus"],
        examBody: "NITA / KNEC / CDACC (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
        overview: "Master modern hair care, chemical treatments, braiding, weaving, styling, and salon management through intensive hands-on training in equipped salon studios.",
        learnOutcomes: [
            "Hair washing, scalp analysis, conditioning, and trichology basics",
            "Relaxing, texturizing, perming, and professional hair coloring",
            "Creative braiding, cornrows, dreadlocks styling, and bridal updos",
            "Salon hygiene, client consultation, and front-desk management"
        ],
        modules: ["Salon Safety & Hygiene", "Hair & Scalp Science", "Chemical Hair Treatments", "Braiding & Weaving Techniques", "Salon Entrepreneurship"],
        entryRequirements: "Open entry for Artisan & Short Courses; KCSE D- (Minus) for Certificate; KCSE C- (Minus) for Diploma (subject to official confirmation).",
        careers: ["Salon Stylist", "Bridal Hair Specialist", "Salon Owner / Manager", "Brand Educator"]
    },
    {
        id: "beauty-therapy",
        title: "Beauty Therapy",
        category: "beauty",
        categoryLabel: "Beauty, Cosmetology & Personal Care",
        levels: ["Artisan", "Certificate", "Diploma", "Short Course"],
        duration: "3 Months – 2 Years (Level Dependent)",
        campuses: ["Githurai Campus"],
        examBody: "NITA / KNEC / CDACC (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
        overview: "Comprehensive training in skincare treatments, facial therapy, massage techniques, waxing, manicure, pedicure, and holistic spa operations.",
        learnOutcomes: [
            "Skin type analysis and customized facial therapy protocols",
            "Swedish, deep-tissue, and aromatherapy body massage",
            "Professional waxing, depilation, and body exfoliation",
            "Spa sanitation standards and client wellness consultation"
        ],
        modules: ["Anatomy & Physiology for Beauty", "Facial & Skincare Therapy", "Body Massage & Spa Treatments", "Manicure & Pedicure Care", "Spa Operations"],
        entryRequirements: "Open entry for Artisan & Short Courses; KCSE D- for Certificate; KCSE C- for Diploma (subject to official confirmation).",
        careers: ["Licensed Beauty Therapist", "Spa & Resort Specialist", "Skincare Consultant", "Beauty Studio Entrepreneur"]
    },
    {
        id: "professional-makeup",
        title: "Professional Makeup Artistry",
        category: "beauty",
        categoryLabel: "Beauty, Cosmetology & Personal Care",
        levels: ["Short Course", "Certificate"],
        duration: "1 – 6 Months (To be confirmed)",
        campuses: ["Githurai Campus"],
        examBody: "Internal Certification / NITA (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80",
        overview: "Practical training in bridal, editorial, runway, and everyday makeup application tailored to diverse African skin tones and undertones.",
        learnOutcomes: [
            "Color theory, undertone matching, and skin preparation",
            "Bridal, evening, photography, and editorial makeup looks",
            "Brow shaping, lash application, and contouring mastery",
            "Building a freelance makeup kit and personal brand"
        ],
        modules: ["Skin Prep & Color Theory", "Day & Evening Glam", "Bridal & Editorial Makeup", "Tool Sanitation & Kit Management"],
        entryRequirements: "Open to school leavers, enthusiasts, and practising stylists.",
        careers: ["Freelance Makeup Artist", "Bridal Makeup Specialist", "Media & Production MUA", "Cosmetics Counter Consultant"]
    },
    {
        id: "nail-technology",
        title: "Nail Technology",
        category: "beauty",
        categoryLabel: "Beauty, Cosmetology & Personal Care",
        levels: ["Short Course", "Certificate"],
        duration: "1 – 3 Months (To be confirmed)",
        campuses: ["Githurai Campus"],
        examBody: "Internal Certification / NITA (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80",
        overview: "Hands-on specialization in gel application, acrylic extensions, builder gel, nail art design, and natural nail restoration.",
        learnOutcomes: [
            "Cuticle care, nail shaping, and sanitation procedures",
            "Acrylic extensions, tip application, and sculpting",
            "Gel polish, BIAB (Builder in a Bottle), and 3D nail art",
            "Safe product removal and nail health maintenance"
        ],
        modules: ["Nail Anatomy & Hygiene", "Spa Manicure & Pedicure", "Acrylic & Gel Extensions", "Creative Nail Art & Branding"],
        entryRequirements: "Open entry for all prospective learners.",
        careers: ["Nail Technician", "Nail Bar Owner", "Freelance Mobile Nail Artist"]
    },
    {
        id: "wig-installation",
        title: "Wig Making & Installation",
        category: "beauty",
        categoryLabel: "Beauty, Cosmetology & Personal Care",
        levels: ["Short Course"],
        duration: "4 – 8 Weeks (To be confirmed)",
        campuses: ["Githurai Campus"],
        examBody: "Internal Certification (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
        overview: "Learn custom wig construction (machine and hand-ventilated), lace frontal customization, plucking, bleaching knots, and seamless glueless/adhesive installation.",
        learnOutcomes: [
            "Head measurements and custom cap construction",
            "Lace tinting, knot bleaching, and hairline customization",
            "Seamless frontal and closure installation techniques",
            "Wig revamping, styling, and maintenance"
        ],
        modules: ["Wig Construction & Sewing", "Lace Customization", "Installation & Melting Techniques", "Wig Business & Pricing"],
        entryRequirements: "Open entry; ideal for aspiring hairstylists and beauty entrepreneurs.",
        careers: ["Wig Specialist", "Custom Wig Maker", "Bridal & Celebrity Stylist"]
    },
    {
        id: "barbering",
        title: "Professional Barbering",
        category: "beauty",
        categoryLabel: "Beauty, Cosmetology & Personal Care",
        levels: ["Short Course", "Artisan", "Certificate"],
        duration: "2 – 6 Months (To be confirmed)",
        campuses: ["Githurai Campus"],
        examBody: "NITA / Internal Certification (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80",
        overview: "Practical grooming course covering precision fades, clipper-over-comb cuts, beard sculpting, hot towel shaves, and modern barbershop management.",
        learnOutcomes: [
            "Skin fades, tapers, scissor cuts, and razor line-ups",
            "Beard grooming, shaping, and hot-towel facial treatments",
            "Clipper maintenance, blade sanitization, and infection control",
            "Customer retention and barbershop operations"
        ],
        modules: ["Barbershop Hygiene & Tool Care", "Precision Clipper & Scissor Cuts", "Beard Sculpting & Shaving", "Client Experience & Shop Management"],
        entryRequirements: "Open entry for all applicants.",
        careers: ["Master Barber", "Barbershop Proprietor", "Men's Grooming Specialist"]
    },

    // 02. HOSPITALITY & MANAGEMENT
    {
        id: "food-production",
        title: "Food Production & Culinary Arts",
        category: "hospitality",
        categoryLabel: "Hospitality & Management",
        levels: ["Artisan", "Certificate", "Diploma"],
        duration: "6 Months – 2 Years (Level Dependent)",
        campuses: ["Githurai Campus"],
        examBody: "KNEC / CDACC (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80",
        overview: "Intensive kitchen training in local and international cuisine preparation, food safety (HACCP), menu planning, portion control, and commercial kitchen operations.",
        learnOutcomes: [
            "Knife skills, stocks, sauces, and continental/African dishes",
            "Food hygiene, kitchen safety, and HACCP compliance",
            "Menu costing, inventory control, and banquet catering",
            "Plating aesthetics and commercial kitchen teamwork"
        ],
        modules: ["Food Hygiene & Kitchen Safety", "Fundamentals of Cookery", "International & African Cuisine", "Menu Planning & Costing", "Industrial Attachment"],
        entryRequirements: "KCPE/Open for Artisan; KCSE D- for Certificate; KCSE C- for Diploma (subject to confirmation).",
        careers: ["Commis / Sous Chef", "Catering Entrepreneur", "Hotel Kitchen Supervisor", "Institutional Caterer"]
    },
    {
        id: "barista-mixology",
        title: "Barista & Mixology",
        category: "hospitality",
        categoryLabel: "Hospitality & Management",
        levels: ["Short Course", "Certificate"],
        duration: "1 – 3 Months (To be confirmed)",
        campuses: ["Githurai Campus"],
        examBody: "Internal Certification (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80",
        overview: "Hands-on beverage mastery covering espresso extraction, latte art, specialty Kenyan coffee brewing, mocktails, and professional bar service.",
        learnOutcomes: [
            "Espresso machine calibration, grinding, and extraction",
            "Milk texturing and free-pour latte art designs",
            "Pour-over, French press, and cold brew coffee methods",
            "Classic mocktails, cocktails, and responsible beverage service"
        ],
        modules: ["Coffee Origins & Espresso Mastery", "Milk Science & Latte Art", "Mixology & Mocktail Crafting", "Cafe & Bar Hygiene"],
        entryRequirements: "Open entry; ideal for hospitality graduates and job seekers.",
        careers: ["Specialty Barista", "Cafe Supervisor", "Beverage Mixologist", "Coffee Shop Owner"]
    },
    {
        id: "baking-pastry",
        title: "Baking & Pastry Arts",
        category: "hospitality",
        categoryLabel: "Hospitality & Management",
        levels: ["Short Course", "Certificate"],
        duration: "2 – 6 Months (To be confirmed)",
        campuses: ["Githurai Campus"],
        examBody: "NITA / Internal Certification (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
        overview: "Practical training in artisanal bread making, viennoiserie, wedding and celebration cake baking, fondant decoration, and commercial bakery costing.",
        learnOutcomes: [
            "Yeast breads, pastries, tarts, and puff pastry lamination",
            "Cake mixing methods, buttercream, and fondant sculpting",
            "Oven operation, ingredient scaling, and shelf-life control",
            "Pricing baked goods for retail and custom events"
        ],
        modules: ["Baking Science & Ingredients", "Artisan Breads & Pastries", "Cake Decoration & Sugar Craft", "Bakery Business Management"],
        entryRequirements: "Open entry for all interested students.",
        careers: ["Pastry Chef", "Custom Cake Designer", "Commercial Baker", "Bakery Entrepreneur"]
    },
    {
        id: "hotel-management",
        title: "Hotel Services & Management",
        category: "hospitality",
        categoryLabel: "Hospitality & Management",
        levels: ["Certificate", "Diploma"],
        duration: "1 – 2 Years (Level Dependent)",
        campuses: ["Githurai Campus"],
        examBody: "KNEC / CDACC (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
        overview: "Develop supervisory and operational competencies in front office management, housekeeping, food and beverage service, and hospitality customer care.",
        learnOutcomes: [
            "Front office reservations, guest relations, and check-in systems",
            "Food and beverage table service and banquet coordination",
            "Housekeeping standards and facility supervision",
            "Hospitality marketing and operations management"
        ],
        modules: ["Front Office Operations", "Food & Beverage Service", "Housekeeping & Accommodation", "Hospitality Accounting & Law"],
        entryRequirements: "KCSE D- for Certificate; KCSE C- for Diploma (subject to confirmation).",
        careers: ["Hotel Front Office Supervisor", "Restaurant Manager", "Guest Relations Officer", "Event Coordinator"]
    },

    // 03. TECHNICAL & ENGINEERING TRADES
    {
        id: "plumbing",
        title: "Plumbing & Pipe Fitting",
        category: "engineering",
        categoryLabel: "Technical & Engineering Trades",
        levels: ["Artisan", "Certificate", "Diploma"],
        duration: "6 Months – 2 Years (Level Dependent)",
        campuses: ["Githurai Campus"],
        examBody: "NITA / KNEC / CDACC (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=80",
        overview: "Practical workshop training in domestic and commercial water supply systems, PPR/PVC pipework, drainage installation, sanitary appliances, and solar water heating.",
        learnOutcomes: [
            "Blueprint reading and plumbing layout estimation",
            "PPR fusion, PVC solvent welding, and threading techniques",
            "Installation of sanitary fixtures, pumps, and water tanks",
            "Drainage systems, leak detection, and preventative maintenance"
        ],
        modules: ["Workshop Safety & Tools", "Water Supply & Pipe Fitting", "Drainage & Sanitation Systems", "Solar Water Heating & Pumps"],
        entryRequirements: "KCPE/Open for Artisan; KCSE D- for Certificate; KCSE C- for Diploma (subject to confirmation).",
        careers: ["Licensed Plumber", "Construction Site Technician", "Facility Maintenance Technician", "Plumbing Contractor"]
    },
    {
        id: "electrical-engineering",
        title: "Electrical Engineering (Power Option)",
        category: "engineering",
        categoryLabel: "Technical & Engineering Trades",
        levels: ["Artisan", "Certificate", "Diploma"],
        duration: "6 Months – 2.5 Years (Level Dependent)",
        campuses: ["Githurai Campus"],
        examBody: "NITA / KNEC / CDACC (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80",
        overview: "Hands-on training in domestic and industrial electrical installation, circuit design, solar PV systems, motor control, and electrical fault diagnostics.",
        learnOutcomes: [
            "Domestic wiring, consumer unit installation, and earthing",
            "Industrial three-phase installations and motor starters",
            "Solar photovoltaic (PV) sizing and off-grid installation",
            "Electrical safety standards and testing instrumentation"
        ],
        modules: ["Electrical Principles & Safety", "Domestic & Industrial Installation", "Solar PV Systems", "Electrical Machines & Maintenance"],
        entryRequirements: "KCPE/Open for Artisan; KCSE D- for Certificate; KCSE C- for Diploma (subject to confirmation).",
        careers: ["Electrical Installation Technician", "Solar PV Installer", "Industrial Maintenance Electrician", "Electrical Contractor"]
    },
    {
        id: "motor-vehicle-mechanics",
        title: "Motor Vehicle Mechanics",
        category: "engineering",
        categoryLabel: "Technical & Engineering Trades",
        levels: ["Artisan", "Certificate", "Diploma"],
        duration: "6 Months – 2.5 Years (Level Dependent)",
        campuses: ["Githurai Campus"],
        examBody: "NITA / KNEC / CDACC (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80",
        overview: "Practical automotive workshop training in petrol and diesel engine overhaul, transmission systems, braking, suspension, and computer-aided vehicle diagnostics.",
        learnOutcomes: [
            "Engine dismantling, inspection, timing, and reassembly",
            "Clutch, gearbox, differential, and suspension servicing",
            "Hydraulic and ABS braking system maintenance",
            "OBD-II diagnostic scanning and preventative servicing"
        ],
        modules: ["Automotive Workshop Safety", "Engine Systems & Overhaul", "Transmission & Chassis Systems", "Vehicle Diagnostics & Servicing"],
        entryRequirements: "KCPE/Open for Artisan; KCSE D- for Certificate; KCSE C- for Diploma (subject to confirmation).",
        careers: ["Automotive Mechanic", "Fleet Maintenance Technician", "Diagnostic Technician", "Garage Proprietor"]
    },
    {
        id: "motor-vehicle-electrical",
        title: "Motor Vehicle Electrical & Electronics",
        category: "engineering",
        categoryLabel: "Technical & Engineering Trades",
        levels: ["Artisan", "Certificate"],
        duration: "6 Months – 1 Year (Level Dependent)",
        campuses: ["Githurai Campus"],
        examBody: "NITA / KNEC (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80",
        overview: "Specialized training in vehicle wiring harnesses, alternators, starter motors, electronic fuel injection (EFI), lighting circuits, and car security installations.",
        learnOutcomes: [
            "Testing and repairing charging and starting circuits",
            "Reading automotive electrical wiring diagrams",
            "Sensor testing, ECU diagnostics, and ignition systems",
            "Installation of alarms, trackers, and auxiliary electronics"
        ],
        modules: ["Auto-Electrical Fundamentals", "Charging & Starting Systems", "Electronic Fuel Injection & Sensors", "Vehicle Security & Accessories"],
        entryRequirements: "KCPE/Open for Artisan; KCSE D- for Certificate (subject to confirmation).",
        careers: ["Auto-Electrician", "Vehicle Electronics Specialist", "Fleet Electrical Technician"]
    },

    // 04. FASHION & DESIGN
    {
        id: "fashion-design",
        title: "Fashion Design & Clothing Technology",
        category: "fashion",
        categoryLabel: "Fashion & Design",
        levels: ["Certificate", "Diploma"],
        duration: "1 – 2 Years (Level Dependent)",
        campuses: ["Githurai Campus"],
        examBody: "KNEC / CDACC (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80",
        overview: "End-to-end fashion training combining creative fashion illustration, pattern drafting, textile science, industrial sewing, and fashion brand merchandising.",
        learnOutcomes: [
            "Fashion sketching, mood boards, and collection development",
            "Flat pattern drafting, draping, and garment grading",
            "Industrial sewing machine operation and finishing",
            "Fashion entrepreneurship and boutique management"
        ],
        modules: ["Fashion Illustration", "Pattern Drafting & Grading", "Garment Construction", "Textile Science & Merchandising"],
        entryRequirements: "KCSE D- for Certificate; KCSE C- for Diploma (subject to confirmation).",
        careers: ["Fashion Designer", "Pattern Maker", "Apparel Production Supervisor", "Fashion Brand Founder"]
    },
    {
        id: "garment-making",
        title: "Garment Making & Dressmaking",
        category: "fashion",
        categoryLabel: "Fashion & Design",
        levels: ["Artisan", "Short Course", "Certificate"],
        duration: "3 Months – 1 Year (Level Dependent)",
        campuses: ["Githurai Campus"],
        examBody: "NITA / KNEC (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
        overview: "Focused practical training in body measurement, cutting, stitching ladies', men's, and children's wear, alterations, and custom tailoring.",
        learnOutcomes: [
            "Accurate client measurements and fabric estimation",
            "Cutting and assembling dresses, trousers, shirts, and suits",
            "Zipper insertion, buttonholes, lining, and neat hemming",
            "Operating domestic and industrial lockstitch/overlock machines"
        ],
        modules: ["Sewing Machine Mastery", "Measurement & Cutting", "Ladies & Menswear Construction", "Tailoring Workshop Operations"],
        entryRequirements: "Open entry for Artisan & Short Courses; KCSE D- for Certificate.",
        careers: ["Custom Tailor / Dressmaker", "Apparel Sample Machinist", "Tailoring Workshop Owner"]
    },
    {
        id: "interior-design",
        title: "Interior Design & Decoration",
        category: "fashion",
        categoryLabel: "Fashion & Design",
        levels: ["Short Course", "Certificate", "Diploma"],
        duration: "3 Months – 2 Years (Level Dependent)",
        campuses: ["Githurai Campus"],
        examBody: "KNEC / Internal Certification (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80",
        overview: "Learn residential and commercial space planning, color schemes, soft furnishings, lighting design, and event/floral decor styling.",
        learnOutcomes: [
            "Space planning, floor layouts, and color psychology",
            "Soft furnishings, drapery, upholstery, and surface finishes",
            "3D visualization basics and client mood board presentation",
            "Event styling and interior project budgeting"
        ],
        modules: ["Principles of Interior Design", "Color & Lighting Design", "Soft Furnishings & Materials", "Space Planning & Project Costing"],
        entryRequirements: "Open for Short Courses; KCSE D- for Certificate; KCSE C- for Diploma.",
        careers: ["Interior Decorator", "Space Stylist", "Event Decor Specialist", "Home Furnishings Consultant"]
    },

    // 05. ICT & DIGITAL SKILLS
    {
        id: "computer-packages",
        title: "Computer Application Packages",
        category: "ict",
        categoryLabel: "ICT & Digital Skills",
        levels: ["Short Course"],
        duration: "1 – 2 Months (Flexible Intakes)",
        campuses: ["Githurai Campus"],
        examBody: "Internal Certification (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80",
        overview: "Essential digital literacy training covering Windows operations, Microsoft Word, Excel, PowerPoint, Access, internet research, and digital communication.",
        learnOutcomes: [
            "Operating system navigation and file management",
            "Professional document formatting in MS Word",
            "Spreadsheets, formulas, and data charts in MS Excel",
            "Presentations, database basics, and online productivity tools"
        ],
        modules: ["Introduction to Computers", "MS Word & Document Processing", "MS Excel & Spreadsheets", "MS PowerPoint, Access & Internet"],
        entryRequirements: "Open to all KCSE leavers, students, and professionals.",
        careers: ["Office Administrator", "Data Entry Clerk", "Front Office Assistant", "Digital Support"]
    },
    {
        id: "ict-programmes",
        title: "Information Communication Technology (ICT)",
        category: "ict",
        categoryLabel: "ICT & Digital Skills",
        levels: ["Certificate", "Diploma"],
        duration: "1 – 2 Years (Level Dependent)",
        campuses: ["Githurai Campus"],
        examBody: "KNEC / CDACC (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
        overview: "Practical training in computer hardware maintenance, networking fundamentals, web design, database management, and business information systems.",
        learnOutcomes: [
            "PC assembly, troubleshooting, and operating system installation",
            "Local area networking (LAN) setup and structured cabling",
            "Web design fundamentals (HTML, CSS) and database management",
            "IT user support and cybersecurity hygiene"
        ],
        modules: ["Computer Hardware & Support", "Networking Essentials", "Web & Database Fundamentals", "Systems Analysis & Project"],
        entryRequirements: "KCSE D- for Certificate; KCSE C- for Diploma (subject to confirmation).",
        careers: ["IT Support Technician", "Network Assistant", "Junior Web Designer", "Systems Administrator"]
    },

    // 06. BUSINESS & PROFESSIONAL STUDIES
    {
        id: "business-management",
        title: "Business Management",
        category: "business",
        categoryLabel: "Business & Professional Studies",
        levels: ["Certificate", "Diploma"],
        duration: "1 – 2 Years (Level Dependent)",
        campuses: ["Githurai Campus"],
        examBody: "KNEC / CDACC (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
        overview: "Build practical leadership, operations, financial accounting, human resource, and entrepreneurial skills to manage modern enterprises.",
        learnOutcomes: [
            "Organizational operations, planning, and team supervision",
            "Business accounting, budgeting, and financial recordkeeping",
            "Human resource management and Kenyan business law",
            "Business plan development for startups and SMEs"
        ],
        modules: ["Principles of Management", "Business Accounting", "Human Resource & Office Admin", "Entrepreneurship & Business Plan"],
        entryRequirements: "KCSE D- for Certificate; KCSE C- for Diploma (subject to confirmation).",
        careers: ["Operations Supervisor", "Administrative Officer", "SME Manager", "Business Entrepreneur"]
    },
    {
        id: "sales-marketing",
        title: "Sales & Marketing",
        category: "business",
        categoryLabel: "Business & Professional Studies",
        levels: ["Certificate", "Diploma"],
        duration: "1 – 2 Years (Level Dependent)",
        campuses: ["Githurai Campus"],
        examBody: "KNEC (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
        overview: "Practical commercial training in customer acquisition, relationship management, digital marketing fundamentals, market research, and brand promotion.",
        learnOutcomes: [
            "Consultative selling, negotiation, and territory management",
            "Market segmentation, branding, and promotional campaigns",
            "Social media and digital customer engagement",
            "Customer service excellence and retention strategies"
        ],
        modules: ["Principles of Marketing", "Personal Selling & Negotiation", "Consumer Behaviour", "Digital Marketing & Customer Care"],
        entryRequirements: "KCSE D- for Certificate; KCSE C- for Diploma (subject to confirmation).",
        careers: ["Sales Executive", "Marketing Coordinator", "Brand Ambassador", "Customer Relationship Officer"]
    },
    {
        id: "purchasing-supplies",
        title: "Purchasing & Supplies Management",
        category: "business",
        categoryLabel: "Business & Professional Studies",
        levels: ["Certificate", "Diploma"],
        duration: "1 – 2 Years (Level Dependent)",
        campuses: ["Githurai Campus"],
        examBody: "KNEC (To be confirmed)",
        feeStatus: "Confirm official fee schedule with Admissions",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80",
        overview: "Master procurement procedures, inventory control, warehousing, supplier evaluation, and public/private supply chain logistics.",
        learnOutcomes: [
            "Procurement cycle, tendering, and vendor selection",
            "Warehouse operations, stock control, and storekeeping",
            "Logistics, distribution, and supply chain risk management",
            "Public procurement regulations and ethical sourcing"
        ],
        modules: ["Principles of Procurement", "Warehousing & Inventory Control", "Supply Chain Logistics", "Public Procurement & Ethics"],
        entryRequirements: "KCSE D- for Certificate; KCSE C- for Diploma (subject to confirmation).",
        careers: ["Procurement Assistant", "Storekeeper / Inventory Officer", "Logistics Coordinator", "Supply Chain Clerk"]
    }
];