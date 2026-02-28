// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
});

// Close mobile menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.style.display = 'none';
    });
});

// Smooth scroll for navigation links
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

// Intersection Observer for animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill categories and achievement cards
document.querySelectorAll('.skill-category, .achievement-card').forEach(element => {
    element.style.opacity = '0';
    observer.observe(element);
});

// Add fade-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Add active state to navigation links based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Mobile menu styling for better UX
const style2 = document.createElement('style');
style2.textContent = `
    @media (max-width: 768px) {
        .nav-menu {
            position: absolute;
            top: 70px;
            left: 0;
            right: 0;
            background-color: #FFFFFF;
            flex-direction: column;
            gap: 0;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
            border-top: 2px solid #ECD4EA;
        }
        
        .nav-menu li {
            padding: 1rem 20px;
            border-bottom: 1px solid #ECD4EA;
        }
        
        .nav-menu li:last-child {
            border-bottom: none;
        }
        
        .nav-link.active {
            color: #A987A8;
            background-color: #ECD4EA;
        }
    }
`;
document.head.appendChild(style2);

// Enhanced button hover effects
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// =====================
// HORIZONTAL GALLERY AUTO-SCROLL
// =====================
// Gallery automatically scrolls - no interaction needed
// User can view as gallery continuous loops

const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// =====================
// RESUME FORM FUNCTIONALITY
// =====================
function openResumeForm() {
    document.getElementById('resumeModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeResumeForm() {
    document.getElementById('resumeModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside content
window.addEventListener('click', function(event) {
    const modal = document.getElementById('resumeModal');
    if (event.target === modal) {
        closeResumeForm();
    }
});

// Form submission
document.getElementById('resumeForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        company: document.getElementById('company').value,
        purpose: document.getElementById('purpose').value,
        message: document.getElementById('message').value,
        submittedAt: new Date().toLocaleString()
    };
    
    // Store form data in localStorage (for your reference)
    let submissions = JSON.parse(localStorage.getItem('resumeSubmissions') || '[]');
    submissions.push(formData);
    localStorage.setItem('resumeSubmissions', JSON.stringify(submissions));
    
    // Show success message
    alert(`Thank you, ${formData.fullName}! Your resume request has been submitted. I'll review and send you the download link within 24-48 hours.`);
    
    // Reset form
    document.getElementById('resumeForm').reset();
    closeResumeForm();
    
    // Log form data (in a real app, this would be sent to a backend)
    console.log('Resume Request Submitted:', formData);
});

console.log('Portfolio loaded successfully!');
