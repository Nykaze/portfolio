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
  statusLine.textContent = 'Enquiry previewed. The studio has not received your details.';
});
form.querySelector('button').disabled = false;

const projects = [
  ['pavilion.webp', 'Garden Pavilion', 'A low, open pavilion with stone walls facing a tree-lined lawn'],
  ['courtyard.webp', 'Courtyard House', 'White stepped walls casting shadows across a private courtyard'],
  ['terrace.webp', 'Terrace Room', 'A living room opening onto a planted terrace through full-height glazing']
];
let current = 0;
const controls = document.querySelector('.controls');
const image = document.querySelector('.gallery img');
const caption = document.querySelector('.gallery [aria-live]');
const [previous, next] = controls.querySelectorAll('button');

function changeProject(step) {
  current = (current + step + projects.length) % projects.length;
  const [src, title, alt] = projects[current];
  image.src = src;
  image.alt = alt;
  caption.textContent = String(current + 1).padStart(2, '0') + ' / ' +
    String(projects.length).padStart(2, '0') + '   ' + title;
}

previous.addEventListener('click', () => changeProject(-1));
next.addEventListener('click', () => changeProject(1));
controls.hidden = false;

