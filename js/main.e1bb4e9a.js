/**
 * Lesendro Fish Restaurant - Main Script
 * Handles: Language Switching, Mobile Menu, Dynamic Year, Smooth Touch Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Language Switcher Logic
  const langButtons = document.querySelectorAll('.lang-btn');
  const translatableElements = document.querySelectorAll('.lang-text');

  function setLanguage(lang) {
    // Update active button state
    langButtons.forEach(btn => {
      if (btn.getAttribute('data-lang') === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Translate all elements with matching data attribute
    translatableElements.forEach(el => {
      const translation = el.getAttribute(`data-${lang}`);
      if (translation) {
        el.textContent = translation;
      }
    });

    // Save language choice
    localStorage.setItem('lesendro_lang', lang);
    document.documentElement.lang = lang;
  }

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedLang = btn.getAttribute('data-lang');
      setLanguage(selectedLang);
    });
  });

  // Check stored language preference or default to Serbian ('sr')
  const savedLang = localStorage.getItem('lesendro_lang') || 'sr';
  setLanguage(savedLang);

  // 2. Mobile Burger Navigation
  const burgerBtn = document.getElementById('burgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      burgerBtn.classList.toggle('open');
    });

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        burgerBtn.classList.remove('open');
      });
    });
  }

  // 3. Dynamic Footer Year
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 4. Subtle Parallax / Header Elevation on Scroll
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
    } else {
      header.style.boxShadow = 'none';
    }
  });
});