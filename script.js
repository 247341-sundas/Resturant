const nav = document.getElementById('site-nav');
const toggle = document.getElementById('nav-toggle');
const form = document.getElementById('reservation-form');

toggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Thank you! Your reservation request has been received. We will contact you shortly.');
  form.reset();
});
