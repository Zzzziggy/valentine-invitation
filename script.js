/* ===================================
   VALENTINE'S DAY INVITATION
   Interactive Features & Animations
   =================================== */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    /* ===================================
       FLOATING HEARTS BACKGROUND
       =================================== */
    const heartsContainer = document.getElementById('heartsContainer');
    const heartEmojis = ['💕', '💖', '❤️', '💗', '💝', '💓'];
    
    // Generate floating hearts periodically
    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
        heart.style.animationDelay = Math.random() * 5 + 's';
        
        heartsContainer.appendChild(heart);
        
        // Remove heart after animation completes
        setTimeout(() => {
            heart.remove();
        }, 20000);
    }
    
    // Create hearts at intervals
    setInterval(createFloatingHeart, 3000);
    
    // Create initial hearts
    for (let i = 0; i < 5; i++) {
        setTimeout(createFloatingHeart, i * 600);
    }
    
    /* ===================================
       MUSIC CONTROL
       =================================== */
    const musicControl = document.getElementById('musicControl');
    const bgMusic = document.getElementById('bgMusic');
    let isPlaying = false;
    
    musicControl.addEventListener('click', function() {
        if (isPlaying) {
            bgMusic.pause();
            musicControl.classList.remove('playing');
            musicControl.textContent = '🎵';
            isPlaying = false;
        } else {
            // Note: Browsers require user interaction to play audio
            bgMusic.play().catch(err => {
                console.log('Audio playback failed:', err);
            });
            musicControl.classList.add('playing');
            musicControl.textContent = '🔊';
            isPlaying = true;
        }
    });
    
    /* ===================================
       HEART BUTTON - REVEAL MESSAGE
       =================================== */
    const heartButton = document.getElementById('heartButton');
    const messageSection = document.getElementById('messageSection');
    
    heartButton.addEventListener('click', function() {
        // Add revealed class to show message section
        messageSection.classList.add('revealed');
        
        // Smooth scroll to message section
        setTimeout(() => {
            messageSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);
        
        // Optional: Hide button after click
        heartButton.style.transform = 'scale(0)';
        setTimeout(() => {
            heartButton.style.display = 'none';
        }, 500);
    });
    
    /* ===================================
       COUNTDOWN TIMER
       =================================== */
    const countdownElement = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds')
    };
    
    // Set target date: February 14, 2026 at 6:00 PM
    const targetDate = new Date('2026-02-14T18:00:00').getTime();
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        if (distance < 0) {
            // Event has passed
            countdownElement.days.textContent = '00';
            countdownElement.hours.textContent = '00';
            countdownElement.minutes.textContent = '00';
            countdownElement.seconds.textContent = '00';
            return;
        }
        
        // Calculate time units
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update display with leading zeros
        countdownElement.days.textContent = String(days).padStart(2, '0');
        countdownElement.hours.textContent = String(hours).padStart(2, '0');
        countdownElement.minutes.textContent = String(minutes).padStart(2, '0');
        countdownElement.seconds.textContent = String(seconds).padStart(2, '0');
    }
    
    // Update countdown immediately and then every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    /* ===================================
       RSVP FORM HANDLING
       =================================== */
    const rsvpForm = document.getElementById('rsvpForm');
    const responseButtons = document.querySelectorAll('.response-btn');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');
    let selectedResponse = null;
    
    // Handle response button selection
    responseButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove selected class from all buttons
            responseButtons.forEach(btn => btn.classList.remove('selected'));
            
            // Add selected class to clicked button
            this.classList.add('selected');
            
            // Store selected response
            selectedResponse = this.dataset.response;
        });
    });
    
    // Handle form submission
    rsvpForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const guestName = document.getElementById('guestName').value.trim();
        
        // Validation
        if (!guestName) {
            alert('Please enter your name 💕');
            return;
        }
        
        if (!selectedResponse) {
            alert('Please select your response 💖');
            return;
        }
        
        // Trigger confetti celebration
        triggerConfetti();
        
        // Hide form and show success message
        rsvpForm.style.display = 'none';
        successMessage.classList.add('show');
        
        // Smooth scroll to success message
        setTimeout(() => {
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);
        
        // Log the response (in production, this would send to a server)
        console.log('RSVP Received:', {
            name: guestName,
            response: selectedResponse,
            timestamp: new Date().toISOString()
        });
        
        // Optional: Store in localStorage
        localStorage.setItem('valentineRSVP', JSON.stringify({
            name: guestName,
            response: selectedResponse,
            timestamp: new Date().toISOString()
        }));
    });
    
    /* ===================================
       CONFETTI ANIMATION
       =================================== */
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Resize canvas on window resize
    window.addEventListener('resize', function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
    
    // Confetti particle class
    class Confetti {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = -10;
            this.size = Math.random() * 8 + 5;
            this.speedY = Math.random() * 3 + 2;
            this.speedX = Math.random() * 3 - 1.5;
            this.color = this.getRandomColor();
            this.shape = Math.random() > 0.5 ? 'circle' : 'square';
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 5 - 2.5;
        }
        
        getRandomColor() {
            const colors = [
                '#FF1744', // Rose red
                '#FF4081', // Warm pink
                '#FFAB91', // Soft peach
                '#FFD700', // Gold
                '#FF69B4', // Hot pink
                '#FFC0CB'  // Light pink
            ];
            return colors[Math.floor(Math.random() * colors.length)];
        }
        
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;
            
            // Gravity effect
            this.speedY += 0.05;
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            
            if (this.shape === 'circle') {
                ctx.beginPath();
                ctx.arc(0, 0, this.size, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            }
            
            ctx.restore();
        }
    }
    
    let confettiParticles = [];
    let confettiActive = false;
    
    function triggerConfetti() {
        confettiActive = true;
        
        // Create initial burst of confetti
        for (let i = 0; i < 150; i++) {
            confettiParticles.push(new Confetti());
        }
        
        // Stop after 5 seconds
        setTimeout(() => {
            confettiActive = false;
        }, 5000);
    }
    
    function animateConfetti() {
        if (confettiActive || confettiParticles.length > 0) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Update and draw confetti
            confettiParticles.forEach((particle, index) => {
                particle.update();
                particle.draw();
                
                // Remove particles that have fallen off screen
                if (particle.y > canvas.height + 10) {
                    confettiParticles.splice(index, 1);
                }
            });
        }
        
        requestAnimationFrame(animateConfetti);
    }
    
    // Start confetti animation loop
    animateConfetti();
    
    /* ===================================
       SMOOTH SCROLL FOR ALL LINKS
       =================================== */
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
    
    /* ===================================
       SCROLL ANIMATIONS
       =================================== */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            }
        });
    }, observerOptions);
    
    // Observe sections for scroll animations
    document.querySelectorAll('.detail-card').forEach(card => {
        observer.observe(card);
    });
    
    /* ===================================
       HIDE SCROLL INDICATOR ON SCROLL
       =================================== */
    const scrollIndicator = document.querySelector('.scroll-indicator');
    let hasScrolled = false;
    
    window.addEventListener('scroll', function() {
        if (!hasScrolled && window.scrollY > 100) {
            hasScrolled = true;
            if (scrollIndicator) {
                scrollIndicator.style.opacity = '0';
                scrollIndicator.style.transition = 'opacity 0.5s ease';
            }
        }
    });
    
    /* ===================================
       ADDITIONAL MICRO-INTERACTIONS
       =================================== */
    
    // Add glow effect to form input on focus
    const formInput = document.querySelector('.form-input');
    if (formInput) {
        formInput.addEventListener('focus', function() {
            this.style.boxShadow = '0 0 20px rgba(255, 23, 68, 0.3)';
        });
        
        formInput.addEventListener('blur', function() {
            this.style.boxShadow = 'none';
        });
    }
    
    // Add ripple effect to buttons
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.className = 'ripple-effect';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    /* ===================================
       CHECK FOR PREVIOUS RSVP
       =================================== */
    const previousRSVP = localStorage.getItem('valentineRSVP');
    if (previousRSVP) {
        try {
            const rsvpData = JSON.parse(previousRSVP);
            console.log('Previous RSVP found:', rsvpData);
            // Optionally, you could pre-fill the form or show a message
        } catch (e) {
            console.error('Error parsing stored RSVP:', e);
        }
    }
    
    /* ===================================
       CONSOLE MESSAGE
       =================================== */
    console.log('%c💕 Will You Be My Valentine? 💕', 
        'font-size: 24px; font-weight: bold; color: #FF1744; text-shadow: 2px 2px 4px rgba(255, 23, 68, 0.3);');
    console.log('%cMade with love by Adam for Jazca', 
        'font-size: 14px; color: #FF4081; font-style: italic;');
});

/* ===================================
   CSS FOR RIPPLE EFFECT
   =================================== */
const style = document.createElement('style');
style.textContent = `
    .ripple-effect {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
