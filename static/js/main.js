/* ==========================================================================
   N. Lalith Mohan — Portfolio Scripts (main.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ── 1. Navbar Sticky & Scrolled Effect ──
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once in case page loads scrolled

  // ── 2. Mobile Menu Toggle (Hamburger) ──
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMenu = () => {
    navLinksContainer.classList.toggle('open');
    const isOpen = navLinksContainer.classList.contains('open');
    hamburger.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    hamburger.setAttribute('aria-expanded', isOpen);
  };

  hamburger.addEventListener('click', toggleMenu);

  // Close mobile nav when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinksContainer.classList.contains('open')) {
        toggleMenu();
      }
    });
  });

  // Close mobile nav when clicking outside
  document.addEventListener('click', (e) => {
    if (navLinksContainer.classList.contains('open') && 
        !navLinksContainer.contains(e.target) && 
        !hamburger.contains(e.target)) {
      toggleMenu();
    }
  });

  // ── 3. Typewriter Effect for Headline Roles ──
  const roles = [
    "Python Developer",
    "Full-Stack Developer",
    "Agentic AI Engineer",
    "Generative AI Engineer"
  ];
  
  const roleTextEl = document.getElementById('role-text');
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  const typeEffect = () => {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      // Remove character
      charIndex--;
      typeSpeed = 40;
    } else {
      // Add character
      charIndex++;
      typeSpeed = 100;
    }

    roleTextEl.textContent = currentRole.substring(0, charIndex);

    // Timing logic
    if (!isDeleting && charIndex === currentRole.length) {
      // Wait before starting deletion
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      // Cycle to next role
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
  };
  
  if (roleTextEl) {
    setTimeout(typeEffect, 1000);
  }

  // ── 4. ScrollSpy: Highlight Nav Link on Scroll ──
  const spySections = document.querySelectorAll('.scroll-spy-section');
  const heroSection = document.getElementById('home');
  
  const updateActiveLink = () => {
    let currentId = 'home';
    const scrollPosition = window.scrollY + 120; // offset navbar height

    if (heroSection && scrollPosition < heroSection.offsetTop + heroSection.offsetHeight) {
      currentId = 'home';
    } else {
      spySections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          currentId = section.getAttribute('id');
        }
      });
    }

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink(); // Run initially

  // ── 5. Projects Tag Filtering ──
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-wrapper');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all filter buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardTags = card.getAttribute('data-categories') || '';
        
        if (filterValue === 'all' || cardTags.split(' ').includes(filterValue)) {
          card.classList.remove('hidden');
          // Smooth fade-in
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.classList.add('hidden');
          // Smooth fade-out
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 350);
        }
      });
    });
  });

  // ── 6. Contact Form AJAX Submission ──
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      // UI feedback during sending
      submitBtn.disabled = true;
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>';
      formStatus.className = 'form-status-msg';
      formStatus.style.display = 'none';

      // Gather form inputs
      const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        message: document.getElementById('message').value.trim()
      };

      try {
        const response = await fetch('/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (response.ok && result.status === 'success') {
          // Success
          formStatus.textContent = result.message || 'Message sent successfully!';
          formStatus.classList.add('success');
          contactForm.reset();
        } else {
          // Error response from server
          formStatus.textContent = result.message || 'Something went wrong. Please try again.';
          formStatus.classList.add('error');
        }
      } catch (err) {
        // Network/Client Error
        console.error('Error submitting form:', err);
        formStatus.textContent = 'Could not connect to the server. Please check your network and try again.';
        formStatus.classList.add('error');
      } finally {
        // Restore button state
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        formStatus.style.display = 'block';
      }
    });
  }

});
