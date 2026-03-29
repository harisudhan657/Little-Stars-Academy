document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Page Loader --- 
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500); // Wait for fade out
    }, 1500);

    // --- 2. Custom Cursor ---
    const cursor = document.getElementById('custom-cursor');
    const updateCursorPosition = (e) => {
        cursor.style.transform = `translate(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%))`;
    };

    document.addEventListener('mousemove', updateCursorPosition);
    
    // Add bouncy effect when hovering over interactive elements
    const interactiveElements = document.querySelectorAll('a, button, input, select, textarea');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursor.innerHTML = '🪄'; // Magical wand only, scaling up
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.innerHTML = '🪄';
        });
    });

    // --- Element Sparkle Blast Effect ---
    const sparkleElements = document.querySelectorAll('h1, h2, h3, h4, h5, h6, .logo, .nav-links a, .nav-btn');
    sparkleElements.forEach(el => {
        el.addEventListener('click', (e) => {
            const rect = el.getBoundingClientRect();
            // Create a blast of 8 sparkles around the click point
            for (let i = 0; i < 8; i++) {
                const sparkle = document.createElement('div');
                sparkle.textContent = '✨';
                sparkle.classList.add('heading-sparkle');
                
                // Set initial position at mouse click
                sparkle.style.left = `${e.clientX}px`;
                sparkle.style.top = `${e.clientY}px`;
                
                // Calculate random angle and distance for the blast
                const angle = (Math.PI * 2 / 8) * i + (Math.random() * 0.5);
                const distance = 40 + Math.random() * 40; // 40px to 80px distance
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance;
                
                // Pass custom properties to CSS animation
                sparkle.style.setProperty('--tx', `${tx}px`);
                sparkle.style.setProperty('--ty', `${ty}px`);
                
                // Randomize colors slightly by adding a hue filter or random emoji
                const sparkleEmojis = ['✨', '⭐', '🌟', '💫'];
                sparkle.textContent = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
                
                document.body.appendChild(sparkle);
                
                // Remove element after animation
                setTimeout(() => {
                    sparkle.remove();
                }, 800);
            }
        });
    });

    // --- 3. Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');

    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        // Animate hamburger to X
        hamburger.classList.toggle('active'); // Optional: Add CSS to transform spans
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    // --- 4. Scroll Reveal Animation via Intersection Observer ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // --- 5. Testimonial Carousel ---
    const cards = document.querySelectorAll('.testi-card');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;
    let autoSlideInterval;

    function showSlide(index) {
        // Remove active class from all
        cards.forEach(card => {
            card.classList.remove('active');
            card.style.transform = 'translateX(100px)'; // Reset to right
        });
        dots.forEach(dot => dot.classList.remove('active'));

        // Add active to current
        cards[index].classList.add('active');
        cards[index].style.transform = 'translateX(0)';
        dots[index].classList.add('active');
        currentIndex = index;
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % cards.length;
        showSlide(currentIndex);
    }

    // Initialize auto sliding
    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    startAutoSlide();

    // Setup dot clicks
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(autoSlideInterval);
            showSlide(index);
            startAutoSlide();
        });
    });

    // --- 6. Form Submission & Confetti ---
    const form = document.getElementById('enroll-form');
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    const colors = ['#FFD93D', '#FF6B6B', '#4ECDC4', '#C77DFF', '#6BCB77'];

    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 10 + 5;
            this.speedX = Math.random() * 6 - 3;
            this.speedY = Math.random() * -6 - 2;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.gravity = 0.1;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 10 - 5;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.speedY += this.gravity;
            this.rotation += this.rotationSpeed;
            this.size *= 0.98; // shrink
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }

    function createConfetti(x, y) {
        for (let i = 0; i < 100; i++) {
            particles.push(new Particle(x, y));
        }
    }

    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            if (particles[i].size < 0.5) {
                particles.splice(i, 1);
                i--;
            }
        }
        
        if (particles.length > 0) {
            requestAnimationFrame(animateConfetti);
        }
    }

    // Handle form submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get button position for confetti origin
        const btn = form.querySelector('.submit-btn');
        const rect = btn.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        // Trigger confetti
        createConfetti(x, y);
        animateConfetti();

        // Change button text temporarily
        const originalText = btn.innerHTML;
        btn.innerHTML = "Sent! Yay! 🎉";
        btn.style.backgroundColor = 'var(--green)';

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.backgroundColor = 'var(--coral)';
            form.reset();
        }, 3000);
    });

    // Resize canvas on window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
});
