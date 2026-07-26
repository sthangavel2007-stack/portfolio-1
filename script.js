/* ==========================================================================
   PORTFOLIO INTERACTIVE SCRIPT - THANGAVEL S
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initCanvasBackground();
    initTypingEffect();
    initNavbarScroll();
    initMobileMenu();
    initStatCounters();
    initProjectFilters();
    initContactForm();
    initScrollSpy();
    initProjectModal();
});


/* --------------------------------------------------------------------------
   1. Canvas Particle Background Animation
   -------------------------------------------------------------------------- */
function initCanvasBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 20), 60);

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2 + 1,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            alpha: Math.random() * 0.5 + 0.2
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 140) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 242, 254, ${0.15 * (1 - dist / 140)})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        // Render particles
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 242, 254, ${p.alpha})`;
            ctx.shadowBlur = 8;
            ctx.shadowColor = '#00f2fe';
            ctx.fill();
            ctx.shadowBlur = 0;
        });

        requestAnimationFrame(animate);
    }

    animate();
}

/* --------------------------------------------------------------------------
   2. Typing Effect for Subtitle
   -------------------------------------------------------------------------- */
function initTypingEffect() {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;

    const roles = [
        "AI & Data Science Student",
        "Machine Learning Enthusiast",
        "Computer Vision Researcher",
        "IEEE Student Member"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            charIndex--;
            typingSpeed = 50;
        } else {
            charIndex++;
            typingSpeed = 100;
        }

        typingElement.textContent = currentRole.substring(0, charIndex);

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at top
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

/* --------------------------------------------------------------------------
   3. Navbar Scroll Effect
   -------------------------------------------------------------------------- */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* --------------------------------------------------------------------------
   4. Mobile Hamburger Menu
   -------------------------------------------------------------------------- */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!hamburger || !navMenu) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/* --------------------------------------------------------------------------
   5. Stat Counters Animation
   -------------------------------------------------------------------------- */
function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    function startCounting() {
        const heroSection = document.getElementById('home');
        if (!heroSection) return;

        const rect = heroSection.getBoundingClientRect();
        if (rect.top <= window.innerHeight && !animated) {
            animated = true;
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'), 10);
                let current = 0;
                const increment = Math.ceil(target / 40);
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        stat.textContent = target;
                        clearInterval(timer);
                    } else {
                        stat.textContent = current;
                    }
                }, 40);
            });
        }
    }

    window.addEventListener('scroll', startCounting);
    startCounting();
}

/* --------------------------------------------------------------------------
   6. Project Category Filtering
   -------------------------------------------------------------------------- */
function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (!filterBtns.length || !projectCards.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Active button highlight
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === cardCategory) {
                    card.classList.remove('hide');
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });
}

/* --------------------------------------------------------------------------
   7. Contact Form Handling
   -------------------------------------------------------------------------- */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (!contactForm || !formStatus) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !subject || !message) {
            formStatus.className = 'form-status error';
            formStatus.textContent = 'Please fill out all required fields.';
            return;
        }

        formStatus.className = 'form-status success';
        formStatus.textContent = `Thank you, ${name}! Your message has been sent successfully. I will get back to you shortly.`;

        contactForm.reset();

        setTimeout(() => {
            formStatus.textContent = '';
        }, 5000);
    });
}

/* --------------------------------------------------------------------------
   8. Scroll Spy & Active Nav Link Highlight
   -------------------------------------------------------------------------- */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

/* --------------------------------------------------------------------------
   9. Project Modal Popup & Interactive Data
   -------------------------------------------------------------------------- */
const projectsData = {
    'smart-helmet': {
        title: 'Smart Helmet',
        badge: 'IoT & Safety System',
        overview: 'An IoT-based helmet integration system designed to improve rider safety by ensuring that the bike ignition is enabled only when the rider is wearing the helmet.',
        objective: 'To enforce mandatory helmet usage by integrating an RF transmitter in the helmet with an RF receiver and relay connected to the bike ignition system.',
        howItWorks: 'The helmet contains an RF transmitter. When the rider wears the helmet, the transmitter sends a signal to the RF receiver installed on the bike. The receiver activates the relay, allowing the bike ignition to operate.',
        technologies: ['RF Transmitter', 'RF Receiver', 'Relay Module', 'Ignition System'],
        features: [
            'Helmet-based ignition control',
            'RF wireless communication',
            'Low-cost safety solution',
            'Automated helmet safety enforcement'
        ],
        status: 'Prototype / Project Presentation',
        pptUrl: 'projects/helmet-presentation.pdf',
        demoUrl: 'https://www.instagram.com/reel/DJNxB9PzNlw/?igsh=cTUzMTVyYms5a2M2'
    },
    'skyguard-drone': {
        title: 'SkyGuard Drone',
        badge: 'AI & Environmental Robotics',
        overview: 'An AI-powered autonomous drone system designed to monitor air quality in real time, identify pollution clouds and support targeted air-quality improvement.',
        objective: 'To provide a mobile and adaptive solution for monitoring localized pollution and improving air quality in affected areas.',
        howItWorks: 'Sensors monitor pollution levels while the AI system identifies pollution areas. The drone can navigate towards affected locations for targeted monitoring and treatment.',
        technologies: ['AI', 'Autonomous Drone', 'PMS5003', 'MQ135', 'ESP32', 'LiDAR'],
        features: [
            'Real-time air-quality monitoring',
            'Pollution detection',
            'AI-based analysis',
            'Autonomous drone concept',
            'Targeted pollution treatment concept'
        ],
        status: 'Project Concept / Presentation',
        pptUrl: 'projects/skyguard-presentation.pdf'
    },
    'smart-door': {
        title: 'Smart Door',
        badge: 'IoT & Security Systems',
        overview: 'An IoT-based smart door notification alert system designed to improve security by detecting door activity and sending real-time notifications to the user.',
        objective: 'To enhance security monitoring and provide real-time alerts when door activity is detected.',
        howItWorks: 'A sensor detects door activity. The controller processes the sensor data and generates a notification alert for the user.',
        technologies: ['Python', 'Embedded C', 'Arduino IDE', 'ESP8266', 'Sensors', 'Buzzer'],
        features: [
            'Door activity detection',
            'Real-time notification alerts',
            'Improved security monitoring',
            'Quick alert system'
        ],
        status: 'Prototype / Implemented and Tested',
        pptUrl: 'projects/smart-door-presentation.pdf'
    }
};

function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalBadge = document.getElementById('modal-badge');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const viewBtns = document.querySelectorAll('.view-project-btn');

    if (!modal || !modalClose || !modalBody) return;

    viewBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = btn.getAttribute('data-project');
            const data = projectsData[projectId];

            if (!data) return;

            modalBadge.textContent = data.badge;
            modalTitle.textContent = data.title;

            modalBody.innerHTML = `
                <div class="modal-section">
                    <h4>📌 Project Overview</h4>
                    <p>${data.overview}</p>
                </div>

                <div class="modal-section">
                    <h4>🎯 Objective</h4>
                    <p>${data.objective}</p>
                </div>

                <div class="modal-section">
                    <h4>⚙️ How It Works</h4>
                    <p>${data.howItWorks}</p>
                </div>

                <div class="modal-section">
                    <h4>🛠️ Technologies Used</h4>
                    <div class="modal-tech-tags">
                        ${data.technologies.map(tech => `<span>${tech}</span>`).join('')}
                    </div>
                </div>

                <div class="modal-section">
                    <h4>✨ Key Features</h4>
                    <ul class="modal-feature-list">
                        ${data.features.map(feat => `<li><i class="fa-solid fa-circle-check"></i> <span>${feat}</span></li>`).join('')}
                    </ul>
                </div>

                <div class="modal-section">
                    <h4>📊 Project Status</h4>
                    <span class="status-badge">${data.status}</span>
                </div>

                <div class="modal-section modal-ppt-section">
                    <h4>📄 Media & Presentation</h4>
                    <div class="modal-action-buttons">
                        <a href="${data.pptUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary modal-ppt-btn">
                            <i class="fa-solid fa-file-pdf"></i> 📄 View PPT
                        </a>
                        ${data.demoUrl ? `
                        <a href="${data.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary modal-demo-btn">
                            <i class="fa-brands fa-instagram"></i> 🎥 Watch Demo
                        </a>
                        ` : ''}
                    </div>
                </div>
            `;

            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

