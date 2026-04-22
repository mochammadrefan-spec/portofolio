document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Scrolled State
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-item');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.innerHTML = navLinks.classList.contains('active')
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
    });

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });

    // 3. Typing Effect
    const typingText = document.querySelector('.typing-text');
    const words = ["Web Developer", "UI/UX Designer", "Creative Thinker", "Problem Solver"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        if (!typingText) return;

        const currentWord = words[wordIndex];

        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 2000; // Wait before deleting
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Wait before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    type(); // Start typing effect

    // 4. Custom Cursor
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        // Small delay for follower
        setTimeout(() => {
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        }, 50);
    });

    // Cursor interactive effects
    const interactiveElements = document.querySelectorAll('a, button, .glass-hover');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(0.5)';
            cursorFollower.style.width = '60px';
            cursorFollower.style.height = '60px';
            cursorFollower.style.backgroundColor = 'rgba(0, 243, 255, 0.1)';
        });

        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorFollower.style.width = '40px';
            cursorFollower.style.height = '40px';
            cursorFollower.style.backgroundColor = 'transparent';
        });
    });

    // 5. Active Nav Link Updates on Scroll
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // 6. Particles.js Configuration (if particles.js is loaded)
    if (typeof particlesJS !== 'undefined') {
        particlesJS("particles-js", {
            "particles": {
                "number": {
                    "value": 50,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": ["#0ee6b7", "#6433e0", "#ff2a75"]
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    },
                    "polygon": {
                        "nb_sides": 5
                    }
                },
                "opacity": {
                    "value": 0.5,
                    "random": false,
                    "anim": {
                        "enable": false,
                        "speed": 1,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": {
                        "enable": false,
                        "speed": 40,
                        "size_min": 0.1,
                        "sync": false
                    }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#ffffff",
                    "opacity": 0.1,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": false,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": false,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "window",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "grab"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 140,
                        "line_linked": {
                            "opacity": 0.5
                        }
                    },
                    "bubble": {
                        "distance": 400,
                        "size": 40,
                        "duration": 2,
                        "opacity": 8,
                        "speed": 3
                    },
                    "repulse": {
                        "distance": 200,
                        "duration": 0.4
                    },
                    "push": {
                        "particles_nb": 4
                    },
                    "remove": {
                        "particles_nb": 2
                    }
                }
            },
            "retina_detect": true
        });
    }
    // 7. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.hero-content > *, .hero-image-container, .section-heading, .tentang-image, .tentang-text, .skill-category, .project-card, .contact-info, .contact-form-wrapper');

    revealElements.forEach(el => el.classList.add('reveal'));

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });

    // 8. Dynamic Progress Bar Animation
    const progressBars = document.querySelectorAll('.progress');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.dataset.width;
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 100);
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => {
        bar.dataset.width = bar.style.width;
        bar.style.width = '0%';
        bar.style.transition = 'width 1.5s cubic-bezier(0.1, 0.5, 0.1, 1)';
        skillObserver.observe(bar);
    });

    // 9. Preloader Terminal Boot Sequence
    const preloader = document.getElementById('preloader');
    const terminalText = document.getElementById('terminal-text');
    const bootProgressBar = document.getElementById('boot-progress-bar');
    const bootStatus = document.getElementById('boot-status');

    if (preloader && terminalText) {
        const bootSequence = [
            "SYSTEM INITIALIZATION...",
            "BYPASSING FIREWALL...",
            "ACCESS GRANTED.",
            "WELCOME TO REFAN'S NEURAL NETWORK."
        ];
        let lineIndex = 0;
        let charIdx = 0;
        
        let totalChars = bootSequence.join("").length;
        let typedChars = 0;

        function typeBoot() {
            if (lineIndex < bootSequence.length) {
                if (charIdx < bootSequence[lineIndex].length) {
                    terminalText.innerHTML += bootSequence[lineIndex].charAt(charIdx);
                    charIdx++;
                    typedChars++;
                    
                    let progress = Math.floor((typedChars / totalChars) * 100);
                    if(bootProgressBar) bootProgressBar.style.width = progress + '%';
                    if(bootStatus) bootStatus.innerText = progress + '%';

                    setTimeout(typeBoot, 20); // typing speed
                } else {
                    terminalText.innerHTML += "<br/>";
                    lineIndex++;
                    charIdx = 0;
                    setTimeout(typeBoot, 300); // delay between lines
                }
            } else {
                if(bootStatus) bootStatus.innerText = "SYSTEM READY_";
                setTimeout(() => {
                    preloader.classList.add('loaded');
                }, 800);
            }
        }
        // start sequence
        setTimeout(typeBoot, 500);
    }

    // 10. Hacker Text Decode Effect on Scroll
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
    const hackerTexts = document.querySelectorAll('.hacker-text');
    
    const hackerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('decoded')) {
                entry.target.classList.add('decoded');
                let iterations = 0;
                const originalText = entry.target.dataset.text;
                
                const interval = setInterval(() => {
                    entry.target.innerText = originalText.split("")
                        .map((letter, index) => {
                            if(index < iterations) return originalText[index];
                            if(letter === ' ') return ' ';
                            return letters[Math.floor(Math.random() * letters.length)];
                        })
                        .join("");
                    
                    if(iterations >= originalText.length){
                        clearInterval(interval);
                    }
                    iterations += 1/3;
                }, 30);
            }
        });
    }, { threshold: 0.5 });

    hackerTexts.forEach(text => hackerObserver.observe(text));

    // 11. Magnetic Cyber Buttons
    const magnets = document.querySelectorAll('.magnetic');
    magnets.forEach(magnet => {
        magnet.addEventListener('mousemove', function(e) {
            const position = magnet.getBoundingClientRect();
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;
            
            // Move element towards mouse
            magnet.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
        });

        magnet.addEventListener('mouseleave', function() {
            magnet.style.transform = 'translate(0px, 0px)';
        });
    });

    // 12. Top Scroll Progress Line
    const scrollLine = document.getElementById('scroll-line');
    if (scrollLine) {
        window.addEventListener('scroll', () => {
            const scrollTop = document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrollPercentage = (scrollTop / scrollHeight) * 100;
            scrollLine.style.width = scrollPercentage + '%';
        });
    }

    // 13. God-Tier Neon Canvas Trail
    const canvas = document.getElementById('neon-trail');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        
        let mouse = { x: width/2, y: height/2 };
        let points = [];

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
            points.push({ x: mouse.x, y: mouse.y, life: 1.0 });
        });

        function renderTrail() {
            ctx.clearRect(0, 0, width, height);
            
            for(let i = 0; i < points.length; i++) {
                let p = points[i];
                p.life -= 0.02; // Fade out speed
                
                if (p.life <= 0) {
                    points.splice(i, 1);
                    i--;
                    continue;
                }
                
                if (i > 0) {
                    let prevP = points[i - 1];
                    ctx.beginPath();
                    ctx.moveTo(prevP.x, prevP.y);
                    ctx.lineTo(p.x, p.y);
                    
                    // Cyan to Purple neon styling
                    ctx.strokeStyle = `rgba(0, 243, 255, ${p.life})`;
                    if (i % 2 === 0) {
                        ctx.strokeStyle = `rgba(176, 38, 255, ${p.life})`;
                    }
                    
                    ctx.lineWidth = 3 * p.life;
                    ctx.lineCap = 'round';
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = ctx.strokeStyle;
                    ctx.stroke();
                }
            }
            requestAnimationFrame(renderTrail);
        }
        renderTrail();
    }
});