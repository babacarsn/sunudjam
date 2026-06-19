/* =====================================================================
   SUNU DJAM — main.js
   Fonctionnalités JavaScript : menu hamburger, mode sombre, slider,
   FAQ accordéon, recherche d'articles, validation de formulaire,
   bouton retour en haut, défilement fluide, animations au scroll.
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* =====================================================================
     1. MENU HAMBURGER (mobile)
  ===================================================================== */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');

  function closeMenu() {
    navMenu.classList.remove('is-open');
    hamburgerBtn.classList.remove('is-active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    hamburgerBtn.setAttribute('aria-label', 'Ouvrir le menu');
  }

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      hamburgerBtn.classList.toggle('is-active', isOpen);
      hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
      hamburgerBtn.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    });

    // Fermer le menu quand on clique sur un lien
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  /* =====================================================================
     2. MODE SOMBRE (avec mémorisation dans le navigateur)
  ===================================================================== */
  const darkModeToggle = document.getElementById('darkModeToggle');
  const body = document.body;
  const DARK_MODE_KEY = 'sunu-djam-dark-mode';

  // Applique le mode sauvegardé au chargement de la page
  if (localStorage.getItem(DARK_MODE_KEY) === 'true') {
    body.classList.add('dark-mode');
  }

  if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
      const isDark = body.classList.toggle('dark-mode');
      localStorage.setItem(DARK_MODE_KEY, isDark);
      darkModeToggle.setAttribute('aria-label', isDark ? 'Désactiver le mode sombre' : 'Activer le mode sombre');
    });
  }

  /* =====================================================================
     3. DÉFILEMENT FLUIDE + SURBRILLANCE DU LIEN ACTIF
  ===================================================================== */
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Met en surbrillance le lien correspondant à la section visible
  const sections = document.querySelectorAll('main section[id]');
  function updateActiveLink() {
    let currentId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active-link', link.getAttribute('href') === `#${currentId}`);
    });
  }
  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink();

  /* =====================================================================
     4. BOUTON RETOUR EN HAUT
  ===================================================================== */
  const backToTopBtn = document.getElementById('backToTop');

  function toggleBackToTop() {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('is-visible');
    } else {
      backToTopBtn.classList.remove('is-visible');
    }
  }

  if (backToTopBtn) {
    window.addEventListener('scroll', toggleBackToTop);
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* =====================================================================
     5. SLIDER DES TÉMOIGNAGES
  ===================================================================== */
  const track = document.getElementById('testimonialTrack');
  const slides = track ? Array.from(track.children) : [];
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  const dotsContainer = document.getElementById('sliderDots');
  let currentSlide = 0;
  let autoSlideTimer = null;

  function renderDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.classList.add('slider-dot');
      dot.setAttribute('aria-label', `Aller au témoignage ${index + 1}`);
      if (index === currentSlide) dot.classList.add('is-active');
      dot.addEventListener('click', () => goToSlide(index));
      dotsContainer.appendChild(dot);
    });
  }

  function goToSlide(index) {
    if (!track || slides.length === 0) return;
    currentSlide = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;

    if (dotsContainer) {
      dotsContainer.querySelectorAll('.slider-dot').forEach((dot, i) => {
        dot.classList.toggle('is-active', i === currentSlide);
      });
    }
  }

  function startAutoSlide() {
    autoSlideTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
  }
  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    startAutoSlide();
  }

  if (track && slides.length > 0) {
    renderDots();
    nextBtn?.addEventListener('click', () => { goToSlide(currentSlide + 1); resetAutoSlide(); });
    prevBtn?.addEventListener('click', () => { goToSlide(currentSlide - 1); resetAutoSlide(); });
    startAutoSlide();

    // Pause au survol pour laisser le temps de lire
    const sliderWrapper = document.querySelector('.testimonial-slider');
    sliderWrapper?.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
    sliderWrapper?.addEventListener('mouseleave', startAutoSlide);
  }

  /* =====================================================================
     6. FAQ ACCORDÉON
  ===================================================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // Ferme les autres questions ouvertes (accordéon exclusif)
      faqItems.forEach(other => {
        other.classList.remove('is-open');
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Ouvre la question cliquée si elle n'était pas déjà ouverte
      if (!isOpen) {
        item.classList.add('is-open');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* =====================================================================
     7. RECHERCHE DES ARTICLES
  ===================================================================== */
  const searchInput = document.getElementById('articleSearchInput');
  const articleCards = document.querySelectorAll('.article-card');
  const noResultsMsg = document.getElementById('noResultsMsg');

  function normalize(text) {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, ''); // retire les accents
  }

  function filterArticles() {
    const query = normalize(searchInput.value.trim());
    let visibleCount = 0;

    articleCards.forEach(card => {
      const title = normalize(card.querySelector('h3').textContent);
      const dataTitle = normalize(card.dataset.title || '');
      const category = normalize(card.dataset.category || '');
      const matches = title.includes(query) || dataTitle.includes(query) || category.includes(query);

      card.classList.toggle('is-hidden', !matches);
      if (matches) visibleCount++;
    });

    if (noResultsMsg) {
      noResultsMsg.hidden = visibleCount !== 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterArticles);
  }

  /* =====================================================================
     8. VALIDATION DU FORMULAIRE DE CONTACT
  ===================================================================== */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorKey = fieldId === 'message' ? 'message-field' : fieldId;
    const errorSpan = document.getElementById(`error-${errorKey}`);
    field.closest('.form-group').classList.add('has-error');
    if (errorSpan) errorSpan.textContent = message;
  }

  function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorKey = fieldId === 'message' ? 'message-field' : fieldId;
    const errorSpan = document.getElementById(`error-${errorKey}`);
    field.closest('.form-group').classList.remove('has-error');
    if (errorSpan) errorSpan.textContent = '';
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone) {
    // Accepte les numéros avec chiffres, espaces, +, - (au moins 8 chiffres)
    const digitsOnly = phone.replace(/\D/g, '');
    return digitsOnly.length >= 8;
  }

  function validateForm() {
    let isValid = true;

    const nom = document.getElementById('nom');
    const prenom = document.getElementById('prenom');
    const email = document.getElementById('email');
    const telephone = document.getElementById('telephone');
    const sujet = document.getElementById('sujet');
    const message = document.getElementById('message');

    // Nom
    if (nom.value.trim().length < 2) {
      showError('nom', 'Veuillez entrer un nom valide (2 caractères minimum).');
      isValid = false;
    } else {
      clearError('nom');
    }

    // Prénom
    if (prenom.value.trim().length < 2) {
      showError('prenom', 'Veuillez entrer un prénom valide (2 caractères minimum).');
      isValid = false;
    } else {
      clearError('prenom');
    }

    // Email
    if (!isValidEmail(email.value.trim())) {
      showError('email', 'Veuillez entrer une adresse email valide.');
      isValid = false;
    } else {
      clearError('email');
    }

    // Téléphone
    if (!isValidPhone(telephone.value.trim())) {
      showError('telephone', 'Veuillez entrer un numéro de téléphone valide.');
      isValid = false;
    } else {
      clearError('telephone');
    }

    // Sujet
    if (sujet.value === '') {
      showError('sujet', 'Veuillez sélectionner un sujet.');
      isValid = false;
    } else {
      clearError('sujet');
    }

    // Message
    if (message.value.trim().length < 10) {
      showError('message', 'Votre message doit contenir au moins 10 caractères.');
      isValid = false;
    } else {
      clearError('message');
    }

    return isValid;
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (validateForm()) {
        // Simulation d'un envoi réussi (aucun backend connecté)
        formSuccess.hidden = false;
        contactForm.reset();

        // Masque le message de succès après quelques secondes
        setTimeout(() => { formSuccess.hidden = true; }, 6000);
      } else {
        formSuccess.hidden = true;
      }
    });

    // Validation en temps réel à la sortie du champ
    ['nom', 'prenom', 'email', 'telephone', 'sujet', 'message'].forEach(id => {
      const field = document.getElementById(id);
      field.addEventListener('blur', validateForm);
    });
  }

  /* =====================================================================
     9. ANIMATIONS D'APPARITION AU SCROLL (Intersection Observer)
  ===================================================================== */
  const animatedSelectors = [
    '.why-card', '.service-card', '.article-card',
    '.testimonial-slider', '.faq-item', '.nutrition-item',
    '.hero-text', '.hero-image'
  ];
  const animatedElements = document.querySelectorAll(animatedSelectors.join(','));

  animatedElements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  animatedElements.forEach(el => observer.observe(el));

  /* =====================================================================
     10. ANNÉE COURANTE DANS LE FOOTER
  ===================================================================== */
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

});

/* =====================================================================
   11. FREINS ANTI-INSPECTION (clic droit / raccourcis DevTools)
   ⚠️ AVERTISSEMENT IMPORTANT :
   Ces blocages ne sont PAS une protection réelle du code source.
   Le navigateur télécharge toujours le HTML/CSS/JS pour afficher la page,
   et un utilisateur déterminé peut contourner ces freins très facilement
   (désactiver JavaScript, utiliser un autre navigateur, les outils réseau,
   un proxy, etc.). Ce script vise uniquement à dissuader les utilisateurs
   occasionnels de faire un clic droit ou d'ouvrir les outils développeur
   par réflexe — ce n'est jamais à considérer comme une mesure de sécurité.
===================================================================== */
(function () {

  // Désactive le clic droit (menu contextuel)
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  // Bloque les raccourcis clavier d'inspection / affichage du code source
  document.addEventListener('keydown', (e) => {
    const key = e.key ? e.key.toUpperCase() : '';

    // F12 : ouverture directe des DevTools
    if (e.key === 'F12') {
      e.preventDefault();
      return;
    }

    // Ctrl+Shift+I / Ctrl+Shift+J / Ctrl+Shift+C : Inspecteur, Console, Sélecteur d'élément
    if (e.ctrlKey && e.shiftKey && (key === 'I' || key === 'J' || key === 'C')) {
      e.preventDefault();
      return;
    }

    // Cmd+Option+I / Cmd+Option+J / Cmd+Option+C (Mac : Safari/Chrome)
    if (e.metaKey && e.altKey && (key === 'I' || key === 'J' || key === 'C')) {
      e.preventDefault();
      return;
    }

    // Ctrl+U / Cmd+U : affichage du code source de la page
    if ((e.ctrlKey || e.metaKey) && key === 'U') {
      e.preventDefault();
      return;
    }

    // Ctrl+S / Cmd+S : enregistrer la page
    if ((e.ctrlKey || e.metaKey) && key === 'S') {
      e.preventDefault();
      return;
    }
  });

  // Petit message dissuasif dans la console (purement informatif)
  console.log('%cSUNU DJAM', 'color:#1E8A5F; font-size:20px; font-weight:bold;');
  console.log('%cCe contenu est protégé. Merci de ne pas modifier ou copier le code sans autorisation.', 'color:#5B6B66; font-size:13px;');

})();
