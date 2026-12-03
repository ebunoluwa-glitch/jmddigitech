document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  const closeMenu = () => {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
  };

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close mobile menu when a link is clicked
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (
        navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        closeMenu();
      }
    });

    // Close mobile menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    // Reset state when resizing back to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 680 && navLinks.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  // 3. WhatsApp Quote Request Form
  const contactForm = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  const WHATSAPP_NUMBER = '2347057336778';

  const setStatus = (text, isError = false) => {
    if (!formMsg) return;
    formMsg.textContent = text;
    formMsg.style.color = isError ? '#dc2626' : '#059669';
  };

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = contactForm.name.value.trim();
      const phone = contactForm.phone.value.trim();
      const email = contactForm.email.value.trim();
      const service = contactForm.service.value.trim();
      const message = contactForm.message.value.trim();

      // Validate required fields
      if (!name) {
        setStatus('Please enter your full name.', true);
        contactForm.name.focus();
        return;
      }

      if (!service) {
        setStatus('Please select the service you need.', true);
        contactForm.service.focus();
        return;
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setStatus('Please enter a valid email address or leave it blank.', true);
        contactForm.email.focus();
        return;
      }

      if (!message) {
        setStatus('Please describe your device model, issue, or specs.', true);
        contactForm.message.focus();
        return;
      }

      // Build clean, structured WhatsApp message
      const lines = [
        'Hello *JMD DigiTech Global*, I would like to request a quote:',
        '',
        `*Name:* ${name}`,
        `*Service:* ${service}`,
      ];

      if (phone) lines.push(`*Phone:* ${phone}`);
      if (email) lines.push(`*Email:* ${email}`);

      lines.push('', '*Device & Details:*', message);

      const encodedText = encodeURIComponent(lines.join('\n'));
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;

      setStatus('Opening WhatsApp with your quote request...');
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }
});
