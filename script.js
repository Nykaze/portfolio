const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
const compact = matchMedia('(max-width: 930px)');

function showMenu(open) {
  menu.hidden = !compact.matches;
  menu.setAttribute('aria-expanded', String(open));
  nav.hidden = compact.matches && !open;
}
showMenu(false);
compact.addEventListener('change', () => showMenu(false));
menu.addEventListener('click', () => {
  showMenu(nav.hidden);
  if (!nav.hidden) nav.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !nav.hidden) {
    showMenu(false);
    menu.focus();
  }
});

// Simulação isolada. Não acessa Discord, banco de dados ou dados de usuários.
const message = document.querySelector('.ticket p');
const action = document.querySelector('.ticket button');
const states = [
  [message.textContent, action.textContent],
  ...(document.documentElement.lang === 'en' ? [
    ['Private channel created. Waiting for a team member.', 'Take ticket'],
    ['You’re now assigned to this ticket.', 'Close ticket'],
    ['Ticket closed. The channel is no longer active.', 'Start over']
  ] : [
    ['Canal privado criado. Aguardando um atendente.', 'Assumir ticket'],
    ['Você assumiu o atendimento deste ticket.', 'Fechar ticket'],
    ['Ticket encerrado. O canal foi fechado.', 'Recomeçar']
  ])
];
let step = 0;
action.hidden = false;
action.addEventListener('click', () => {
  step = (step + 1) % states.length;
  [message.textContent, action.textContent] = states[step];
});
