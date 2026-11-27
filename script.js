// Toggle menu mobile
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// Tutup menu saat klik link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
  });
});

// Form kirim pesan (simulasi, nggak ada backend)
const form = document.getElementById('contact-form');
form.addEventListener('submit', e => {
  e.preventDefault();
  const btn = form.querySelector('button');
  const original = btn.textContent;
  btn.textContent = 'Mengirim...';
  btn.disabled = true;

  setTimeout(() => {
    alert('Pesan terkirim! (simulasi, nggak ada backend nih)');
    btn.textContent = original;
    btn.disabled = false;
    form.reset();
  }, 1200);
});