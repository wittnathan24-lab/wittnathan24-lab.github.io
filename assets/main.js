(() => {
  'use strict';

  const root = document.documentElement;
  const fr = root.lang === 'fr';
  const select = selector => document.querySelector(selector);
  const header = select('.site-header');
  const links = [...document.querySelectorAll('.desktop-nav a, .contact-nav')];
  const sections = links.map(link => select(link.hash));
  const languageLink = select('.language-switch a:not([aria-current])');
  const menuButton = select('.menu-toggle');
  const menu = select('#mobile-nav');

  // Directory links also work when the downloaded site is opened offline.
  if (location.protocol === 'file:') {
    document.querySelectorAll('.language-switch a').forEach(link => {
      link.href = new URL('index.html', link.href);
    });
  }

  function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  }

  menuButton.addEventListener('click', () => setMenu(menu.hidden));
  document.addEventListener('click', event => {
    if (!menu.hidden && !menuButton.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) {
      setMenu(false);
      menuButton.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!menu.hidden && !menu.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
  });
  matchMedia('(min-width: 901px)').addEventListener('change', () => setMenu(false));

  // Switching language keeps the section currently in view.
  let currentSection = -1;
  function syncNavigation() {
    let active = 0;
    const threshold = Math.max(header.offsetHeight + 4, window.innerHeight * .35);
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= threshold) active = index;
    });
    if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) active = sections.length - 1;
    if (active === currentSection) return;
    currentSection = active;
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    languageLink.hash = active > 0 ? links[active].hash : '';
  }
  window.addEventListener('scroll', syncNavigation, { passive: true });
  window.addEventListener('resize', syncNavigation);
  syncNavigation();

  const motion = select('#motion-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function setMotion(enabled) {
    root.classList.toggle('motion-on', enabled);
    root.classList.toggle('motion-off', !enabled);
    motion.setAttribute('aria-pressed', String(enabled));
    motion.title = fr ? (enabled ? 'Mettre en pause' : 'Animer le paysage')
                      : (enabled ? 'Pause animation' : 'Animate landscape');
  }
  let saved = null;
  try { saved = sessionStorage.getItem('nw-motion'); } catch { /* Optional preference */ }
  setMotion(!reduced.matches && saved !== 'false');
  motion.hidden = false;
  reduced.addEventListener('change', () => setMotion(!reduced.matches));
  motion.addEventListener('click', () => {
    const enabled = !root.classList.contains('motion-on');
    setMotion(enabled);
    try { sessionStorage.setItem('nw-motion', String(enabled)); } catch { /* Private browsing */ }
  });

  const cards = [...document.querySelectorAll('.project-card')];
  const filters = document.querySelectorAll('[data-filter]');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const filter = button.dataset.filter;
    let count = 0;
    for (const card of cards) {
      card.hidden = filter === 'private' ? !card.dataset.private :
        filter !== 'all' && card.dataset.category !== filter;
      if (!card.hidden) count++;
    }
    select('#filter-status').textContent = count + (fr ? ' projets affichés.' : ' projects shown.');
    syncNavigation();
  }));

  const dialog = select('#project-dialog');
  function node(tag, text) {
    const element = document.createElement(tag);
    element.textContent = text;
    return element;
  }
  function projectSection({title, text, items}) {
    const section = document.createElement('section');
    section.append(node('h3', title));
    if (text) section.append(node('p', text));
    if (items) {
      const list = document.createElement('ul');
      list.append(...items.map(item => node('li', item)));
      section.append(list);
    }
    return section;
  }
  function openProject(project) {
    select('#dialog-title').textContent = project.title;
    select('#dialog-eyebrow').textContent = project.label;
    select('#dialog-intro').textContent = project.intro;
    select('#dialog-tags').replaceChildren(...project.tags.map(tag => node('span', tag)));
    select('#dialog-sections').replaceChildren(...project.sections.map(projectSection));
    const source = select('#dialog-source');
    source.href = project.url;
    source.target = project.private ? '_self' : '_blank';
    source.querySelector('span').textContent = project.private ?
      (fr ? 'Échanger sur ce projet' : 'Discuss this project') :
      (fr ? 'Voir le code sur GitHub' : 'View source on GitHub');
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  document.querySelectorAll('[data-open-project]').forEach(button => {
    button.addEventListener('click', () => openProject(projectData[button.dataset.openProject]));
  });
  select('#close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });

  const copy = select('#copy-email');
  const address = select('.email-row a');
  const status = select('#copy-status');
  let timer;
  copy.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      copy.classList.add('copied');
      status.textContent = fr ? 'Adresse copiée' : 'Email copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = fr ? 'Adresse sélectionnée, prête à copier' : 'Email selected, ready to copy';
    }
    timer = setTimeout(() => {
      status.textContent = '';
      copy.classList.remove('copied');
    }, 3500);
  });
  select('#year').textContent = new Date().getFullYear();
})();
