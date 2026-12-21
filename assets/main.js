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

// ---------- Email & form kontak ----------
(function () {
  // Email dirakit saat halaman jalan, supaya tidak tertulis utuh di kode
  const EMAIL = ['ihsanmaulana2580', 'gmail.com'].join('@');
  // Tempel kode acak dari FormSubmit di sini. Kalau masih kosong, form memakai email.
  const FORMSUBMIT_ID = '';
  const ENDPOINT = 'https://formsubmit.co/ajax/' + (FORMSUBMIT_ID || EMAIL);

  document.querySelectorAll('[data-mail]').forEach(el => { el.href = 'mailto:' + EMAIL; });
  document.querySelectorAll('[data-mail-text]').forEach(el => { el.textContent = EMAIL; });

  const form = document.getElementById('contact-form');
  if (!form) return;
  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById('form-status');
  const show = (text, color) => {
    status.textContent = text;
    status.className = 'text-center text-sm ' + color;
  };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (button.disabled || !form.reportValidity()) return;

    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return; // jebakan spam
    data._subject = 'Pesan baru dari portofolio';
    data._replyto = data.email;

    button.disabled = true;
    button.textContent = 'Sending...';
    status.classList.add('hidden');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (/activat/i.test(result.message) && String(result.success) !== 'true') {
        show('This form is not activated yet. The owner needs to check their email.', 'text-yellow-400');
      } else if (!res.ok || String(result.success) !== 'true') {
        throw new Error(result.message);
      } else {
        form.reset();
        show('Message sent. Thank you!', 'text-accent');
      }
    } catch (err) {
      console.error(err);
      show('Failed to send. Please email me at ' + EMAIL, 'text-red-400');
    } finally {
      button.disabled = false;
      button.textContent = 'Send';
    }
  });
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
