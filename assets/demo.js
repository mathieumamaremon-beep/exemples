/* Comportements communs aux sites de démonstration — Site par Mathieu */
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  /* Apparition des blocs au défilement */
  var reveal = document.querySelectorAll('[data-reveal]');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    reveal.forEach(function (el) { io.observe(el); });
  } else {
    reveal.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* Menu mobile */
  var toggle = document.querySelector('[data-menu-toggle]');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('[data-menu] a').forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* En-tête qui change au défilement */
  var header = document.querySelector('[data-header]');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 12); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Année du pied de page */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Fenêtre « site de démonstration » à la place des vraies actions */
  var MESSAGES = {
    call: "Sur le vrai site, ce bouton lance l'appel directement depuis le téléphone du client, en un seul geste.",
    form: "Sur le vrai site, la demande arrive instantanément dans la boîte mail de l'artisan, avec toutes les infos du client.",
    devis: "Sur le vrai site, la demande de devis arrive directement par e-mail (et peut aussi arriver par SMS ou WhatsApp).",
    booking: "Sur le vrai site, le rendez-vous s'enregistre directement dans l'agenda et le client reçoit une confirmation.",
    order: "Sur le vrai site, la commande est transmise à la boutique et le client reçoit un récapitulatif par e-mail.",
    social: "Sur le vrai site, ce bouton ouvre la page Instagram ou Facebook de l'entreprise.",
    link: "Ce lien est désactivé sur le site de démonstration."
  };

  var modal = document.createElement('div');
  modal.className = 'demo-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'demo-modal-title');
  modal.innerHTML =
    '<div class="demo-modal__card">' +
      '<span class="demo-modal__badge">● Site de démonstration</span>' +
      '<h2 id="demo-modal-title">Ça marche pour de vrai… sur votre site.</h2>' +
      '<p data-demo-msg></p>' +
      '<p class="small">Cette entreprise est fictive : ce site a été réalisé par Site par Mathieu pour vous montrer le rendu. Le vôtre est 100 % personnalisé (logo, couleurs, photos, textes) et livré en 7 jours.</p>' +
      '<div class="demo-modal__actions">' +
        '<a class="demo-modal__primary" href="https://siteparmathieu.com" target="_blank" rel="noopener">Je veux un site comme celui-ci →</a>' +
        '<a class="demo-modal__wa" href="https://wa.me/33650645820?text=' + encodeURIComponent("Bonjour Mathieu, j'ai vu votre site de démonstration et je voudrais un site pour mon entreprise.") + '" target="_blank" rel="noopener">Écrire à Mathieu sur WhatsApp</a>' +
        '<button type="button" class="demo-modal__close" data-demo-close>Continuer la visite</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);
  var msg = modal.querySelector('[data-demo-msg]');
  var lastFocus = null;

  function openDemo(kind) {
    msg.textContent = MESSAGES[kind] || MESSAGES.link;
    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    setTimeout(function () { var b = modal.querySelector('[data-demo-close]'); if (b) b.focus(); }, 60);
  }
  function closeDemo() {
    modal.classList.remove('is-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  window.openDemo = openDemo;

  modal.addEventListener('click', function (e) {
    if (e.target === modal || e.target.closest('[data-demo-close]')) closeDemo();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDemo(); });

  document.addEventListener('click', function (e) {
    var el = e.target.closest('a[href^="tel:"], a[href^="mailto:"], a[data-demo], button[data-demo]');
    if (!el || modal.contains(el)) return;
    if (el.tagName === 'BUTTON' && el.type === 'submit') return; /* géré à l'envoi du formulaire */
    e.preventDefault();
    var kind = el.getAttribute('data-demo');
    if (!kind) kind = el.getAttribute('href').indexOf('tel:') === 0 ? 'call' : 'form';
    openDemo(kind);
  });

  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || form.tagName !== 'FORM') return;
    e.preventDefault();
    openDemo(form.getAttribute('data-demo') || 'form');
  });
})();
