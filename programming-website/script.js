document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Add animation to topic cards on scroll
    const topicCards = document.querySelectorAll('.topic-card');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `fadeInUp 0.5s ease-out forwards`;
            }
        });
    }, {
        threshold: 0.1
    });

    topicCards.forEach(card => {
        card.style.opacity = '0'; // Hide cards initially
        observer.observe(card);
    });

    const frontendBtn = document.getElementById('choose-frontend');
    const backendBtn = document.getElementById('choose-backend');
    if (frontendBtn) {
        frontendBtn.addEventListener('click', function() {
            localStorage.setItem('signupPath', 'frontend');
        });
    }
    if (backendBtn) {
        backendBtn.addEventListener('click', function() {
            localStorage.setItem('signupPath', 'backend');
        });
    }
});

// Zigzag line draw animation and content reveal
window.addEventListener('DOMContentLoaded', function() {
    document.querySelector('.main-content').classList.add('visible');
});

// Add keyframes for the animation in CSS
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
`;
document.head.appendChild(style); 