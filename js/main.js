// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
      var isOpen = links.classList.contains('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggle.textContent = isOpen ? '✕' : '☰';
    });
  }

  // Article category filter (works on articles.html)
  var pills = document.querySelectorAll('.filter-pill');
  var cards = document.querySelectorAll('[data-category]');
  if (pills.length && cards.length) {
    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        pills.forEach(function (p) { p.classList.remove('active'); });
        pill.classList.add('active');
        var cat = pill.getAttribute('data-filter');
        cards.forEach(function (card) {
          var show = cat === 'all' || card.getAttribute('data-category') === cat;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

  // Newsletter form (static site — no backend, so just confirm visually)
  var newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = newsletterForm.querySelector('button');
      if (btn) {
        btn.textContent = 'Subscribed ✓';
        btn.disabled = true;
      }
    });
  }

  // Contact form: opens the visitor's email app with the message filled in
  var contactForm = document.querySelector('.simple-form[data-contact]');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = contactForm.elements;
      var subject = 'Website message from ' + f.namedItem('name').value;
      var body = f.namedItem('message').value + '\n\nFrom: ' + f.namedItem('name').value + ' (' + f.namedItem('email').value + ')';
      window.location.href = 'mailto:info@asadaani.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var note = document.getElementById('form-note');
      if (note) {
        note.textContent = 'Your email app should open. Press Send there. If nothing opens, email info@asadaani.com.';
        note.style.display = 'block';
      }
    });
  }
});
