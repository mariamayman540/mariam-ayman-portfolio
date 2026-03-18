(function() {
  // ========== THEME TOGGLE FUNCTIONALITY ==========
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  const icon = themeToggle.querySelector('i');
  const text = themeToggle.querySelector('span');

  // Check localStorage for saved theme
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') {
    body.classList.remove('light-mode');
    body.classList.add('dark-mode');
    icon.className = 'fas fa-moon';
    text.innerText = 'Dark';
  } else {
    body.classList.add('light-mode');
    body.classList.remove('dark-mode');
    icon.className = 'fas fa-sun';
    text.innerText = 'Light';
  }

  themeToggle.addEventListener('click', () => {
    if (body.classList.contains('light-mode')) {
      body.classList.remove('light-mode');
      body.classList.add('dark-mode');
      icon.className = 'fas fa-moon';
      text.innerText = 'Dark';
      localStorage.setItem('theme', 'dark');
    } else {
      body.classList.remove('dark-mode');
      body.classList.add('light-mode');
      icon.className = 'fas fa-sun';
      text.innerText = 'Light';
      localStorage.setItem('theme', 'light');
    }
  });

  // ========== SMOOTH SCROLL FOR NAVIGATION LINKS ==========
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ========== SKILLS SECTION INTERSECTION OBSERVER ==========
  const skillCategories = document.querySelectorAll('.skill-category');
  
  const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe each skill category
  skillCategories.forEach(category => {
    category.style.opacity = '0';
    category.style.transform = 'translateY(20px)';
    category.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(category);
  });

  // ========== TOUCH DEVICE OPTIMIZATION ==========
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  
  if (!isTouchDevice) {
    skillCategories.forEach(category => {
      category.addEventListener('mouseenter', function() {
        this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
      });
    });
  }

  // ========== ACTIVE NAVIGATION HIGHLIGHT ==========
  const sections = document.querySelectorAll('section, #cta-section');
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
      if (link.getAttribute('href') === `#${current}` || 
          (current === 'cta-section' && link.getAttribute('href') === '#cta-section')) {
        link.classList.add('active');
      }
    });
  });

  // ========== PROJECT CARD HOVER ENHANCEMENT ==========
  const projectCards = document.querySelectorAll('.project-card');
  
  projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
    });
  });
})();