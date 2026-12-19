// Executado antes do CSS para aplicar a preferência antes da primeira pintura.
(() => {
  const key = 'nykaze.portfolio.theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  const color = document.querySelector('meta[name="theme-color"]');
  const localFile = location.protocol === 'file:';
  const valid = value => value === 'light' || value === 'dark';
  let choice;
  let saved = false;

  try {
    const value = localStorage.getItem(key);
    if (valid(value)) {
      choice = value;
      saved = true;
    }
  } catch {
    // O navegador pode bloquear o armazenamento em arquivos locais.
  }

  // Alguns navegadores isolam o armazenamento de cada HTML aberto com file://.
  const incoming = new URL(location.href).searchParams.get('theme');
  if (valid(incoming) && (localFile || !saved)) save(incoming);

  function save(value) {
    choice = value;
    try {
      localStorage.setItem(key, value);
      saved = true;
    } catch {
      saved = false;
    }
  }

  function apply() {
    const theme = choice || (system.matches ? 'dark' : 'light');
    const dark = theme === 'dark';
    root.dataset.theme = theme;
    color.content = dark ? '#132231' : '#f8faf9';
    const toggle = document.querySelector('#theme');
    if (!toggle) return;
    toggle.setAttribute('aria-checked', String(dark));
    toggle.hidden = false;

    if (choice && (localFile || !saved)) {
      for (const link of document.querySelectorAll('.langs a')) {
        const url = new URL(link.href);
        url.searchParams.set('theme', choice);
        link.href = url.href;
      }
      const current = new URL(location.href);
      if (current.searchParams.get('theme') !== choice) {
        current.searchParams.set('theme', choice);
        try {
          history.replaceState(history.state, '', current);
        } catch {
          // A troca de tema continua funcionando mesmo sem acesso ao histórico.
        }
      }
    }
  }

  apply();
  system.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.querySelector('#theme').addEventListener('click', () => {
      save(root.dataset.theme === 'dark' ? 'light' : 'dark');
      apply();
    });
  });
})();
