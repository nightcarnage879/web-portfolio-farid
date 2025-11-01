// Hamburger Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navLinks.contains(event.target);
            const isClickOnHamburger = hamburger.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnHamburger && navLinks.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    }
});

// Loading Screen Animation
document.addEventListener('DOMContentLoaded', function() {
    const loadingScreen = document.getElementById('loading-screen');
    const mainIcon = document.querySelector('.main-icon');
    const loadingText = document.getElementById('loading-text');
    const textTyping = document.querySelector('.text-typing');
    const progressContainer = document.querySelector('.progress-container');
    const progressBar = document.querySelector('.progress-bar');
    const subIcons = document.querySelector('.sub-icons');
    const designerText = document.getElementById('designer-text');
    
    // Prevent body scroll during loading
    document.body.style.overflow = 'hidden';
    
    const textToType = "MY PROFILE";
    let typingIndex = 0;
    
    // Typing animation function
    function typeText() {
        if (typingIndex < textToType.length) {
            textTyping.textContent += textToType[typingIndex];
            typingIndex++;
            setTimeout(typeText, 100);
        }
    }
    
    // Animation sequence
    setTimeout(() => {
        mainIcon.classList.remove('hidden');
        mainIcon.classList.add('show');
    }, 300);
    
    setTimeout(() => {
        loadingText.classList.remove('hidden');
        loadingText.classList.add('show');
        // Start typing animation
        typeText();
    }, 1000);
    
    setTimeout(() => {
        progressContainer.classList.remove('hidden');
        progressContainer.classList.add('show');
        // Start progress bar animation
        progressBar.style.animation = 'progressFill 3.5s ease-out forwards, shimmer 2s infinite';
    }, 2500);
    
    setTimeout(() => {
        subIcons.classList.remove('hidden');
        subIcons.classList.add('show');
        // Animate icons sequentially
        const iconItems = subIcons.querySelectorAll('.icon-item');
        iconItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0) scale(1)';
            }, index * 150);
        });
    }, 4000);
    
    setTimeout(() => {
        designerText.classList.remove('hidden');
        designerText.classList.add('show');
    }, 5500);
    
    // Hide loading screen and restore scroll
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        document.body.style.overflow = '';
        // Remove loading screen from DOM after animation
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 800);
    }, 6500);
});

const professions = ['Web Developer', 'Designer', 'Programmer'];
let professionIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 100;
const deletingSpeed = 50;
const pauseTime = 2000;

function type() {
    const currentProfession = professions[professionIndex];
    const typingElement = document.getElementById('typing-text');

    if (isDeleting) {
        typingElement.textContent = currentProfession.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentProfession.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeedVar = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentProfession.length) {
        typeSpeedVar = pauseTime;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        professionIndex = (professionIndex + 1) % professions.length;
        typeSpeedVar = 500;
    }

    setTimeout(type, typeSpeedVar);
}


// Start typing animation after loading screen
window.addEventListener('load', function() {
    setTimeout(type, 500);
});


const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Reset dan restart animasi
            entry.target.classList.remove('animate');
            void entry.target.offsetWidth;
            setTimeout(() => {
                entry.target.classList.add('animate');
            }, 10);
        } else {
            // Hapus animasi saat keluar dari viewport
            entry.target.classList.remove('animate');
        }
    });
}, observerOptions);

document.querySelectorAll('.section:not(.hero)').forEach(section => {
    observer.observe(section);
    // Jangan unobserve - biarkan terus di-observe untuk animasi berulang
});

// Scroll Animation Observer - Animasi Berulang
const scrollAnimationOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Hapus class animated dulu untuk reset animasi
            entry.target.classList.remove('animated');
            
            // Trigger reflow untuk restart animasi
            void entry.target.offsetWidth;
            
            // Tambahkan class animated kembali
            setTimeout(() => {
                entry.target.classList.add('animated');
            }, 10);
            
            // Animate nested elements
            const nestedElements = entry.target.querySelectorAll('.scroll-fade-in, .scroll-fade-in-up');
            nestedElements.forEach((nestedEl) => {
                nestedEl.classList.remove('animated');
                void nestedEl.offsetWidth;
                setTimeout(() => {
                    nestedEl.classList.add('animated');
                }, 50);
            });
        } else {
            // Hapus animasi saat keluar dari viewport untuk animasi berulang
            entry.target.classList.remove('animated');
            
            // Reset nested elements juga
            const nestedElements = entry.target.querySelectorAll('.scroll-fade-in, .scroll-fade-in-up');
            nestedElements.forEach((nestedEl) => {
                nestedEl.classList.remove('animated');
            });
        }
    });
}, scrollAnimationOptions);

// Observe semua elemen dengan class scroll animation - TANPA UNOBSERVE agar bisa berulang
window.addEventListener('load', function() {
    const scrollElements = document.querySelectorAll('.scroll-animate-left, .scroll-animate-right, .scroll-fade-in, .scroll-fade-in-up');
    
    scrollElements.forEach(element => {
        element.setAttribute('data-observed', 'true');
        scrollObserver.observe(element);
    });
    
    // Trigger animasi untuk hero section immediately (karena sudah visible)
    setTimeout(() => {
        const heroLeft = document.querySelector('.hero-left');
        const heroRight = document.querySelector('.hero-right');
        const heroElements = document.querySelectorAll('.hero .scroll-fade-in');
        
        if (heroLeft) {
            heroLeft.classList.add('animated');
            // Animate nested image
            const heroImg = heroLeft.querySelector('.profile-img.scroll-fade-in');
            if (heroImg) {
                setTimeout(() => heroImg.classList.add('animated'), 200);
            }
        }
        if (heroRight) {
            heroRight.classList.add('animated');
        }
        heroElements.forEach((el, index) => {
            setTimeout(() => el.classList.add('animated'), index * 100);
        });
    }, 500);
    
    // Jangan unobserve - biarkan terus di-observe untuk animasi berulang
});

const portfolioGrid = document.querySelector('.portfolio-grid');
if (portfolioGrid) {
    const portfolioObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.portfolio-item').forEach((item, index) => {
                    item.style.setProperty('--delay', index);
                    // Reset dan restart animasi
                    item.classList.remove('animate');
                    void item.offsetWidth;
                    setTimeout(() => {
                        item.classList.add('animate');
                    }, 10);
                });
            } else {
                // Hapus animasi saat keluar dari viewport
                entry.target.querySelectorAll('.portfolio-item').forEach((item) => {
                    item.classList.remove('animate');
                });
            }
        });
    }, observerOptions);
    portfolioObserver.observe(portfolioGrid);
}

const blogGrid = document.querySelector('.blog-grid');
if (blogGrid) {
    const blogObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.blog-post').forEach((post, index) => {
                    post.style.setProperty('--delay', index);
                    // Reset dan restart animasi
                    post.classList.remove('animate');
                    void post.offsetWidth;
                    setTimeout(() => {
                        post.classList.add('animate');
                    }, 10);
                });
            } else {
                // Hapus animasi saat keluar dari viewport
                entry.target.querySelectorAll('.blog-post').forEach((post) => {
                    post.classList.remove('animate');
                });
            }
        });
    }, observerOptions);
    blogObserver.observe(blogGrid);
}

const skillTags = document.querySelectorAll('.skill-tag');
skillTags.forEach((tag, index) => {
    tag.style.setProperty('--delay', index);
});

// EmailJS Configuration
(function() {
    // Initialize EmailJS dengan Public Key Anda
    // Ganti 'YOUR_PUBLIC_KEY' dengan Public Key dari EmailJS dashboard
    emailjs.init("YOUR_PUBLIC_KEY");
})();

// Contact Form Handler
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const submitText = document.getElementById('submit-text');
const submitLoading = document.getElementById('submit-loading');
const formMessage = document.getElementById('form-message');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = {
            from_name: document.getElementById('from_name').value,
            from_email: document.getElementById('from_email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value,
            to_email: 'faridattar005@gmail.com' // Email penerima (email Anda)
        };
        
        // Show loading state
        submitText.style.display = 'none';
        submitLoading.style.display = 'inline-block';
        submitBtn.disabled = true;
        formMessage.style.display = 'none';
        
        // Send email using EmailJS
        // Ganti 'YOUR_SERVICE_ID' dengan Service ID dari EmailJS
        // Ganti 'YOUR_TEMPLATE_ID' dengan Template ID dari EmailJS
        emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
            .then(function(response) {
                // Success
                formMessage.style.display = 'block';
                formMessage.style.color = '#4CAF50';
                formMessage.innerHTML = '<i class="fas fa-check-circle"></i> Pesan berhasil dikirim! Terima kasih.';
                
                // Reset form
                contactForm.reset();
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
                
                // Reset button state
                submitText.style.display = 'inline-block';
                submitLoading.style.display = 'none';
                submitBtn.disabled = false;
            })
            .catch(function(error) {
                // Error
                console.error('Error:', error);
                formMessage.style.display = 'block';
                formMessage.style.color = '#f44336';
                formMessage.innerHTML = '<i class="fas fa-exclamation-circle"></i> Gagal mengirim pesan. Silakan coba lagi atau hubungi langsung via email.';
                
                // Reset button state
                submitText.style.display = 'inline-block';
                submitLoading.style.display = 'none';
                submitBtn.disabled = false;
            });
    });
}
