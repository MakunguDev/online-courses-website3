// Highlight active page in navigation
document.addEventListener('DOMContentLoaded', function() {
    // Dynamic Navigation Highlighting
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (currentPath === linkPath || (currentPath === '/' && linkPath === '/index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Load courses dynamically
    if (document.getElementById('courses-container')) {
        loadCourses();
    }

    // Contact form handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        setupContactForm(contactForm);
    }

    // Testimonial submission form
    const testimonialForm = document.getElementById('testimonialForm');
    if (testimonialForm) {
        setupTestimonialForm(testimonialForm);
    }

    // Load testimonials dynamically for home page
    if (document.getElementById('testimonialCarousel')) {
        loadTestimonials();
    }

    // Animate statistics counting
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length > 0) {
        animateStatistics();
    }

    // Scroll animations
    setupScrollAnimations();
});

// Function to load courses
function loadCourses() {
    fetch('http://localhost:3000/api/courses')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(courses => {
            const container = document.getElementById('courses-container');
            container.innerHTML = '';
            
            courses.forEach(course => {
                const card = document.createElement('div');
                card.className = 'col-md-4 mb-4';
                card.innerHTML = `
                    <div class="course-card card h-100">
                        <img src="../images/${course.image}" class="card-img-top" alt="${course.title}">
                        <div class="card-body">
                            <h2 class="card-title">${course.title}</h2>
                            <p><strong>Content:</strong> ${course.description}</p>
                            <p><strong>Duration:</strong> ${course.duration}</p>
                            <p><strong>Mode Of Delivery:</strong> ${course.mode}</p>
                            <button class="btn btn-outline-primary mt-2" data-bs-toggle="collapse" data-bs-target="#course-${course.id}">
                                Show Details
                            </button>
                            <div class="collapse mt-3" id="course-${course.id}">
                                <div class="course-details">
                                    <h3>Course Outline</h3>
                                    <ul>
                                        ${course.outline.map(item => `<li>${item}</li>`).join('')}
                                    </ul>
                                    <h3>Prerequisites</h3>
                                    <p>${course.prerequisites}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                container.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Error loading courses:', error);
            // Fallback to static content if API fails
            const container = document.getElementById('courses-container');
            container.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-danger">Failed to load courses. Please try again later.</div>
                </div>
            `;
        });
}

// Function to setup contact form
function setupContactForm(form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (this.checkValidity()) {
            const formData = {
                name: this.name.value,
                surname: this.surname.value,
                email: this.email.value,
                course: this.course.value,
                message: this.message.value
            };
            
            // Send to Flask backend
            fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                // Show success modal
                const successModal = new bootstrap.Modal(document.getElementById('successModal'));
                successModal.show();
                
                // Reset form
                this.reset();
                this.classList.remove('was-validated');
            })
            .catch(error => {
                console.error('Error submitting form:', error);
                alert('There was an error submitting your form. Please try again later.');
            });
        } else {
            this.classList.add('was-validated');
        }
    });
}

// Function to setup testimonial form
function setupTestimonialForm(form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (this.checkValidity()) {
            const testimonialData = {
                name: this.testimonialName.value,
                role: this.testimonialRole.value,
                content: this.testimonialContent.value
            };
            
            // Send to Node.js backend
            fetch('http://localhost:3000/api/testimonials', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(testimonialData)
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                alert('Thank you for your testimonial!');
                this.reset();
                this.classList.remove('was-validated');
            })
            .catch(error => {
                console.error('Error submitting testimonial:', error);
                alert('There was an error submitting your testimonial. Please try again later.');
            });
        } else {
            this.classList.add('was-validated');
        }
    });
}

// Function to load testimonials
function loadTestimonials() {
    fetch('http://localhost:3000/api/testimonials')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(testimonials => {
            const carouselInner = document.querySelector('.carousel-inner');
            carouselInner.innerHTML = '';
            
            testimonials.forEach((testimonial, index) => {
                const item = document.createElement('div');
                item.className = `carousel-item ${index === 0 ? 'active' : ''}`;
                item.innerHTML = `
                    <div class="testimonial text-center p-4">
                        <p class="lead">"${testimonial.content}"</p>
                        <h4>${testimonial.name}</h4>
                        <p class="text-muted">${testimonial.role}</p>
                    </div>
                `;
                carouselInner.appendChild(item);
            });
        })
        .catch(error => {
            console.error('Error loading testimonials:', error);
            // Fallback to static content if API fails
            const carouselInner = document.querySelector('.carousel-inner');
            carouselInner.innerHTML = `
                <div class="carousel-item active">
                    <div class="testimonial text-center p-4">
                        <p class="lead">"NEXTGEN IT transformed my career. The courses are comprehensive and taught by industry experts."</p>
                        <h4>Sarah Johnson</h4>
                        <p class="text-muted">Software Developer</p>
                    </div>
                </div>
            `;
        });
}

// Function to animate statistics
function animateStatistics() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const initial = parseInt(stat.textContent) || 0;
        const increment = target / 100;
        
        let current = initial;
        const timer = setInterval(() => {
            current += increment;
            stat.textContent = Math.floor(current);
            
            if (current >= target) {
                stat.textContent = target;
                clearInterval(timer);
            }
        }, 10);
    });
}

// Function to setup scroll animations
function setupScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in-section');
    
    function checkFade() {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('visible');
            }
        });
    }
    
    // Initial check
    checkFade();
    
    // Check on scroll
    window.addEventListener('scroll', checkFade);
}