document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });
    }
    
    // Close mobile menu when clicking a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    });
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80; // Height of navbar
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Services data
    const services = [
        {
            icon: 'scissors',
            title: 'Haircut',
            price: '$35',
            description: 'Classic haircut with clipper and scissor work, including a hot towel treatment.'
        },
        {
            icon: 'cut',
            title: 'Beard Trim',
            price: '$20',
            description: 'Precise beard shaping and trimming to maintain your desired look.'
        },
        {
            icon: 'spa',
            title: 'Hot Towel Shave',
            price: '$30',
            description: 'Traditional hot towel shave with premium shaving cream and aftershave.'
        },
        {
            icon: 'user-tie',
            title: 'Royal Treatment',
            price: '$70',
            description: 'Full service including haircut, hot towel shave, and facial massage.'
        },
        {
            icon: 'child',
            title: 'Kids Cut',
            price: '$25',
            description: 'Specialized haircut for our younger clients in a comfortable environment.'
        },
        {
            icon: 'paint-brush',
            title: 'Hair Coloring',
            price: 'From $60',
            description: 'Professional hair coloring services to enhance your natural look.'
        }
    ];
    
    // Gallery images (placeholder - replace with actual images)
    const galleryImages = [
        'gallery1.jpg',
        'gallery2.jpg',
        'gallery3.jpg',
        'gallery4.jpg',
        'gallery5.jpg',
        'gallery6.jpg'
    ];
    
    // Barbers data
    const barbers = [
        {
            name: 'James Wilson',
            title: 'Master Barber',
            image: 'barber1.jpg',
            bio: 'With over 15 years of experience, James specializes in classic and modern haircuts.',
            social: {
                instagram: '#',
                twitter: '#',
                facebook: '#',
            }
        },
        {
            name: 'Michael Chen',
            title: 'Beard Specialist',
            image: 'barber2.jpg',
            bio: 'Michael is our beard grooming expert with a keen eye for detail and precision.',
            social: {
                instagram: '#',
                twitter: '#',
                facebook: '#',
            }
        },
        {
            name: 'David Rodriguez',
            title: 'Master Stylist',
            image: 'barber3.jpg',
            bio: 'David brings creativity and passion to every cut, specializing in modern styles.',
            social: {
                instagram: '#',
                twitter: '#',
                facebook: '#',
            }
        }
    ];
    
    // Testimonials data
    const testimonials = [
        {
            text: "The best barber shop in town! The attention to detail is incredible and the atmosphere is always welcoming.",
            author: "Robert Johnson",
            role: "Regular Client"
        },
        {
            text: "I've been coming here for years and wouldn't trust anyone else with my hair. Professional service every time.",
            author: "Marcus Lee",
            role: "Long-time Customer"
        },
        {
            text: "Outstanding service and skilled barbers. My beard has never looked better since I started coming here.",
            author: "Thomas Wright",
            role: "Satisfied Client"
        }
    ];
    
    // Populate Services
    const servicesGrid = document.querySelector('.services-grid');
    if (servicesGrid) {
        services.forEach(service => {
            const serviceElement = document.createElement('div');
            serviceElement.className = 'service-card';
            serviceElement.innerHTML = `
                <div class="service-icon">
                    <i class="fas fa-${service.icon}"></i>
                </div>
                <h3>${service.title}</h3>
                <span class="service-price">${service.price}</span>
                <p>${service.description}</p>
            `;
            servicesGrid.appendChild(serviceElement);
        });
    }
    
    // Populate Gallery
    const galleryGrid = document.querySelector('.gallery-grid');
    if (galleryGrid) {
        galleryImages.forEach((image, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.setAttribute('data-index', index);
            galleryItem.innerHTML = `
                <img src="assets/images/gallery/${image}" alt="Barber shop service ${index + 1}" loading="lazy">
            `;
            galleryGrid.appendChild(galleryItem);
        });
    }
    
    // Populate Barbers
    const barbersGrid = document.querySelector('.barbers-grid');
    if (barbersGrid) {
        barbers.forEach(barber => {
            const barberCard = document.createElement('div');
            barberCard.className = 'barber-card';
            barberCard.innerHTML = `
                <img src="assets/images/barbers/${barber.image}" alt="${barber.name}" class="barber-image">
                <div class="barber-info">
                    <h3>${barber.name}</h3>
                    <span class="barber-title">${barber.title}</span>
                    <p>${barber.bio}</p>
                    <div class="barber-social">
                        <a href="${barber.social.instagram}" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                        <a href="${barber.social.twitter}" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                        <a href="${barber.social.facebook}" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                    </div>
                </div>
            `;
            barbersGrid.appendChild(barberCard);
        });
    }
    
    // Initialize Testimonials Slider
    const testimonialsSlider = document.querySelector('.testimonials-slider');
    if (testimonialsSlider) {
        let currentTestimonial = 0;
        
        // Create navigation arrows
        const prevArrow = document.createElement('button');
        prevArrow.className = 'testimonial-arrow prev';
        prevArrow.innerHTML = '<i class="fas fa-chevron-left"></i>';
        prevArrow.setAttribute('aria-label', 'Previous testimonial');
        
        const nextArrow = document.createElement('button');
        nextArrow.className = 'testimonial-arrow next';
        nextArrow.innerHTML = '<i class="fas fa-chevron-right"></i>';
        nextArrow.setAttribute('aria-label', 'Next testimonial');
        
        // Create dots container
        const dotsContainer = document.createElement('div');
        dotsContainer.className = 'testimonial-dots';
        
        // Create testimonial slides
        const slides = [];
        testimonials.forEach((testimonial, index) => {
            const slide = document.createElement('div');
            slide.className = 'testimonial';
            slide.innerHTML = `
                <p class="testimonial-text">"${testimonial.text}"</p>
                <div class="testimonial-author">${testimonial.author}</div>
                <div class="testimonial-role">${testimonial.role}</div>
            `;
            
            if (index !== 0) {
                slide.style.display = 'none';
            }
            
            slides.push(slide);
            testimonialsSlider.appendChild(slide);
            
            // Create dot for this slide
            const dot = document.createElement('button');
            dot.className = 'testimonial-dot';
            dot.setAttribute('aria-label', `View testimonial ${index + 1} of ${testimonials.length}`);
            dot.setAttribute('data-index', index);
            
            if (index === 0) {
                dot.classList.add('active');
            }
            
            dot.addEventListener('click', () => {
                showTestimonial(index);
            });
            
            dotsContainer.appendChild(dot);
        });
        
        // Add navigation elements to the slider
        testimonialsSlider.appendChild(prevArrow);
        testimonialsSlider.appendChild(nextArrow);
        testimonialsSlider.appendChild(dotsContainer);
        
        // Function to show a specific testimonial
        function showTestimonial(index) {
            // Hide all slides and remove active class from dots
            slides.forEach((slide, i) => {
                slide.style.display = 'none';
                const dots = document.querySelectorAll('.testimonial-dot');
                dots[i].classList.remove('active');
            });
            
            // Show the selected slide and update dot
            slides[index].style.display = 'block';
            document.querySelector(`.testimonial-dot[data-index="${index}"]`).classList.add('active');
            currentTestimonial = index;
        }
        
        // Event listeners for navigation
        prevArrow.addEventListener('click', () => {
            let newIndex = currentTestimonial - 1;
            if (newIndex < 0) newIndex = slides.length - 1;
            showTestimonial(newIndex);
        });
        
        nextArrow.addEventListener('click', () => {
            let newIndex = currentTestimonial + 1;
            if (newIndex >= slides.length) newIndex = 0;
            showTestimonial(newIndex);
        });
        
        // Auto-rotate testimonials
        let testimonialInterval = setInterval(() => {
            let newIndex = currentTestimonial + 1;
            if (newIndex >= slides.length) newIndex = 0;
            showTestimonial(newIndex);
        }, 8000);
        
        // Pause auto-rotation on hover
        testimonialsSlider.addEventListener('mouseenter', () => {
            clearInterval(testimonialInterval);
        });
        
        testimonialsSlider.addEventListener('mouseleave', () => {
            testimonialInterval = setInterval(() => {
                let newIndex = currentTestimonial + 1;
                if (newIndex >= slides.length) newIndex = 0;
                showTestimonial(newIndex);
            }, 8000);
        });
    }
    
    // Form submission handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formValues = Object.fromEntries(formData.entries());
            
            // Simple validation
            let isValid = true;
            const requiredFields = ['name', 'email', 'message'];
            
            requiredFields.forEach(field => {
                const input = this.querySelector(`[name="${field}"]`);
                if (!formValues[field].trim()) {
                    input.classList.add('error');
                    isValid = false;
                } else {
                    input.classList.remove('error');
                }
            });
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (formValues.email && !emailRegex.test(formValues.email)) {
                this.querySelector('[name="email"]').classList.add('error');
                isValid = false;
            }
            
            if (isValid) {
                // Show loading state
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                
                // Simulate form submission (replace with actual form submission)
                setTimeout(() => {
                    // Reset form
                    this.reset();
                    
                    // Show success message
                    const successMessage = document.createElement('div');
                    successMessage.className = 'form-success';
                    successMessage.textContent = 'Thank you for your message! We\'ll get back to you soon.';
                    this.appendChild(successMessage);
                    
                    // Remove success message after 5 seconds
                    setTimeout(() => {
                        successMessage.remove();
                    }, 5000);
                    
                    // Reset button
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                }, 1500);
            }
        });
    }
    
    // Add animation on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.service-card, .gallery-item, .barber-card');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initial check for elements in viewport
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Set initial animation states
    document.querySelectorAll('.service-card, .gallery-item, .barber-card').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
});
