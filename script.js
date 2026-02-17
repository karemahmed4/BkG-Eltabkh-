// Reveal animation on scroll
document.addEventListener('DOMContentLoaded', function() {
    const reveals = document.querySelectorAll('.stat-card, .expertise-card, .project-card, .skill-category, .contact-btn, .section-title');
    reveals.forEach(el => el.classList.add('reveal'));

    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        reveals.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // Smooth scroll for navigation links
    document.querySelectorAll('nav a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});