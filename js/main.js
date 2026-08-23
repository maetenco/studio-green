(function () {
  'use strict';

  /* ---------- Menú mobile ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Filtro de galería ---------- */
  var filterButtons = document.querySelectorAll('.filter-btn');
  var galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');

      filterButtons.forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');

      galleryItems.forEach(function (item) {
        var matches = filter === 'todos' || item.getAttribute('data-category') === filter;
        item.classList.toggle('is-hidden', !matches);
      });
    });
  });

  /* ---------- Animaciones al hacer scroll ---------- */
  var animatedEls = document.querySelectorAll('.fade-in-up');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    animatedEls.forEach(function (el) { observer.observe(el); });
  } else {
    animatedEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Envío del formulario de contacto (EmailJS) ---------- */
  // Destino final: casilla de Studio Green (maetenco@gmail.com), configurada
  // como "servicio" dentro de la cuenta de EmailJS (ver README / instrucciones
  // de configuración). Reemplazar los 3 IDs de abajo por los reales una vez
  // creada la cuenta en https://www.emailjs.com/
  var EMAILJS_PUBLIC_KEY = 'E6PgWjZwEfwpq-pnh';
  var EMAILJS_SERVICE_ID = 'service_dvliy1r';
  var EMAILJS_TEMPLATE_ID = 'template_rr9kl4u';

  if (window.emailjs && EMAILJS_PUBLIC_KEY !== 'TU_PUBLIC_KEY') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  var form = document.getElementById('contact-form');
  var formStatus = document.getElementById('form-status');

  function setFieldError(field, message) {
    var errorEl = form.querySelector('[data-error-for="' + field.name + '"]');
    var wrapper = field.closest('.form-field');
    if (errorEl) errorEl.textContent = message || '';
    if (wrapper) wrapper.classList.toggle('has-error', Boolean(message));
    field.setAttribute('aria-invalid', Boolean(message));
  }

  function validateField(field) {
    if (field.hasAttribute('required') && !field.value.trim()) {
      setFieldError(field, 'Este campo es obligatorio.');
      return false;
    }
    if (field.type === 'email' && field.value.trim()) {
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(field.value.trim())) {
        setFieldError(field, 'Ingresá un email válido.');
        return false;
      }
    }
    setFieldError(field, '');
    return true;
  }

  if (form) {
    var requiredFields = form.querySelectorAll('[required]');

    requiredFields.forEach(function (field) {
      field.addEventListener('blur', function () { validateField(field); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var isValid = true;
      requiredFields.forEach(function (field) {
        if (!validateField(field)) isValid = false;
      });

      if (!isValid) {
        formStatus.textContent = 'Revisá los campos marcados antes de enviar.';
        formStatus.className = 'form-status error';
        return;
      }

      if (!window.emailjs || EMAILJS_PUBLIC_KEY === 'TU_PUBLIC_KEY') {
        formStatus.textContent = 'El formulario todavía no está conectado a un email. Escribinos por Instagram mientras tanto.';
        formStatus.className = 'form-status error';
        return;
      }

      var submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      formStatus.textContent = 'Enviando...';
      formStatus.className = 'form-status';

      emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
        .then(function () {
          formStatus.textContent = '¡Gracias! Recibimos tu consulta y te vamos a responder a la brevedad.';
          formStatus.className = 'form-status success';
          form.reset();
        })
        .catch(function () {
          formStatus.textContent = 'Hubo un problema al enviar tu consulta. Probá de nuevo o escribinos por Instagram.';
          formStatus.className = 'form-status error';
        })
        .finally(function () {
          submitBtn.disabled = false;
        });
    });
  }

  /* ---------- Año actual en el footer ---------- */
  var yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
