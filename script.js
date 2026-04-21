// =============================================
// CONFIGURATION - Personnalisez ici
// =============================================
const CONFIG = {
    weddingDate: '2007-04-21', // Date de mariage (à modifier)
    anniversaryDate: '2026-04-21', // Date d'anniversaire cible
    names: 'Elliot & Julien' // Noms des mariés
};

// =============================================
// PARTICLES BACKGROUND
// =============================================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// =============================================
// COUNTDOWN TIMER
// =============================================
function updateCountdown() {
    const targetDate = new Date(CONFIG.anniversaryDate).getTime();
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    } else {
        // C'est le jour J !
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
    }
}

// =============================================
// YEARS CALCULATOR
// =============================================
function updateYears() {
    const weddingDate = new Date(CONFIG.weddingDate);
    const now = new Date();
    let years = now.getFullYear() - weddingDate.getFullYear();

    // Ajustement si l'anniversaire n'est pas encore passé cette année
    const anniversaryThisYear = new Date(now.getFullYear(), weddingDate.getMonth(), weddingDate.getDate());
    if (now < anniversaryThisYear) {
        years--;
    }

    document.getElementById('years').textContent = Math.max(0, years);
}

// =============================================
// SCROLL NAVBAR EFFECT
// =============================================
function initScrollNav() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// =============================================
// GIFT BOX INTERACTION
// =============================================
function initGiftBox() {
    const giftBox = document.getElementById('giftBox');
    const surpriseMessage = document.getElementById('surpriseMessage');
    const clickHint = document.querySelector('.click-hint');

    giftBox.addEventListener('click', () => {
        giftBox.classList.add('open');
        clickHint.style.display = 'none';

        setTimeout(() => {
            surpriseMessage.classList.add('show');
            createConfetti();
        }, 600);
    });
}

// =============================================
// CONFETTI EFFECT
// =============================================
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#d4a5a5', '#e8b4b8', '#c9a962', '#f9e4e4', '#ffb6c1'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confettiContainer.appendChild(confetti);
    }
}

// =============================================
// TILT EFFECT FOR GALLERY
// =============================================
function initTiltEffect() {
    const galleryItems = document.querySelectorAll('[data-tilt]');

    galleryItems.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        item.addEventListener('mouseleave', () => {
            item.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}

// =============================================
// MUSIC TOGGLE
// =============================================
function initMusicToggle() {
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    let isPlaying = false;

    musicToggle.addEventListener('click', () => {
        isPlaying = !isPlaying;

        if (isPlaying) {
            bgMusic.play().catch(e => {
                console.log('Audio playback requires user interaction first');
                isPlaying = false;
            });
            musicToggle.classList.add('playing');
            musicToggle.textContent = '🎵';
        } else {
            bgMusic.pause();
            musicToggle.classList.remove('playing');
            musicToggle.textContent = '🔇';
        }
    });
}

// =============================================
// SMOOTH SCROLL FOR NAVIGATION
// =============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// =============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// =============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observer les éléments à animer
    document.querySelectorAll('.timeline-item, .gallery-item, .wish-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// =============================================
// UPDATE NAMES IN TITLE
// =============================================
function updatePageTitle() {
    document.title = `Joyeux Anniversaire ${CONFIG.names}`;

    // Optionnel: ajouter les noms dans le hero
    const subtitle = document.querySelector('.subtitle');
    if (subtitle && CONFIG.names) {
        subtitle.innerHTML = `Célébrant <span id="years">${CONFIG.years || 5}</span> années d'amour pour ${CONFIG.names}`;
    }
}

// =============================================
// INITIALISATION
// =============================================
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    updateCountdown();
    updateYears();
    initScrollNav();
    initGiftBox();
    initTiltEffect();
    initMusicToggle();
    initSmoothScroll();
    initScrollAnimations();
    updatePageTitle();

    // Mettre à jour le countdown chaque seconde
    setInterval(updateCountdown, 1000);
});

// =============================================
// BONUS: Heart cursor trail (optional fun effect)
// =============================================
let heartTrail = [];
let lastHeartTime = 0;

document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastHeartTime > 200) { // Créer un cœur tous les 200ms
        createHeartTrail(e.clientX, e.clientY);
        lastHeartTime = now;
    }
});

function createHeartTrail(x, y) {
    const heart = document.createElement('div');
    heart.textContent = '💕';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = (10 + Math.random() * 10) + 'px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.animation = 'heartFade 1s ease forwards';
    heart.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(heart);

    // Ajouter l'animation dynamiquement
    if (!document.getElementById('heartFadeStyle')) {
        const style = document.createElement('style');
        style.id = 'heartFadeStyle';
        style.textContent = `
            @keyframes heartFade {
                0% {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translateY(-50px) scale(0.5);
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Supprimer après animation
    setTimeout(() => heart.remove(), 1000);
}
