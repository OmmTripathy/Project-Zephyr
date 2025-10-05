document.addEventListener('DOMContentLoaded', function() {

    // --- Navigation Functionality ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // --- Smooth Scrolling for Navigation Links ---
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // --- Contact Form Functionality ---
    const projectForm = document.getElementById('projectForm');
    if (projectForm) {
        projectForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const nameInput = document.getElementById('contactName');
            const emailInput = document.getElementById('contactEmail');
            const messageInput = document.getElementById('contactMessage');

            if (!nameInput || !emailInput || !messageInput) return;

            const formData = {
                name: nameInput.value,
                email: emailInput.value,
                message: messageInput.value,
                timestamp: new Date().toISOString()
            };

            console.log('Contact form submitted:', formData);
            alert('Thanks! Your message has been sent.');
            projectForm.reset();
        });
    }

    // --- GitHub Link Functionality ---
    const githubLink = document.getElementById('githubLink');
    if (githubLink) {
        githubLink.addEventListener('click', function(e) {
            e.preventDefault();
            const githubUrl = prompt('Enter GitHub Repository URL:');
            if (githubUrl) {
                this.href = githubUrl;
                this.target = '_blank';
                window.open(githubUrl, '_blank');
            }
        });
    }

    // --- Theme Toggle Functionality ---
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.querySelector('.theme-icon');
    
    // Load saved theme or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }
    
    function updateThemeIcon(theme) {
        if (themeIcon) {
            themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }

    // --- Slideshow Functionality ---
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }
    
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
    
    // Auto-advance slideshow
    setInterval(nextSlide, 5000);

    // --- Team Name Interactive Animation ---
    const teamName = document.querySelector('.team-name');
    if (teamName) {
        teamName.addEventListener('click', function() {
            // Add a special click effect
            this.style.transform = 'scale(1.1) rotate(2deg)';
            setTimeout(() => {
                this.style.transform = 'scale(1.05)';
            }, 200);
        });
    }

    // --- Subscription Plan Buttons ---
    const planButtons = document.querySelectorAll('.plan-btn');
    planButtons.forEach(button => {
        button.addEventListener('click', function() {
            const planName = this.closest('.subscription-card').querySelector('h3').textContent;
            alert(`You selected the ${planName} plan! This would redirect to the payment page.`);
        });
    });

    // --- Feature 6: Cursor-Based Parallax Hero ---
    const hero = document.getElementById('hero');
    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const parallaxElements = hero.querySelectorAll('.parallax-bg-element');
            const { clientX, clientY } = e;
            const x = (clientX / window.innerWidth) - 0.5;
            const y = (clientY / window.innerHeight) - 0.5;

            parallaxElements.forEach(el => {
                const speed = el.getAttribute('data-speed');
                el.style.transform = `translateX(${x * speed * 20}px) translateY(${y * speed * 20}px)`;
            });
        });
    }

    // --- Feature 5: Interactive Tabs ---
    const tabContainer = document.querySelector('.tabs-container');
    if (tabContainer) {
        tabContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('tab-button')) {
                const targetTab = e.target.dataset.tab;

                tabContainer.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');

                tabContainer.querySelectorAll('.tab-content').forEach(content => {
                    if (content.dataset.tab === targetTab) {
                        content.classList.add('active');
                    } else {
                        content.classList.remove('active');
                    }
                });
            }
        });
    }

    // --- Intersection Observer for multiple features ---
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                // --- Feature 3: Animated Stats on Scroll ---
                if (entry.target.matches('.stats-section')) {
                    const numberCounters = entry.target.querySelectorAll('.stat-number');
                    numberCounters.forEach(counter => {
                        const target = +counter.dataset.target;
                        let count = 0;
                        const updateCount = () => {
                            const increment = target / 100; // Speed of animation
                            if (count < target) {
                                count = Math.ceil(count + increment);
                                counter.innerText = count;
                                setTimeout(updateCount, 20);
                            } else {
                                counter.innerText = target;
                            }
                        };
                        updateCount();
                    });

                    const bars = entry.target.querySelectorAll('.bar');
                    bars.forEach(bar => {
                        bar.style.setProperty('--final-width', bar.dataset.width + '%');
                    });
                     // We only want the stats animation to run once
                    observer.unobserve(entry.target);
                }
                
                 // --- Feature 7: Split-Screen Scroll Animation ---
                if (entry.target.matches('.text-block')) {
                    const image = entry.target.dataset.image;
                    const imageElement = document.querySelector('.sticky-visual img');
                    if (imageElement && image) {
                        imageElement.src = image;
                    }
                }
            } else {
                 if (entry.target.matches('.text-block')) {
                    entry.target.classList.remove('is-visible');
                 }
            }
        });
    }, { threshold: 0.2, rootMargin: '0px 0px -30% 0px' }); // Trigger earlier for better responsiveness

    // Observe stats section
    const statsSection = document.getElementById('stats');
    if(statsSection) observer.observe(statsSection);

    // Observe all text blocks in split-scroll
    const textBlocks = document.querySelectorAll('.text-block');
    textBlocks.forEach(block => observer.observe(block));

    // Initialize sticky image with the first text block's image
    if (textBlocks.length) {
        const firstImage = textBlocks[0].dataset.image;
        const imageElement = document.querySelector('.sticky-visual img');
        if (imageElement && firstImage) {
            imageElement.src = firstImage;
        }
    }

});