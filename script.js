// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger icon
    const spans = navToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(8px, 8px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll animations with Intersection Observer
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

// Observe all elements with fade-in-up class
document.querySelectorAll('.fade-in-up, .fade-in-right').forEach(el => {
    observer.observe(el);
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgb(0 0 0 / 0.05)';
    }
    
    lastScroll = currentScroll;
});

// Active section highlighting in navigation
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-menu a').forEach(link => {
                link.style.color = '';
            });
            if (navLink) {
                navLink.style.color = 'var(--primary-color)';
            }
        }
    });
});

// Parallax effect for hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Tool card hover effect enhancement
document.querySelectorAll('.tool-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Sample card hover effect
document.querySelectorAll('.sample-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Service card hover effect
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Add scroll reveal animation for elements not initially visible
const revealElements = document.querySelectorAll('.service-card, .tool-card, .sample-card');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});

// WhatsApp button click tracking (optional - can be used for analytics)
document.querySelectorAll('a[href*="wa.me"]').forEach(btn => {
    btn.addEventListener('click', () => {
        // You can add analytics tracking here if needed
        console.log('WhatsApp contact clicked');
    });
});

// Video player controls for HTML5 videos
document.querySelectorAll('.video-wrapper').forEach(wrapper => {
    const video = wrapper.querySelector('.portfolio-video');
    const playButton = wrapper.querySelector('.video-play-button');
    const playPauseBtn = wrapper.querySelector('.play-pause-btn');
    const playIcon = playPauseBtn?.querySelector('.play-icon');
    const pauseIcon = playPauseBtn?.querySelector('.pause-icon');
    
    if (!video) return;
    
    // Handle play button click
    if (playButton) {
        playButton.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            playVideo();
        });
    }
    
    // Handle play/pause control button
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            togglePlayPause();
        });
    }
    
    // Function to play video
    function playVideo() {
        video.play().then(() => {
            wrapper.classList.add('playing');
            if (playPauseBtn) playPauseBtn.classList.add('playing');
        }).catch(err => {
            console.error('Error playing video:', err);
        });
    }
    
    // Function to pause video
    function pauseVideo() {
        video.pause();
        wrapper.classList.remove('playing');
        if (playPauseBtn) playPauseBtn.classList.remove('playing');
    }
    
    // Function to toggle play/pause
    function togglePlayPause() {
        if (video.paused) {
            playVideo();
        } else {
            pauseVideo();
        }
    }
    
    // Listen for video play/pause events to update UI
    video.addEventListener('play', () => {
        wrapper.classList.add('playing');
        if (playPauseBtn) playPauseBtn.classList.add('playing');
    });
    
    video.addEventListener('pause', () => {
        wrapper.classList.remove('playing');
        if (playPauseBtn) playPauseBtn.classList.remove('playing');
    });
    
    video.addEventListener('ended', () => {
        wrapper.classList.remove('playing');
        if (playPauseBtn) playPauseBtn.classList.remove('playing');
    });
    
    // Click on video to play/pause
    video.addEventListener('click', (e) => {
        // Don't trigger if clicking on controls
        if (e.target.closest('.video-controls')) {
            return;
        }
        togglePlayPause();
    });
    
    // Click on wrapper (but not on video or controls) to play/pause
    wrapper.addEventListener('click', (e) => {
        // If clicking on play button or controls, let them handle it
        if (e.target.closest('.video-controls') || e.target.closest('.video-play-button')) {
            return;
        }
        
        // If clicking directly on the video, it's already handled
        if (e.target === video) {
            return;
        }
        
        // Otherwise, trigger play/pause
        togglePlayPause();
    });
});
