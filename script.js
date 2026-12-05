const toggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

toggle.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  });
});

document.querySelectorAll('.save').forEach(button => {
  button.addEventListener('click', () => {
    const saved = button.classList.toggle('saved');
    button.textContent = saved ? '✓' : '＋';
    button.setAttribute('aria-label', saved ? 'Saved' : 'Save item');
  });
});

document.querySelector('.subscribe-form').addEventListener('submit', event => {
  event.preventDefault();
  const input = document.querySelector('#email');
  const message = document.querySelector('.form-message');
  if (input.checkValidity()) {
    message.textContent = 'Thank you — you are on the studio list.';
    input.value = '';
  }
});
