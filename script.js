// ===== SCROLL PROGRESS INDICATOR =====
const scrollProgress = document.getElementById('scrollProgress');

function updateScrollProgress() {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / scrollHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
}

window.addEventListener('scroll', updateScrollProgress);

// ===== PARALLAX EFFECTS =====
function handleParallax() {
    const scrolled = window.scrollY;
    
    // Hero section parallax
    const parallaxBg = document.querySelector('.parallax-bg');
    if (parallaxBg) {
        parallaxBg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
    
    // Message section parallax
    const parallaxImage = document.querySelector('.parallax-image');
    if (parallaxImage) {
        const messageSection = document.querySelector('.message-section');
        if (messageSection) {
            const rect = messageSection.getBoundingClientRect();
            const offset = (rect.top - window.innerHeight) * -0.4;
            parallaxImage.style.transform = `translateY(${offset}px)`;
        }
    }
    
    // RSVP section parallax
    const parallaxBg2 = document.querySelector('.parallax-bg-2');
    if (parallaxBg2) {
        const rsvpSection = document.querySelector('.rsvp-section');
        if (rsvpSection) {
            const rect = rsvpSection.getBoundingClientRect();
            const offset = (rect.top - window.innerHeight) * -0.6;
            parallaxBg2.style.transform = `translateY(${offset}px)`;
        }
    }
    
    // Details section parallax
    const parallaxLayer = document.querySelector('.parallax-layer');
    if (parallaxLayer) {
        const detailsSection = document.querySelector('.details-section');
        if (detailsSection) {
            const rect = detailsSection.getBoundingClientRect();
            const offset = (rect.top - window.innerHeight) * -0.3;
            parallaxLayer.style.transform = `translateY(${offset}px)`;
        }
    }
}

window.addEventListener('scroll', handleParallax);

// ===== SCROLL REVEAL ANIMATIONS =====
function revealOnScroll() {
    const reveals = document.querySelectorAll('.scroll-reveal');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            const delay = element.dataset.delay || 0;
            setTimeout(() => {
                element.classList.add('active');
            }, delay);
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== CONFETTI ANIMATION =====
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#11998e', '#38ef7d'];
    
    for (let i = 0; i < 150; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.3 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            confettiContainer.appendChild(confetti);
            
            requestAnimationFrame(() => {
                confetti.classList.add('active');
            });
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 20);
    }
}

// ===== RSVP BUTTON HANDLERS =====
const acceptBtn = document.getElementById('acceptBtn');
const declineBtn = document.getElementById('declineBtn');
const modal = document.getElementById('responseModal');
const closeModalBtn = document.getElementById('closeModal');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const modalIcon = document.getElementById('modalIcon');

// Add card selection animation
const acceptCard = document.getElementById('acceptCard');
const declineCard = document.getElementById('declineCard');

acceptCard.addEventListener('click', function() {
    acceptCard.style.transform = 'translateY(-20px) scale(1.05)';
    setTimeout(() => {
        acceptCard.style.transform = '';
    }, 300);
});

declineCard.addEventListener('click', function() {
    declineCard.style.transform = 'translateY(-20px) scale(1.05)';
    setTimeout(() => {
        declineCard.style.transform = '';
    }, 300);
});

acceptBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    createConfetti();
    modalIcon.textContent = '🎉';
    modalTitle.textContent = 'Wonderful!';
    modalMessage.textContent = 'Thank you! Can\'t wait to celebrate with your whole family! The kids will love it! 🎈👨‍👩‍👧‍👦';
    modal.classList.add('show');
});

declineBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    modalIcon.textContent = '😢';
    modalTitle.textContent = 'We\'ll Miss Your Family!';
    modalMessage.textContent = 'Thanks for letting us know. Hope to see you and the family next time! 💕';
    modal.classList.add('show');
});

closeModalBtn.addEventListener('click', function() {
    modal.classList.remove('show');
});

// Close modal on backdrop click
const modalBackdrop = document.querySelector('.modal-backdrop');
if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function() {
        modal.classList.remove('show');
    });
}

// Close modal on ESC key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        modal.classList.remove('show');
    }
});

// ===== SMOOTH SCROLL FOR MOUSE INDICATOR =====
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function() {
        document.querySelector('.details-section').scrollIntoView({ 
            behavior: 'smooth' 
        });
    });
}

// ===== UPDATE EVENT DETAILS =====
function updateEventDetails() {
    // Sunday, October 12th, 2025
    document.getElementById('eventDate').textContent = 'Sunday, October 12th, 2025';
    document.getElementById('eventTime').textContent = '7:00 PM onwards';
    document.getElementById('eventLocation').textContent = 'My Place';
    document.getElementById('eventAddress').textContent = 'An intimate evening just for your family';
}

// ===== COUNTDOWN TIMER =====
function startCountdown() {
    // Set target date: October 12, 2025 at 7:00 PM (19:00)
    const year = 2025;
    const month = 10; // October (1-12 format for this method)
    const day = 12;
    const hour = 19; // 7 PM
    const minute = 0;
    const second = 0;
    
    // Create date string in format: 2025-10-12T19:00:00
    const dateString = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')}`;
    const targetDate = new Date(dateString);
    
    function updateCountdown() {
        const now = new Date();
        const distance = targetDate.getTime() - now.getTime();
        
        // Get the countdown elements
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        
        // Check if elements exist
        if (!daysEl || !hoursEl || !minutesEl || !secondsEl) {
            return;
        }
        
        if (distance < 0) {
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update the display
        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }
    
    // Run immediately
    updateCountdown();
    
    // Then run every second
    setInterval(updateCountdown, 1000);
}

// ===== BACKGROUND MUSIC =====
const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
const musicIcon = document.querySelector('.music-icon');
const musicText = document.querySelector('.music-text');
let isPlaying = false;

musicToggle.addEventListener('click', function() {
    if (isPlaying) {
        bgMusic.pause();
        musicIcon.textContent = '🎵';
        musicText.textContent = 'Play Music';
        musicToggle.classList.remove('playing');
    } else {
        bgMusic.play();
        musicIcon.textContent = '🎶';
        musicText.textContent = 'Pause Music';
        musicToggle.classList.add('playing');
    }
    isPlaying = !isPlaying;
});

// ===== CURSOR TRAIL EFFECT =====
const canvas = document.getElementById('cursorCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 5 + 2;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 3 - 1.5;
        this.color = `hsl(${Math.random() * 60 + 280}, 70%, 60%)`;
        this.life = 100;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= 2;
        if (this.size > 0.2) this.size -= 0.1;
    }
    
    draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.life / 100;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', function(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    for (let i = 0; i < 3; i++) {
        particles.push(new Particle(mouseX, mouseY));
    }
});

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        if (particles[i].life <= 0) {
            particles.splice(i, 1);
            i--;
        }
    }
    
    requestAnimationFrame(animateParticles);
}

animateParticles();

window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ===== INTERACTIVE CARD TILT =====
const cards = document.querySelectorAll('.detail-card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.05)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
    
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        this.style.transform = `translateY(-15px) scale(1.05) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
});

// ===== INTERACTIVE FLOATING EMOJIS =====
function createFloatingEmoji() {
    const emojis = ['✨', '🌟', '💫', '⭐', '🎊', '🎉', '💝', '💖'];
    const emoji = document.createElement('div');
    emoji.className = 'floating-emoji';
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.left = Math.random() * 100 + '%';
    emoji.style.animationDuration = (Math.random() * 3 + 4) + 's';
    document.body.appendChild(emoji);
    
    setTimeout(() => emoji.remove(), 7000);
}

setInterval(createFloatingEmoji, 3000);

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Loaded - Initializing...');
    updateEventDetails();
    startCountdown();
    revealOnScroll();
    updateScrollProgress();
    handleParallax();
});

// Also try to start on window load as backup
window.addEventListener('load', function() {
    console.log('Window Loaded - Starting countdown...');
    startCountdown();
});
