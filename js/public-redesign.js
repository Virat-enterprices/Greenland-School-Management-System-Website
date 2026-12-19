/* =====================================================================
   GREENLAND SCHOOL, RENUKOOT - PUBLIC WEBSITE INTERACTIVE CONTROLLER
   ===================================================================== */

let gsHeroIndex = 0;
let gsHeroTimer = null;
let gsGalleryOffset = 0;
let gsShowingAllReviews = false;

const GS_LEARNING_STAGES = {
    kinder: {
        meta: 'Ages 2.5 to 5.5 • Playgroup – UKG (Junior Wing)',
        title: 'Stage 1: Roots of Wonder (Kinder Unit)',
        desc: 'The earliest years of learning are full of imagination and joy. Our Kinder Unit focuses on sensory engagement, language development, joyful curiosity, and warm social interaction.',
        highlights: [
            'Fun-based phonics & numeracy',
            'Play-based learning modules',
            'Interactive storytelling & music',
            'Emotional and social growth'
        ]
    },
    primary: {
        meta: 'Ages 6 to 10 • Grades 1 to 5 (Junior Wing)',
        title: 'Stage 2: Foundations of Learning (Primary School)',
        desc: 'This stage builds core academic skills while encouraging curiosity and expression. Our CBSE-aligned curriculum integrates real-world themes with hands-on activity and discovery.',
        highlights: [
            'Core subjects with interdisciplinary links',
            'Environmental and social awareness',
            'Formative assessments & project work',
            'Digital tools & smart classrooms'
        ]
    },
    secondary: {
        meta: 'Ages 11 to 15 • Grades 6 to 10 (Senior Wing)',
        title: 'Stage 3: Wings of Inquiry (Secondary School)',
        desc: 'We foster a growth mindset and prepare students for CBSE Board challenges. Subjects are explored with conceptual depth, lab experimentation, and real-life relevance.',
        highlights: [
            'Strong Math, Science & Language base',
            'CBSE Class X Board preparation',
            'Technology, AI & logical reasoning',
            'Student clubs & community initiatives'
        ]
    },
    senior: {
        meta: 'Ages 16 to 18 • Grades 11 & 12 (Senior Wing)',
        title: 'Stage 4: Pathways to Purpose (Senior Secondary)',
        desc: 'Students select their academic stream and move toward higher education, competitive examinations, or entrepreneurial ventures with structured CBSE Board and career mentoring.',
        highlights: [
            'Science Stream (PCM / PCB)',
            'Commerce & Humanities Streams',
            'NEET, JEE & CUET orientation',
            'Career & university counseling'
        ]
    }
};

const GS_LEADERSHIP_LETTERS = {
    chairman: {
        title: 'Message from the Chairman — Mr. Rajeev Sinha',
        html: `
            <div style="display:flex; gap:18px; align-items:center; margin-bottom:18px; flex-wrap:wrap;">
                <img src="assets/gs/chairman.jpg" alt="Mr. Rajeev Sinha" style="width:110px; height:130px; object-fit:cover; border-radius:8px; border:2px solid #fbc501;">
                <div>
                    <h4 style="margin:0; color:#0c2952; font-size:1.25rem; font-weight:800;">Mr. Rajeev Sinha</h4>
                    <div style="color:#4e7309; font-weight:700; font-size:0.9rem;">Chairman, Greenland School, Renukoot</div>
                </div>
            </div>
            <p><strong>Dear Students, Parents, and Esteemed Visitors,</strong></p>
            <p style="margin-top:10px;">It is with great pride and heartfelt warmth that I welcome you to Greenland School, Renukoot. As a premier CBSE-affiliated institution and a nurturing residential campus, our mission is to provide a learning environment that fosters academic excellence, character building, and holistic development.</p>
            <p style="margin-top:10px;">At Greenland, we believe that education goes beyond books and classrooms. It is about nurturing curious minds, building strong values, and preparing students to face the world with confidence and integrity. Our serene and secure boarding environment offers a home away from home, where students grow in a community rooted in respect, discipline, and compassion.</p>
            <p style="margin-top:10px;">We are committed to providing quality education with a strong emphasis on innovation, creativity, and experiential learning. Our dedicated faculty, modern infrastructure, and value-driven curriculum ensure that every child at Greenland has the opportunity to discover their true potential.</p>
            <p style="margin-top:10px;">As Chairman, I envision Greenland School as a beacon of progressive education, where every student is inspired to learn, lead, and make a difference. Together with our staff, parents, and well-wishers, we aim to shape future-ready citizens who are not only academically strong but also morally upright and socially responsible.</p>
            <p style="margin-top:14px;"><strong>Thank you for being a part of our journey toward excellence.</strong><br>Warm regards,<br>Rajeev Sinha<br>Chairman, Greenland School, Renukoot</p>
        `
    },
    director: {
        title: 'Message from the Director — Mrs. Reeta Sinha',
        html: `
            <div style="display:flex; gap:18px; align-items:center; margin-bottom:18px; flex-wrap:wrap;">
                <img src="assets/gs/director.jpg" alt="Mrs. Reeta Sinha" style="width:110px; height:130px; object-fit:cover; border-radius:8px; border:2px solid #4e7309;">
                <div>
                    <h4 style="margin:0; color:#0c2952; font-size:1.25rem; font-weight:800;">Mrs. Reeta Sinha</h4>
                    <div style="color:#4e7309; font-weight:700; font-size:0.9rem;">Director, Greenland School, Renukoot</div>
                </div>
            </div>
            <p><strong>Dear Parents, Students, and Well-Wishers,</strong></p>
            <p style="margin-top:10px;">It gives me immense pleasure to extend a warm welcome to you all on behalf of Greenland School, Renukoot. As the Director, I feel both honored and responsible for being a part of an institution that is shaping young minds into capable, confident, and compassionate individuals.</p>
            <p style="margin-top:10px;">Greenland School is not just a place of learning—it's a place where values are nurtured, potential is discovered, and futures are built. As a CBSE-affiliated day-cum-boarding school, we aim to strike the perfect balance between academic rigor and co-curricular development. Our campus is designed to be a safe, vibrant, and intellectually stimulating environment where students feel inspired to explore and grow.</p>
            <p style="margin-top:10px;">Our educational approach focuses on holistic development—academic excellence, physical fitness, emotional intelligence, and social responsibility. We continuously strive to adapt to the evolving educational landscape by integrating technology, fostering innovation, and promoting experiential learning.</p>
            <p style="margin-top:10px;">The success of our students is a reflection of the commitment shared by our dedicated teachers, involved parents, and the overall school community. Together, we are building a foundation that enables our children to face future challenges with courage, character, and competence.</p>
            <p style="margin-top:14px;">Warm regards,<br>Reeta Sinha<br>Director, Greenland School, Renukoot</p>
        `
    },
    principal: {
        title: 'Message from the Principal — Mrs. Reena Singh',
        html: `
            <div style="display:flex; gap:18px; align-items:center; margin-bottom:18px; flex-wrap:wrap;">
                <img src="assets/gs/principal.jpg" alt="Mrs. Reena Singh" style="width:110px; height:130px; object-fit:cover; border-radius:8px; border:2px solid #4e7309;">
                <div>
                    <h4 style="margin:0; color:#0c2952; font-size:1.25rem; font-weight:800;">Mrs. Reena Singh</h4>
                    <div style="color:#4e7309; font-weight:700; font-size:0.9rem;">Principal, Greenland School, Renukoot</div>
                </div>
            </div>
            <p>It is indeed a privilege to join the Greenland School family. This school, which is an embodiment of educational values and purposes, is indeed an ideal choice for the attainment and conduct of pursuits in the field of learning.</p>
            <p style="margin-top:10px;">History is testimony to the fact that an investment in education never goes to waste. I believe strongly that learning continues in all ages, but the content which delivers knowledge will change from time to time. The purpose of education, as universally accepted, is the preparation for life.</p>
            <p style="margin-top:10px;">The futuristic skills, which include collaboration, appreciation of different opinions, and critical thinking, have become part and parcel of the curriculum that we transact in our school. Alongside, we must remember that stars are not born or made in a day—it's a long and painstaking process of hard work, mentoring, and dedicated efforts of numerous stakeholders. Our teachers have taken it upon themselves to make our students the best version of themselves.</p>
            <p style="margin-top:10px; font-style:italic; color:#475569;">"A day dawns, quite like other days; in it, a single hour comes, quite like other hours; but in that day and in that hour, the chance of a lifetime faces us." — Maltbie Davenport Babcock. Therefore, let's make each day and each moment count in the lives of our children.</p>
            <p style="margin-top:14px;">Warm regards,<br>Mrs. Reena Singh<br>Principal</p>
        `
    }
};

function setGsHeroSlide(idx) {
    const slides = document.querySelectorAll('#gs-hero-slides .gs-hero-slide');
    const dots = document.querySelectorAll('#gs-hero-dots .gs-hero-dot');
    if (!slides.length) return;
    gsHeroIndex = ((idx % slides.length) + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === gsHeroIndex));
    dots.forEach((d, i) => d.classList.toggle('active', i === gsHeroIndex));
}

function stepGsHero(delta) {
    setGsHeroSlide(gsHeroIndex + delta);
    restartGsHeroTimer();
}

function restartGsHeroTimer() {
    if (gsHeroTimer) clearInterval(gsHeroTimer);
    gsHeroTimer = setInterval(() => {
        const pub = document.getElementById('public-website');
        if (pub && pub.style.display !== 'none') {
            setGsHeroSlide(gsHeroIndex + 1);
        }
    }, 6000);
}

function toggleGsQuickDrawer(forceOpen) {
    const drawer = document.getElementById('gs-quick-drawer');
    if (!drawer) return;
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !drawer.classList.contains('open');
    drawer.classList.toggle('open', shouldOpen);
    drawer.setAttribute('aria-hidden', String(!shouldOpen));
}

function toggleGsMobileMenu() {
    const menu = document.getElementById('gs-nav-menu');
    if (menu) menu.classList.toggle('mobile-open');
}

function closeGsMobileMenu() {
    const menu = document.getElementById('gs-nav-menu');
    if (menu) menu.classList.remove('mobile-open');
}

function selectGsStage(stageKey) {
    const info = GS_LEARNING_STAGES[stageKey];
    if (!info) return;
    document.querySelectorAll('.gs-stage-card').forEach(el => {
        el.classList.toggle('active', el.getAttribute('data-stage') === stageKey);
    });
    const metaEl = document.getElementById('gs-stage-meta');
    const titleEl = document.getElementById('gs-stage-title');
    const descEl = document.getElementById('gs-stage-desc');
    const listEl = document.getElementById('gs-stage-highlights');
    if (metaEl) metaEl.textContent = info.meta;
    if (titleEl) titleEl.textContent = info.title;
    if (descEl) descEl.textContent = info.desc;
    if (listEl) {
        listEl.innerHTML = info.highlights.map(item => `<li>${item}</li>`).join('');
    }
}

function slideGsGallery(delta) {
    const track = document.getElementById('gs-gallery-track');
    if (!track) return;
    const slides = track.querySelectorAll('.gs-gallery-slide');
    const visible = window.innerWidth <= 680 ? 1 : (window.innerWidth <= 1080 ? 2 : 3);
    const maxOffset = Math.max(0, slides.length - visible);
    gsGalleryOffset = Math.max(0, Math.min(maxOffset, gsGalleryOffset + delta));
    const slideWidth = slides[0] ? slides[0].getBoundingClientRect().width + 20 : 380;
    track.style.transform = `translateX(-${gsGalleryOffset * slideWidth}px)`;
}

function openGsLightbox(src, caption) {
    const img = document.getElementById('gs-lightbox-img');
    const cap = document.getElementById('gs-lightbox-caption');
    if (img) img.src = src;
    if (cap) cap.textContent = caption || 'Greenland School Campus';
    openModal('modal-gs-lightbox');
}

function openLeaderModal(key) {
    const data = GS_LEADERSHIP_LETTERS[key];
    if (!data) return;
    document.getElementById('modal-gs-info-title').textContent = data.title;
    document.getElementById('modal-gs-info-body').innerHTML = data.html;
    openModal('modal-gs-info');
}

function openGsVisionModal() {
    document.getElementById('modal-gs-info-title').textContent = 'Vision, Mission & Academic Excellence Strategy';
    document.getElementById('modal-gs-info-body').innerHTML = `
        <h4 style="color:#4e7309; margin-bottom:8px;">OUR VISION</h4>
        <p>At Greenland School, we are committed to fostering an environment of academic excellence and holistic development. Our vision is to equip every student with the knowledge, skills, and confidence to excel in their academic pursuits and beyond—nurturing critical thinkers, lifelong learners, and responsible global citizens.</p>
        <h4 style="color:#4e7309; margin:18px 0 8px 0;">SUBJECT-SPECIFIC TUTORIALS &amp; BOARD PREPARATION</h4>
        <ul style="padding-left:18px; line-height:1.75;">
            <li><strong>Mathematics Excellence Program:</strong> Advanced problem-solving, Vedic math techniques, and Olympiad preparation.</li>
            <li><strong>Science Enrichment Classes:</strong> Hands-on experiments, STEM projects, and preparation for science exhibitions.</li>
            <li><strong>Language Mastery:</strong> English Proficiency (public speaking, creative writing) &amp; Hindi / Sanskrit Second Language Support.</li>
            <li><strong>Humanities &amp; Social Sciences:</strong> History &amp; Geography insights, Civics &amp; Economics case-study workshops.</li>
            <li><strong>CBSE Board Prep:</strong> Mock exams modelled on CBSE pattern, intensive subject revision camps, and Exam Stress Counseling.</li>
        </ul>
    `;
    openModal('modal-gs-info');
}

function openGsFaqModal() {
    document.getElementById('modal-gs-info-title').textContent = 'Admissions & School Frequently Asked Questions';
    document.getElementById('modal-gs-info-body').innerHTML = `
        <div style="display:flex; flex-direction:column; gap:14px;">
            <div>
                <strong style="color:#0c2952;">1. What curriculum does Greenland School follow?</strong>
                <p>Greenland School is affiliated with the Central Board of Secondary Education (CBSE), New Delhi (Affiliation No. 2133099) from Playgroup/Nursery to Class XII.</p>
            </div>
            <div>
                <strong style="color:#0c2952;">2. When does the academic session begin and what are the school timings?</strong>
                <p>The academic session runs from April to March. Regular operating hours are <strong>8:00 AM to 2:00 PM (Monday to Saturday)</strong>.</p>
            </div>
            <div>
                <strong style="color:#0c2952;">3. What is the age eligibility for Pre-Primary and Grade I?</strong>
                <p>Minimum 3 years as on 31st March for Nursery / Pre-Primary, and minimum 5 years as on 31st March for Grade I. Transfer Certificate (TC) is required for Grades II–IX &amp; XI.</p>
            </div>
            <div>
                <strong style="color:#0c2952;">4. Does the school provide transport and boarding facilities?</strong>
                <p>Yes, reliable bus transport covers Renukoot &amp; Sonbhadra routes, alongside our safe residential boarding care.</p>
            </div>
        </div>
    `;
    openModal('modal-gs-info');
}

function openGsCareersModal() {
    document.getElementById('modal-gs-info-title').textContent = 'Careers at Greenland School, Renukoot';
    document.getElementById('modal-gs-info-body').innerHTML = `
        <p>Greenland School is a vibrant community of passionate educators committed to shaping young minds in an environment that values integrity, creativity, collaboration, and continuous growth.</p>
        <p style="margin-top:12px;">We welcome resumes for PGT, TGT, PRT, STEM Trainers, Sports Coaches, and Administrative positions.</p>
        <div style="margin-top:16px; background:#e8f0ed; padding:14px 18px; border-radius:8px; border-left:4px solid #4e7309;">
            <strong>Send your CV to HR Department:</strong><br>
            Email: <a href="mailto:careers@greenlandschool.com" style="color:#0c2952; font-weight:700;">careers@greenlandschool.com</a> / <a href="mailto:info@greenlandschool.net" style="color:#0c2952; font-weight:700;">info@greenlandschool.net</a><br>
            Phone: +91 761 700 5055, +91 761 700 5056
        </div>
    `;
    openModal('modal-gs-info');
}

function openGsFeeModal() {
    openModal('modal-gs-fee');
}

function openGsDisclosureModal() {
    openModal('modal-gs-disclosure');
}

function toggleMoreTestimonials() {
    const grid = document.getElementById('gs-testimonials-grid');
    const btn = document.getElementById('gs-toggle-reviews-btn');
    if (!grid || !btn) return;
    gsShowingAllReviews = !gsShowingAllReviews;

    const reviews = [
        {
            quote: '"I appreciate the balance of studies, extracurricular activities, and moral education. Greenland School creates a nurturing atmosphere where my child feels safe and motivated."',
            name: 'Pooja Sinha',
            role: 'Mother of Class 3 student',
            icon: 'fa-user'
        },
        {
            quote: '"The discipline and values taught at Greenland School reflect at home too. My daughter is more responsible and curious about learning every day. I\'m proud we chose this school."',
            name: 'Anil Yadav',
            role: 'Father of Class 8 student',
            icon: 'fa-user-tie'
        },
        {
            quote: '"As a parent, I\'m very happy with the attention and personal care given to each child. Greenland School is truly focused on overall development, not just academics."',
            name: 'Sunita Sharma',
            role: 'Mother of Class 1 student',
            icon: 'fa-user'
        },
        {
            quote: '"My son has gained tremendous confidence since joining Greenland School. The teachers are very supportive and the CBSE learning environment makes education genuinely enjoyable."',
            name: 'Rajesh Verma',
            role: 'Father of Class 4 student',
            icon: 'fa-user-tie'
        },
        {
            quote: '"The individual attention and regular encouragement from faculty have helped our child discover both academic discipline and creative confidence."',
            name: 'Manoj Tiwari',
            role: 'Father of Class 6 student',
            icon: 'fa-user-tie'
        }
    ];

    const list = gsShowingAllReviews ? reviews : reviews.slice(0, 3);
    grid.innerHTML = list.map(r => `
        <article class="gs-testimonial-card">
            <div class="gs-testimonial-avatar"><i class="fas ${r.icon}"></i></div>
            <div class="gs-testimonial-body">
                <p class="gs-testimonial-quote">${r.quote}</p>
                <div class="gs-testimonial-author">
                    ${r.name}
                    <span>${r.role}</span>
                </div>
            </div>
        </article>
    `).join('');

    btn.textContent = gsShowingAllReviews ? 'Show Fewer Reviews' : 'View All Parent Reviews (5)';
}

function submitGsContactQuery(e) {
    e.preventDefault();
    const name = document.getElementById('gs-contact-name')?.value.trim() || 'Visitor';
    const feedback = document.getElementById('gs-contact-feedback');
    if (feedback) {
        feedback.innerHTML = '';
        const box = document.createElement('div');
        box.style.cssText = 'margin-top:14px; background:#dcfce7; color:#166534; padding:12px 16px; border-radius:8px; border-left:4px solid #16a34a; font-size:0.88rem; font-weight:600;';
        box.textContent = `✅ Thank you, ${name}. Your inquiry has been noted by Greenland School Administration. Our office (+91 761 700 5055) will connect with you shortly.`;
        feedback.appendChild(box);
    }
    e.target.reset();
}

function applyPublicSiteAndDisclosureSettings(s) {
    if (!s || typeof s !== 'object') return;
    window.__gsSiteSettings = s;

    const setAllText = (attrVal, text) => {
        if (text === undefined || text === null || String(text).trim() === '') return;
        document.querySelectorAll(`[data-gs-text="${attrVal}"]`).forEach(el => {
            el.textContent = String(text);
        });
    };

    const sysName = s.system_name || 'Greenland School';
    const affNo = s.affiliation_no || '2133099';
    const schoolCode = s.school_code || '71244';
    const sysEmail = s.system_email || 'info@greenlandschool.net';
    const careersEmail = s.careers_email || 'careers@greenlandschool.com';
    const phonePrimary = s.phone_primary || '+91 761 700 5055';
    const phoneSecondary = s.phone_secondary || '+91 761 700 5056 / 58';
    const combinedPhone = s.phone || `${phonePrimary}, ${phoneSecondary}`;
    const address = s.address || 'Khadpathar, Renukoot, Sonbhadra, Uttar Pradesh - 231217';
    const opHours = s.operating_hours || 'Mon - Sat: 8:00 AM - 2:00 PM';

    setAllText('system_name', sysName);
    setAllText('tagline', s.tagline || `Holistic Education • Renukoot • CBSE Aff. ${affNo}`);
    setAllText('affiliation_no', affNo);
    setAllText('school_code', schoolCode);
    setAllText('system_email', sysEmail);
    setAllText('careers_email', careersEmail);
    setAllText('phone', combinedPhone);
    setAllText('phone_primary', phonePrimary);
    setAllText('phone_secondary', phoneSecondary);
    setAllText('phone_topbar', `${phonePrimary} / ${phoneSecondary.replace(/^\+91\s*761\s*700\s*/i, '')}`);
    setAllText('operating_hours', opHours);
    setAllText('address', address);
    setAllText('hero_badge', s.hero_badge || `Affiliated to CBSE, New Delhi (Aff. No. ${affNo}) • Est. ${s.established_year || '2014'}`);
    setAllText('hero_title', s.hero_title);
    setAllText('hero_desc', s.hero_desc);
    setAllText('admission_banner_text', s.admission_banner_text);
    setAllText('stat_graduated', s.stat_graduated || '500+');
    setAllText('stat_pass_rate', s.stat_pass_rate || '93.02%');
    setAllText('stat_classrooms_labs', s.stat_classrooms_labs || '28 & 6');
    setAllText('stat_awards', s.stat_awards || '45+');
    setAllText('chairman_name', s.chairman_name || 'Mr. Rajeev Sinha');
    setAllText('director_name', s.director_name || 'Mrs. Reeta Sinha');
    setAllText('principal_name', s.principal_name || s.mpd_principal_name || 'Mrs. Reena Singh');

    const admHeading = document.getElementById('gs-adm-session-title');
    if (admHeading) {
        admHeading.textContent = `Apply for Admission (${s.current_session || '2026–2027'} Session)`;
    }
    const eventsTicker = document.getElementById('gs-live-events-ticker');
    if (eventsTicker && s.ticker_event_text) {
        eventsTicker.textContent = s.ticker_event_text;
    }

    // Update email/phone/WhatsApp/social hrefs cleanly
    const cleanPhone = (p) => String(p || '').replace(/[^\d+]/g, '');
    document.querySelectorAll('a[data-gs-site="top_email"], a[data-gs-site="email"]').forEach(a => {
        a.href = `mailto:${sysEmail}`;
    });
    document.querySelectorAll('a[data-gs-site="careers_email"]').forEach(a => {
        a.href = `mailto:${careersEmail}`;
    });
    document.querySelectorAll('a[data-gs-site="top_phone"], a[data-gs-site="phone_primary"]').forEach(a => {
        const digits = cleanPhone(phonePrimary);
        if (digits) a.href = `tel:${digits}`;
    });
    document.querySelectorAll('a[data-gs-site="phone_secondary"]').forEach(a => {
        const digits = cleanPhone(phoneSecondary.split('/')[0]);
        if (digits) a.href = `tel:${digits}`;
    });

    const safeHttpUrl = (u) => /^https?:\/\//i.test(String(u || '').trim()) ? String(u).trim() : null;
    if (safeHttpUrl(s.facebook_url)) {
        document.querySelectorAll('a[aria-label="Facebook"]').forEach(a => { a.href = safeHttpUrl(s.facebook_url); });
    }
    if (safeHttpUrl(s.instagram_url)) {
        document.querySelectorAll('a[aria-label="Instagram"]').forEach(a => { a.href = safeHttpUrl(s.instagram_url); });
    }
    if (safeHttpUrl(s.youtube_url)) {
        document.querySelectorAll('a[aria-label="YouTube"]').forEach(a => { a.href = safeHttpUrl(s.youtube_url); });
    }
    if (s.whatsapp_number) {
        const waDigits = cleanPhone(s.whatsapp_number);
        if (waDigits) {
            document.querySelectorAll('a[aria-label="WhatsApp"], a.gs-whatsapp-float').forEach(a => {
                a.href = `https://wa.me/${waDigits}`;
            });
        }
    }

    // Update Mandatory Public Disclosure Summary & Tables A-E
    const principalDisplay = s.mpd_principal_name || s.principal_name || 'Mrs. Reena Singh';
    const xYear = s.mpd_x_year || '2025';
    const xReg = s.mpd_x_reg || '43';
    const xPassed = s.mpd_x_passed || '40';
    const xPct = s.mpd_x_pct || '93.02%';
    const xiiYear = s.mpd_xii_year || '2025';
    const xiiReg = s.mpd_xii_reg || '65';
    const xiiPassed = s.mpd_xii_passed || '52';
    const xiiPct = s.mpd_xii_pct || '80%';
    const staffTotal = s.mpd_staff_total || '29';
    const staffPgt = s.mpd_staff_pgt || '13';
    const staffTgt = s.mpd_staff_tgt || '4';
    const staffPrt = s.mpd_staff_prt || '5';
    const staffCouns = s.mpd_staff_counsellor || 'Yes';
    const campusShort = s.mpd_campus_area_short || '8,093 Sq.M';
    const campusFull = s.mpd_campus_area || '8,093 Sq. Mtrs. (Eco-Friendly Campus, Khadpathar)';
    const classrooms = s.mpd_classrooms || '28 Classrooms (55.74 Sq. Mtrs.)';
    const labs = s.mpd_labs || '6 Laboratories (46.45 Sq. Mtrs.)';
    const internet = s.mpd_internet || 'Yes';
    const toiletsGirls = s.mpd_toilets_girls || '3';
    const toiletsBoys = s.mpd_toilets_boys || '7';
    const ytStatus = s.mpd_youtube_status || 'Official YouTube Channel Active';

    setAllText('mpd_school_name', s.mpd_school_name || sysName);
    setAllText('mpd_address', s.mpd_address || `${sysName}, ${address}`);
    setAllText('mpd_principal_name', principalDisplay);
    setAllText('mpd_principal_banner', `Principal: ${principalDisplay}`);
    setAllText('mpd_email', s.mpd_email || `${sysEmail} / ${careersEmail}`);
    setAllText('mpd_contact', s.mpd_contact || `${phonePrimary}, ${phoneSecondary}`);
    setAllText('mpd_doc_affiliation_status', s.mpd_doc_affiliation_status || 'Maintained on File at School Office');
    setAllText('mpd_doc_safety_status', s.mpd_doc_safety_status || 'Verified & Active');
    setAllText('mpd_doc_governance_status', s.mpd_doc_governance_status || 'Published & Available');
    setAllText('mpd_faculty_kpi', `${staffTotal} Faculty`);
    setAllText('mpd_faculty_sub', `${staffPgt} PGT • ${staffTgt} TGT • ${staffPrt} PRT • Counsellor: ${staffCouns}`);
    setAllText('mpd_campus_kpi', campusShort);
    setAllText('mpd_campus_sub', `${classrooms.split('(')[0].trim()} • ${labs.split('(')[0].trim()} • Internet: ${internet}`);
    setAllText('mpd_table_staff_label', `Teaching Staff (Total: ${staffTotal})`);
    setAllText('mpd_table_staff_detail', `Principal: ${principalDisplay} • PGT: ${staffPgt} • TGT: ${staffTgt} • PRT: ${staffPrt} • Counsellor & Wellness Teacher: ${staffCouns}`);
    setAllText('mpd_campus_area', campusFull);
    setAllText('mpd_table_rooms_detail', `${classrooms} • ${labs} • High-Speed Internet: ${internet}`);
    setAllText('mpd_table_sanitation_detail', `Girls Toilets: ${toiletsGirls} • Boys Toilets: ${toiletsBoys} • ${ytStatus}`);

    // Render create/delete-only Board Examination Results Table C dynamically
    let boardRows = [
        { class_name: 'Class X (CBSE)', year: xYear, registered: xReg, passed: xPassed, pass_pct: xPct },
        { class_name: 'Class XII (CBSE)', year: xiiYear, registered: xiiReg, passed: xiiPassed, pass_pct: xiiPct },
    ];
    if (s.mpd_board_results !== undefined && s.mpd_board_results !== null && s.mpd_board_results !== '') {
        try {
            const parsed = typeof s.mpd_board_results === 'string' ? JSON.parse(s.mpd_board_results) : s.mpd_board_results;
            if (Array.isArray(parsed)) boardRows = parsed;
        } catch (_) {}
    }

    const tbody = document.getElementById('gs-disclosure-board-results-body');
    if (tbody) {
        tbody.innerHTML = '';
        if (boardRows.length === 0) {
            const tr = document.createElement('tr');
            const td = document.createElement('td');
            td.colSpan = 5;
            td.style.textAlign = 'center';
            td.style.color = '#64748b';
            td.textContent = 'No board examination results recorded.';
            tr.appendChild(td);
            tbody.appendChild(tr);
        } else {
            boardRows.forEach(row => {
                const tr = document.createElement('tr');
                [row.class_name, row.year, row.registered, row.passed].forEach(val => {
                    const td = document.createElement('td');
                    td.textContent = String(val ?? '');
                    tr.appendChild(td);
                });
                const pctTd = document.createElement('td');
                const strong = document.createElement('strong');
                strong.textContent = String(row.pass_pct ?? '');
                pctTd.appendChild(strong);
                tr.appendChild(pctTd);
                tbody.appendChild(tr);
            });
        }
    }

    const latestX = [...boardRows].reverse().find(r => /class\s*x(?!i)/i.test(String(r.class_name || '')));
    const latestXII = [...boardRows].reverse().find(r => /class\s*xii/i.test(String(r.class_name || '')));
    if (latestX || latestXII) {
        const parts = [];
        if (latestX) parts.push(`${latestX.class_name} (${latestX.year}): ${latestX.passed}/${latestX.registered} Passed (${latestX.pass_pct})`);
        if (latestXII) parts.push(`${latestXII.class_name} (${latestXII.year}): ${latestXII.passed}/${latestXII.registered} Passed (${latestXII.pass_pct})`);
        setAllText('mpd_results_banner', parts.join('  |  '));
    } else {
        setAllText('mpd_results_banner', 'No Board Examination Results published yet.');
    }
}
window.applyPublicSiteAndDisclosureSettings = applyPublicSiteAndDisclosureSettings;

function renderPublicHeroSlides(slides) {
    const container = document.getElementById('gs-hero-slides');
    const dotsWrap = document.getElementById('gs-hero-dots');
    if (!container || !Array.isArray(slides) || slides.length === 0) return;

    container.innerHTML = '';
    if (dotsWrap) dotsWrap.innerHTML = '';

    slides.forEach((sl, idx) => {
        const slideDiv = document.createElement('div');
        slideDiv.className = idx === 0 ? 'gs-hero-slide active' : 'gs-hero-slide';

        const img = document.createElement('img');
        img.src = String(sl.image || 'assets/gs/banner-school-stories.jpg');
        img.alt = String(sl.alt || sl.title || 'Greenland School Campus');
        slideDiv.appendChild(img);

        const scrim = document.createElement('div');
        scrim.className = 'gs-hero-scrim';
        slideDiv.appendChild(scrim);

        const content = document.createElement('div');
        content.className = 'gs-hero-content-wrap';

        if (sl.pill) {
            const pillDiv = document.createElement('div');
            pillDiv.className = 'gs-hero-pill';
            const icon = document.createElement('i');
            icon.className = `fas ${sl.pill_icon || 'fa-award'}`;
            const span = document.createElement('span');
            if (idx === 0) span.setAttribute('data-gs-text', 'hero_badge');
            span.textContent = String(sl.pill);
            pillDiv.appendChild(icon);
            pillDiv.appendChild(span);
            content.appendChild(pillDiv);
        }

        const h1 = document.createElement('h1');
        h1.className = 'gs-hero-title';
        if (idx === 0) h1.setAttribute('data-gs-text', 'hero_title');
        const fullTitle = String(sl.title || 'Greenland School, Renukoot');
        const highlight = String(sl.title_highlight || '').trim();
        if (highlight && fullTitle.includes(highlight)) {
            const pos = fullTitle.indexOf(highlight);
            h1.appendChild(document.createTextNode(fullTitle.slice(0, pos)));
            const hlSpan = document.createElement('span');
            hlSpan.textContent = highlight;
            h1.appendChild(hlSpan);
            h1.appendChild(document.createTextNode(fullTitle.slice(pos + highlight.length)));
        } else {
            h1.textContent = fullTitle;
        }
        content.appendChild(h1);

        if (sl.desc) {
            const p = document.createElement('p');
            p.className = 'gs-hero-desc';
            if (idx === 0) p.setAttribute('data-gs-text', 'hero_desc');
            p.textContent = String(sl.desc);
            content.appendChild(p);
        }

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'gs-hero-actions';
        if (sl.primary_label) {
            const a1 = document.createElement('a');
            a1.className = 'gs-hero-btn-gold';
            a1.href = String(sl.primary_href || '#admissions');
            a1.textContent = String(sl.primary_label);
            actionsDiv.appendChild(a1);
        }
        if (sl.secondary_label) {
            const b2 = document.createElement('button');
            b2.type = 'button';
            b2.className = 'gs-hero-btn-green';
            b2.onclick = () => { if (typeof openPortalLogin === 'function') openPortalLogin(); };
            b2.textContent = String(sl.secondary_label);
            actionsDiv.appendChild(b2);
        }
        if (sl.tertiary_label) {
            const a3 = document.createElement('a');
            a3.className = 'gs-hero-btn-ghost';
            a3.href = String(sl.tertiary_href || '#about');
            a3.textContent = String(sl.tertiary_label);
            actionsDiv.appendChild(a3);
        }
        if (actionsDiv.children.length > 0) {
            content.appendChild(actionsDiv);
        }

        slideDiv.appendChild(content);
        container.appendChild(slideDiv);

        if (dotsWrap) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = idx === 0 ? 'gs-hero-dot active' : 'gs-hero-dot';
            dot.setAttribute('aria-label', `Slide ${idx + 1}`);
            dot.onclick = () => {
                setGsHeroSlide(idx);
                restartGsHeroTimer();
            };
            dotsWrap.appendChild(dot);
        }
    });

    gsHeroIndex = 0;
    setGsHeroSlide(0);
}
window.renderPublicHeroSlides = renderPublicHeroSlides;

function renderPublicAdmissionBanner(imgPath) {
    const imgEl = document.getElementById('gs-admission-banner-img');
    if (imgEl && imgPath) {
        imgEl.src = String(imgPath);
    }
}
window.renderPublicAdmissionBanner = renderPublicAdmissionBanner;

function createMosaicItemNode(photo) {
    const item = document.createElement('div');
    item.className = 'gs-mosaic-item';
    const src = String(photo.image || 'assets/gs/activity-1.jpg');
    const title = String(photo.title || photo.alt || 'Campus Co-curricular Activity');
    item.onclick = () => openGsLightbox(src, title);

    const img = document.createElement('img');
    img.src = src;
    img.alt = String(photo.alt || title);
    item.appendChild(img);
    return item;
}

function renderPublicSharedGallery(photos) {
    if (!Array.isArray(photos) || photos.length === 0) return;

    // 1. Update #gallery horizontal carousel
    const track = document.getElementById('gs-gallery-track');
    if (track) {
        track.innerHTML = '';
        photos.forEach(p => {
            const slide = document.createElement('div');
            slide.className = 'gs-gallery-slide';
            const src = String(p.image || 'assets/gs/activity-1.jpg');
            const title = String(p.title || 'Campus Activity');
            const desc = String(p.desc || 'Greenland School Renukoot campus showcase');
            slide.onclick = () => openGsLightbox(src, title);

            const img = document.createElement('img');
            img.src = src;
            img.alt = String(p.alt || title);
            img.style.objectPosition = 'center 25%';
            slide.appendChild(img);

            const cap = document.createElement('div');
            cap.className = 'gs-gallery-caption';
            const h4 = document.createElement('h4');
            h4.textContent = title;
            const para = document.createElement('p');
            para.textContent = desc;
            cap.appendChild(h4);
            cap.appendChild(para);
            slide.appendChild(cap);

            track.appendChild(slide);
        });
        gsGalleryOffset = 0;
        track.style.transform = 'translateX(0px)';
    }

    // 2. Update #cocurricular asymmetric mosaic + overflow row synchronously
    const grid = document.getElementById('gs-cocurricular-grid');
    const extraGrid = document.getElementById('gs-cocurricular-extra');
    if (grid) {
        grid.innerHTML = '';
        const primary = photos.slice(0, 5);

        const leftCol = document.createElement('div');
        leftCol.className = 'gs-mosaic-col';
        if (primary[0]) leftCol.appendChild(createMosaicItemNode(primary[0]));
        if (primary[1]) leftCol.appendChild(createMosaicItemNode(primary[1]));
        if (leftCol.children.length > 0) grid.appendChild(leftCol);

        const centerPhoto = primary[2] || primary[0];
        if (primary.length >= 3 && centerPhoto) {
            const centerItem = createMosaicItemNode(centerPhoto);
            centerItem.classList.add('gs-mosaic-center');
            grid.appendChild(centerItem);
        }

        if (primary[3] || primary[4]) {
            const rightCol = document.createElement('div');
            rightCol.className = 'gs-mosaic-col';
            if (primary[3]) rightCol.appendChild(createMosaicItemNode(primary[3]));
            if (primary[4]) rightCol.appendChild(createMosaicItemNode(primary[4]));
            grid.appendChild(rightCol);
        }
    }

    if (extraGrid) {
        extraGrid.innerHTML = '';
        if (photos.length > 5) {
            photos.slice(5).forEach(p => {
                extraGrid.appendChild(createMosaicItemNode(p));
            });
        }
    }
}
window.renderPublicSharedGallery = renderPublicSharedGallery;

function renderPublicSiteMedia(mediaData) {
    if (!mediaData || typeof mediaData !== 'object') return;
    if (mediaData.admission_banner_image) {
        renderPublicAdmissionBanner(mediaData.admission_banner_image);
    }
    if (Array.isArray(mediaData.gallery_photos) && mediaData.gallery_photos.length > 0) {
        renderPublicSharedGallery(mediaData.gallery_photos);
    }
}
window.renderPublicSiteMedia = renderPublicSiteMedia;

async function syncPublicSiteMedia() {
    try {
        const res = await fetch('/api/site_media');
        const data = await res.json();
        if (data && data.success) {
            renderPublicSiteMedia(data);
        }
    } catch (_) {
        // Keep static HTML fallback on error
    }
}
window.syncPublicSiteMedia = syncPublicSiteMedia;

async function syncPublicHeroSlides() {
    try {
        const res = await fetch('/api/hero_slides');
        const data = await res.json();
        if (data && Array.isArray(data.slides) && data.slides.length > 0) {
            renderPublicHeroSlides(data.slides);
            if (window.__gsSiteSettings) {
                const s = window.__gsSiteSettings;
                const badge = document.querySelector('#gs-hero-slides [data-gs-text="hero_badge"]');
                const title = document.querySelector('#gs-hero-slides [data-gs-text="hero_title"]');
                const desc = document.querySelector('#gs-hero-slides [data-gs-text="hero_desc"]');
                if (badge && s.hero_badge) badge.textContent = s.hero_badge;
                if (title && s.hero_title) title.textContent = s.hero_title;
                if (desc && s.hero_desc) desc.textContent = s.hero_desc;
            }
        }
    } catch (_) {
        // Keep initial HTML slides on fallback
    }
}
window.syncPublicHeroSlides = syncPublicHeroSlides;

async function syncPublicNewsTicker() {
    const tickerEl = document.getElementById('gs-live-news-ticker');
    if (!tickerEl) return;
    try {
        const res = await fetch('/api/notices');
        const notices = await res.json();
        if (Array.isArray(notices) && notices.length > 0) {
            const latest = notices[0];
            tickerEl.textContent = `${latest.title} (${latest.date}) — ${latest.category}`;
        } else {
            tickerEl.textContent = 'Admissions & Academic Updates — Check Official Notice Board for upcoming circulars.';
        }
    } catch (_) {
        // Keep default institutional announcement if server is starting
    }
}

async function syncPublicSiteDetails() {
    try {
        const res = await fetch('/api/settings');
        const settings = await res.json();
        if (settings && typeof settings === 'object') {
            applyPublicSiteAndDisclosureSettings(settings);
        }
    } catch (_) {
        // Keep default HTML fallback if server is starting
    }
}

document.addEventListener('DOMContentLoaded', () => {
    restartGsHeroTimer();
    syncPublicNewsTicker();
    syncPublicSiteDetails();
    syncPublicHeroSlides();
    syncPublicSiteMedia();
});
