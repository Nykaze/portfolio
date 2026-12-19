const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
const mobile = matchMedia('(max-width: 860px)');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}

function syncMenu() {
  menu.hidden = !mobile.matches;
  setMenu(false);
}

syncMenu();
mobile.addEventListener('change', syncMenu);
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

// Keep native email and required-field validation. Reject whitespace-only messages too.
const form = document.querySelector('form');
const statusLine = form.querySelector('[role="status"]');
form.addEventListener('input', event => {
  const field = event.target;
  field.setCustomValidity(field.value && !field.value.trim() ? 'Please enter more than spaces.' : '');
  statusLine.textContent = '';
});
form.addEventListener('submit', event => {
  event.preventDefault();
  statusLine.textContent = 'Visit request previewed. No visit was booked and no details were sent.';
});
form.querySelector('button').disabled = false;

