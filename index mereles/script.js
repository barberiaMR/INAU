
const modal = document.getElementById('loginModal');
const btn = document.getElementById('loginBtn');
const span = document.getElementsByClassName('close')[0];

btn.onclick = () => modal.style.display = "block";
span.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };


const elements = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
});
elements.forEach(el => observer.observe(el));


const form = document.querySelector('.contact-form');
const notif = document.getElementById('notificacion');

form.addEventListener('submit', e => {
  e.preventDefault();
  notif.classList.add('show');
  setTimeout(() => notif.classList.remove('show'), 3000);
  form.reset();
});
