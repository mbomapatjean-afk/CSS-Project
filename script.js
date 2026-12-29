// Obfuscation pour l'email et WhatsApp
document.addEventListener("DOMContentLoaded", function() {
  const emailUser = "konankouadiopatrick";
  const emailDomain = "gmail.com";
  const waNumber = "2250747973705";

  const emailLink = document.getElementById("email-link");
  if (emailLink) {
    emailLink.href = "mailto:" + emailUser + "@" + emailDomain;
  }

  const waLink = document.getElementById("wa-link");
  if (waLink) {
    waLink.href = "https://wa.me/" + waNumber;
  }

  // Mise à jour automatique de l'année du copyright
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
    yearSpan.setAttribute("datetime", new Date().getFullYear());
  }

  // Gestion du menu burger
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('header nav');
  const navLinks = document.querySelectorAll('nav a');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function() {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('active');
      document.body.classList.toggle('no-scroll');
    });

    // Fermer le menu lors du clic sur un lien
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('active');
        document.body.classList.remove('no-scroll');
      });
    });
  }
});
