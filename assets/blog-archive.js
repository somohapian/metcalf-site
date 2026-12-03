// The server supplies working details and crawlable links even without this enhancement.
(() => {
  const archive = document.querySelector('.blog-archive');
  if (!archive) return;
  const periods = archive.querySelectorAll(':scope > details');
  const controls = document.createElement('div');
  controls.className = 'archive-controls';
  controls.append(archive.querySelector('.archive-label'));
  const panels = document.createDocumentFragment();
  let active;

  for (const [index, period] of periods.entries()) {
    const summary = period.querySelector('summary');
    const button = document.createElement('button');
    const panel = document.createElement('div');
    button.type = 'button';
    button.className = 'archive-toggle';
    button.textContent = summary.querySelector('span').textContent;
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', button.textContent + ', ' + summary.querySelector('small').textContent);
    panel.id = 'archive-period-' + index;
    panel.className = 'archive-panel';
    panel.hidden = true;
    button.setAttribute('aria-controls', panel.id);
    button.addEventListener('click', () => {
      const opening = panel.hidden;
      if (active) {
        active.button.setAttribute('aria-expanded', 'false');
        active.panel.hidden = true;
      }
      active = opening ? {button, panel} : null;
      panel.hidden = !opening;
      button.setAttribute('aria-expanded', String(opening));
    });
    summary.remove();
    panel.append(...period.childNodes);
    controls.append(button);
    panels.append(panel);
  }
  archive.replaceChildren(controls, panels);
})();
