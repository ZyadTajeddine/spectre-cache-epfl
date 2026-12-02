(() => {
  const root = document.documentElement;
  const storageKey = 'spectre-theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = readPreference();

  function readPreference() {
    try {
      const value = localStorage.getItem(storageKey);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }

  function applyTheme() {
    const isDark = preference ? preference === 'dark' : systemTheme.matches;
    root.dataset.theme = isDark ? 'dark' : 'light';

    const button = document.querySelector('.theme-toggle');
    if (!button) return;

    const label = isDark ? 'Passer en mode clair' : 'Passer en mode sombre';
    button.setAttribute('aria-label', label);
    button.setAttribute('aria-pressed', String(isDark));
    button.querySelector('.theme-toggle-icon').textContent = isDark ? '☀' : '☾';
    button.querySelector('.theme-toggle-text').textContent = isDark ? 'Clair' : 'Sombre';
  }

  function toggleTheme() {
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(storageKey, preference);
    } catch {
      // The current page can still change theme.
    }
    applyTheme();
  }

  function setupNavigation() {
    const navigation = document.querySelector('nav');
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');
    if (!navigation || !toggle || !links) return;

    navigation.setAttribute('aria-label', 'Navigation principale');
    const labels = {
      'index.html': 'Accueil',
      'context.html': 'Contexte',
      'barriers.html': 'Protections',
      'results.html': 'Résultats',
      'report.html': 'Rapport'
    };
    for (const link of links.querySelectorAll('a')) {
      const label = labels[link.getAttribute('href')];
      if (label) link.textContent = label;
    }
    links.querySelector('a.active')?.setAttribute('aria-current', 'page');
    toggle.setAttribute('aria-controls', links.id);
    const updateExpanded = () => toggle.setAttribute('aria-expanded', String(links.classList.contains('open')));
    updateExpanded();
    new MutationObserver(updateExpanded).observe(links, {attributes: true, attributeFilter: ['class']});

    navigation.addEventListener('keydown', event => {
      if (event.key === 'Escape' && links.classList.contains('open')) {
        links.classList.remove('open');
        toggle.focus();
      }
    });
  }

  function setupResultsControls() {
    const switcher = document.querySelector('.results-page .switcher');
    if (!switcher) return;

    switcher.setAttribute('role', 'group');
    switcher.setAttribute('aria-label', 'Environnements expérimentaux');
    const buttons = Array.from(switcher.querySelectorAll('.switcher-btn'));
    function updatePressed() {
      for (const button of buttons) {
        const panel = document.getElementById(button.getAttribute('aria-controls'));
        button.setAttribute('aria-pressed', String(Boolean(panel?.classList.contains('active'))));
      }
    }

    for (const button of buttons) {
      button.setAttribute('aria-controls', button.id.replace(/^btn-/, 'panel-'));
    }
    updatePressed();
    const observer = new MutationObserver(updatePressed);
    for (const button of buttons) {
      observer.observe(button, {attributes: true, attributeFilter: ['class']});
    }

    for (const table of document.querySelectorAll('.results-page .rtable')) {
      const container = document.createElement('div');
      container.className = 'result-table-scroll';
      container.tabIndex = 0;
      container.setAttribute('role', 'region');
      const title = table.closest('.exp-block')?.querySelector('.exp-title')?.textContent;
      container.setAttribute('aria-label', title?.trim() || 'Tableau de résultats');
      table.before(container);
      container.append(table);
    }
  }

  window.toggleSpectreTheme = toggleTheme;
  applyTheme();
  systemTheme.addEventListener('change', applyTheme);

  document.addEventListener('DOMContentLoaded', () => {
    const navInner = document.querySelector('.nav-inner');
    if (navInner && !navInner.querySelector('.theme-toggle')) {
      const button = document.createElement('button');
      button.className = 'theme-toggle';
      button.type = 'button';
      button.innerHTML = '<span class="theme-toggle-icon" aria-hidden="true"></span><span class="theme-toggle-text"></span>';
      navInner.append(button);
    }

    const themeButton = document.querySelector('.theme-toggle');
    if (themeButton) {
      themeButton.removeAttribute('onclick');
      themeButton.addEventListener('click', toggleTheme);
    }
    const supervisor = Array.from(document.querySelectorAll('.hero-meta .meta-chip'))
      .find(chip => chip.textContent.includes('Thomas Bourgeat'));
    if (supervisor) supervisor.textContent = 'Prof. Thomas Bourgeat · VCA Lab, EPFL';

    applyTheme();
    setupNavigation();
    setupResultsControls();
  });
})();
