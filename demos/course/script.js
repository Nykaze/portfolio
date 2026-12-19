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
  statusLine.textContent = 'Preview complete. No email was sent and you haven’t been enrolled.';
});
form.querySelector('button').disabled = false;

const examples = [
  ['rain.webp', 'A pedestrian crossing a wet street framed by neon reflections at night', '01 / Framing'],
  ['shadows.webp', 'Long shadows stretching across a sunlit street in black and white', '02 / Contrast'],
  ['motion.webp', 'City lights streaking past in amber and red', '03 / Motion']
];
const frames = document.querySelector('.frames');
const buttons = frames.querySelectorAll('button');
const photo = document.querySelector('.finder img');
buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    const [src, alt, lesson] = examples[index];
    photo.src = src;
    photo.alt = alt;
    document.querySelector('.viewer span').textContent = lesson;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
});
frames.hidden = false;

