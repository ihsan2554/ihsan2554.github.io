const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('a.nav-link');
const sections = ['home', 'about', 'education', 'skills', 'experience', 'projects', 'certificates', 'contact'].map(id => document.getElementById(id));

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
  const icon = menuBtn.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-times');
});

mobileMenu.querySelectorAll('a.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    const icon = menuBtn.querySelector('i');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-times');
  });
});

function onScroll() {
  const scrollPos = window.scrollY + window.innerHeight / 3;
  let current = 'home';

  for (const section of sections) {
    if (section && section.offsetTop <= scrollPos) {
      current = section.id;
    }
  }

  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.link === current);
  });
}

window.addEventListener('scroll', onScroll);
window.addEventListener('load', onScroll);

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---------- Email kontak ----------
(function () {
  // Email dirakit saat halaman jalan, supaya tidak tertulis utuh di kode
  const EMAIL = ['ihsanmaulana2580', 'gmail.com'].join('@');

  // Tombol "Send Email" dan baris Email membuka Gmail di tab baru
  const gmail = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(EMAIL);

  document.querySelectorAll('[data-mail]').forEach(el => {
    el.href = gmail;
    el.target = '_blank';
    el.rel = 'noopener';
  });
  document.querySelectorAll('[data-mail-text]').forEach(el => { el.textContent = EMAIL; });
})();

// ---------- Popup gambar sertifikat ----------
(function () {
  const modal = document.getElementById('cert-modal');
  if (!modal) return;
  const img = document.getElementById('cert-modal-img');
  const caption = document.getElementById('cert-modal-caption');
  const closeBtn = modal.querySelector('.cert-modal__close');
  let lastFocus = null;

  function openModal(src, title) {
    lastFocus = document.activeElement;
    caption.textContent = title;
    img.alt = title;
    img.onerror = function () {
      caption.textContent = 'Image not found: ' + src;
    };
    img.src = src;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    img.onerror = null;
    img.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll('.cert-link').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      openModal(link.getAttribute('href'), link.dataset.title || 'Certificate');
    });
  });

  modal.addEventListener('click', function (e) {
    if (e.target.hasAttribute('data-close')) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
})();
