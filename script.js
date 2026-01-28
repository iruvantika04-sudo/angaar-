// ==========================================
// NAVIGATION
// ==========================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = targetSection.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// MENU TABS
// ==========================================
const menuTabs = document.querySelectorAll('.menu-tab');
const menuContents = document.querySelectorAll('.menu-content');

menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs and contents
        menuTabs.forEach(t => t.classList.remove('active'));
        menuContents.forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked tab
        tab.classList.add('active');
        
        // Show corresponding content
        const tabId = tab.getAttribute('data-tab');
        const targetContent = document.getElementById(tabId);
        if (targetContent) {
            targetContent.classList.add('active');
        }
    });
});

// ==========================================
// BOOKING FORM
// ==========================================
const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(bookingForm);
    const data = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        date: formData.get('date'),
        time: formData.get('time'),
        guests: formData.get('guests'),
        message: formData.get('message')
    };
    
    // Format the booking message
    const bookingMessage = `
🔥 NEW TABLE BOOKING - ANGAAR 🔥

Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email || 'Not provided'}
Date: ${formatDate(data.date)}
Time: ${data.time}
Guests: ${data.guests}

Special Requests:
${data.message || 'None'}

---
Please confirm this booking at your earliest convenience.
    `.trim();
    
    // Create WhatsApp link
    const whatsappNumber = '919131910814';
    const whatsappMessage = encodeURIComponent(bookingMessage);
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
    
    // Create email link as backup
    const emailSubject = encodeURIComponent('Table Booking Request - Angaar');
    const emailBody = encodeURIComponent(bookingMessage);
    const emailLink = `mailto:irfank092003@gmail.com?subject=${emailSubject}&body=${emailBody}`;
    
    // Show success modal
    showModal('Booking Request Prepared!', 'Your booking details are ready. You can send them via WhatsApp or Email. Redirecting to WhatsApp...');
    
    // Open WhatsApp after a short delay
    setTimeout(() => {
        window.open(whatsappLink, '_blank');
    }, 2000);
    
    // Reset form
    bookingForm.reset();
});

// ==========================================
// CONTACT FORM
// ==========================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };
    
    // Format the contact message
    const contactMessage = `
📧 NEW CONTACT MESSAGE - ANGAAR 📧

From: ${data.name}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}
Subject: ${data.subject}

Message:
${data.message}

---
Please respond at your earliest convenience.
    `.trim();
    
    // Create WhatsApp link
    const whatsappNumber = '919131910814';
    const whatsappMessage = encodeURIComponent(contactMessage);
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
    
    // Create email link
    const emailSubject = encodeURIComponent(`Contact Form: ${data.subject}`);
    const emailBody = encodeURIComponent(contactMessage);
    const emailLink = `mailto:irfank092003@gmail.com?subject=${emailSubject}&body=${emailBody}`;
    
    // Show success modal
    showModal('Message Prepared!', 'Your message is ready to send. You can send it via WhatsApp or Email. Redirecting to WhatsApp...');
    
    // Open WhatsApp after a short delay
    setTimeout(() => {
        window.open(whatsappLink, '_blank');
    }, 2000);
    
    // Reset form
    contactForm.reset();
});

// ==========================================
// MODAL
// ==========================================
const modal = document.getElementById('successModal');
const modalMessage = document.getElementById('modalMessage');

function showModal(title, message) {
    const modalTitle = document.querySelector('.modal-title');
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modal.classList.add('active');
}

function closeModal() {
    modal.classList.remove('active');
}

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Format date to readable format
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
}

// Set minimum date for booking (today)
const bookingDateInput = document.getElementById('bookingDate');
if (bookingDateInput) {
    const today = new Date().toISOString().split('T')[0];
    bookingDateInput.min = today;
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

// Add fade-in animation for elements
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

// Observe elements
const animatedElements = document.querySelectorAll('.feature-card, .menu-item, .booking-feature, .contact-item');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ==========================================
// ACTIVE NAVIGATION HIGHLIGHT
// ==========================================

// Highlight active section in navigation
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ==========================================
// LOADING ANIMATION
// ==========================================

// Add smooth reveal animation on page load
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ==========================================
// FORM VALIDATION
// ==========================================

// Phone number validation
const phoneInputs = document.querySelectorAll('input[type="tel"]');
phoneInputs.forEach(input => {
    input.addEventListener('input', (e) => {
        // Remove non-numeric characters
        e.target.value = e.target.value.replace(/[^0-9]/g, '');
        
        // Limit to 10 digits
        if (e.target.value.length > 10) {
            e.target.value = e.target.value.slice(0, 10);
        }
    });
});

// Email validation
const emailInputs = document.querySelectorAll('input[type="email"]');
emailInputs.forEach(input => {
    input.addEventListener('blur', (e) => {
        const email = e.target.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (email && !emailRegex.test(email)) {
            e.target.style.borderColor = 'red';
            showTooltip(e.target, 'Please enter a valid email address');
        } else {
            e.target.style.borderColor = '';
            hideTooltip(e.target);
        }
    });
});

// Tooltip functions
function showTooltip(element, message) {
    const existingTooltip = element.parentElement.querySelector('.tooltip');
    if (existingTooltip) {
        existingTooltip.remove();
    }
    
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = message;
    tooltip.style.cssText = `
        position: absolute;
        background: #D84315;
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 4px;
        font-size: 0.875rem;
        margin-top: 0.25rem;
        z-index: 1000;
        animation: fadeIn 0.3s ease;
    `;
    element.parentElement.style.position = 'relative';
    element.parentElement.appendChild(tooltip);
}

function hideTooltip(element) {
    const tooltip = element.parentElement.querySelector('.tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

// ==========================================
// KEYBOARD NAVIGATION
// ==========================================

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll handlers
const debouncedHighlight = debounce(highlightNavigation, 100);
window.removeEventListener('scroll', highlightNavigation);
window.addEventListener('scroll', debouncedHighlight);

// ==========================================
// ACCESSIBILITY ENHANCEMENTS
// ==========================================

// Add focus styles for keyboard navigation
const focusableElements = document.querySelectorAll('a, button, input, select, textarea');
focusableElements.forEach(element => {
    element.addEventListener('focus', () => {
        element.style.outline = '2px solid #D84315';
        element.style.outlineOffset = '2px';
    });
    
    element.addEventListener('blur', () => {
        element.style.outline = '';
        element.style.outlineOffset = '';
    });
});

// ==========================================
// CONSOLE MESSAGE
// ==========================================
console.log('%c🔥 Welcome to Angaar! 🔥', 'color: #D84315; font-size: 24px; font-weight: bold;');
console.log('%cExperience authentic North Indian cuisine', 'color: #666; font-size: 14px;');
console.log('%cWebsite developed with ❤️', 'color: #666; font-size: 12px;');

// ==========================================
// EXTRA FEATURES
// ==========================================

// Add ripple effect to buttons
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            top: ${y}px;
            left: ${x}px;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation style
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Back to top functionality (auto-show on scroll)
let backToTopBtn = document.createElement('button');
backToTopBtn.innerHTML = '↑';
backToTopBtn.className = 'back-to-top';
backToTopBtn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #D84315 0%, #FF5722 100%);
    color: white;
    font-size: 24px;
    border: none;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: 0 4px 12px rgba(216, 67, 21, 0.4);
`;

document.body.appendChild(backToTopBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.visibility = 'visible';
    } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.visibility = 'hidden';
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

backToTopBtn.addEventListener('mouseenter', () => {
    backToTopBtn.style.transform = 'scale(1.1)';
});

backToTopBtn.addEventListener('mouseleave', () => {
    backToTopBtn.style.transform = 'scale(1)';
});