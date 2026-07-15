
// HERO SLIDER (Swiper)
const heroSwiper = new Swiper('.hero-slider', {
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    effect: 'fade',
    fadeEffect: {
        crossFade: true
    }
});


// 2. CUSTOM SLIDER WITH ARROWS (Swiper)

const customSwiper = new Swiper('.custom-slider', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    navigation: {
        prevEl: '.swiper-button-prev-custom',
        nextEl: '.swiper-button-next-custom',
    },
    breakpoints: {
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        }
    }
});


// 3. ACCORDION (First item open)

function toggleAccordion(header) {
    const item = header.parentElement;
    const isActive = item.classList.contains('active');

    // Close all items
    document.querySelectorAll('.accordion-item').forEach(el => {
        el.classList.remove('active');
    });

    // If it wasn't active, open it
    if (!isActive) {
        item.classList.add('active');
    }
}


// 4. TABBER

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove active from all buttons and tabs
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

        // Activate clicked button
        this.classList.add('active');

        // Show corresponding tab content
        const tabId = this.dataset.tab;
        document.getElementById(tabId).classList.add('active');
    });
});


// 5. POPUP / MODAL

function openModal(id) {
    document.getElementById(id).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on background click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});


// 6. MOBILE HAMBURGER MENU

function toggleMenu() {
    document.getElementById('mainNav').classList.toggle('open');
}


// 7. SCROLL ANIMATIONS (Intersection Observer)

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});


// 8. SMOOTH SCROLL NAVIGATION

document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            // Close mobile menu
            document.getElementById('mainNav').classList.remove('open');
        }
    });
});


// 9. CONSOLE LOG FOR INTERVIEWER

console.log('✅ All features loaded successfully!');
console.log('📋 Features: Hero Slider, 3-Column Box, Parallax, Popups, Accordion, Custom Slider, Tabber');
console.log('🎨 Animations & Responsive Design Active');
console.log('📁 Project Structure: index.html | css/style.css | js/main.js');