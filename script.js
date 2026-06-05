// ===== Year in footer =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Navbar: scrolled state =====
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 30);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// ===== Mobile menu toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', open);
});
// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
  });
});

// ===== Reveal on scroll + animate skill bars =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('.bar').forEach((bar) => bar.classList.add('animate'));
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// ===== Contact form (front-end validation + Web3Forms delivery) =====
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !email || !message) {
    note.textContent = 'Please fill in all fields.';
    note.className = 'form__note err';
    return;
  }
  if (!emailOk) {
    note.textContent = 'Please enter a valid email address.';
    note.className = 'form__note err';
    return;
  }

  // Send the form data to Web3Forms (which emails it to your inbox).
  const btnText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';
  note.textContent = '';
  note.className = 'form__note';

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    });
    const data = await res.json();

    if (data.success) {
      note.textContent = 'Thanks! Your message has been sent. 🎉';
      note.className = 'form__note ok';
      form.reset();
    } else {
      note.textContent = data.message || 'Something went wrong. Please try again.';
      note.className = 'form__note err';
    }
  } catch (err) {
    note.textContent = 'Network error. Please check your connection and try again.';
    note.className = 'form__note err';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = btnText;
  }
});
