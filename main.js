
function openGate() {
  document.body.classList.add('gate-open');
  
  // Strobe burst on entry
  const strobe = document.querySelector('.strobe-overlay');
  strobe.style.animation = 'strobe 0.1s 10 step-end';
  
  // Audio cue (Visual Shake)
  document.body.style.animation = 'shake 0.5s cubic-bezier(.36,.07,.19,.97) both';

  setTimeout(() => {
    document.getElementById('splash-gate').style.display = 'none';
    strobe.style.animation = 'strobe 12s infinite step-end';
    document.body.style.animation = 'none';
  }, 1500);
}

// Particle Generation
function createParticles() {
    const container = document.querySelector('.particles');
    if (!container) return;
    
    for (let i = 0; i < 50; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 20 + 's';
        p.style.opacity = Math.random() * 0.5;
        container.appendChild(p);
    }
}

document.addEventListener('DOMContentLoaded', () => {
  createParticles();

  // Smooth Scroll for Navigation Links
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          window.scrollTo({
            top: targetSection.offsetTop - 80, // Offset for navbar
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        // Trigger specific light flares when sections come into view
        if (entry.target.classList.contains('concert-card')) {
           entry.target.style.boxShadow = '0 0 50px rgba(255, 0, 60, 0.4)';
           setTimeout(() => {
             entry.target.style.boxShadow = '0 10px 40px rgba(255, 0, 60, 0.2)';
           }, 1000);
        }
      }
    });
  }, observerOptions);

  const sections = document.querySelectorAll('section, .section-title, .player-card, .gallery-item, .concert-card');
  sections.forEach(section => {
    observer.observe(section);
  });

  // Booking Form Submission Handing
  const bookingForm = document.querySelector('#booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = bookingForm.querySelector('button');
      const originalText = btn.textContent;
      
      // Simulate submission
      btn.textContent = 'TRANSMITTING...';
      btn.style.opacity = '0.5';
      btn.disabled = true;

      // Flash effect on submission
      document.querySelector('.strobe-overlay').style.opacity = '0.1';
      setTimeout(() => {
        document.querySelector('.strobe-overlay').style.opacity = '0';
      }, 100);

      setTimeout(() => {
        btn.textContent = 'REQUEST SENT';
        btn.style.background = '#28a745'; // Green for success
        btn.style.opacity = '1';
        
        // Reset after 3 seconds
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = 'var(--primary-color)';
          btn.disabled = false;
          bookingForm.reset();
        }, 3000);
      }, 1500);
    });
  }

  // Navbar background change on scroll
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      nav.style.background = 'rgba(0, 0, 0, 0.9)';
      nav.style.backdropFilter = 'blur(15px)';
      nav.style.padding = '15px 40px';
      nav.style.borderBottom = '1px solid var(--industrial-grey)';
    } else {
      nav.style.background = 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)';
      nav.style.backdropFilter = 'none';
      nav.style.padding = '30px 40px';
      nav.style.borderBottom = 'none';
    }
  });

  // Dynamic laser jitter
  const lasers = document.querySelectorAll('.laser');
  setInterval(() => {
    lasers.forEach(laser => {
        const jitter = (Math.random() - 0.5) * 5;
        laser.style.transform += ` translateX(${jitter}px)`;
    });
  }, 100);
});
