(() => {
  const nav = document.querySelector('.hiring-examples');
  if (!nav) return;

  const fallback = nav.querySelector('details');
  const current = fallback.querySelector('a[aria-current="page"]');

  const links = Array.from(fallback.querySelectorAll('a[href]'));
  const control = document.createElement('label');
  control.className = 'example-control';
  const prompt = document.createElement('span');
  prompt.className = 'example-prompt';
  prompt.textContent = fallback.querySelector('.example-prompt').textContent;
  const select = document.createElement('select');
  select.setAttribute('aria-description', 'Choosing a role opens its guide.');
  if (!current) {
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = fallback.querySelector('summary strong').textContent;
    placeholder.disabled = true;
    placeholder.defaultSelected = true;
    select.appendChild(placeholder);
  }
  for (const link of links) {
    const option = document.createElement('option');
    option.textContent = link.textContent;
    option.value = link.getAttribute('href');
    option.defaultSelected = link === current;
    select.appendChild(option);
  }

  function restoreRole() {
    select.value = current ? current.getAttribute('href') : '';
  }
  select.addEventListener('change', () => {
    const destination = links.find(link => link.getAttribute('href') === select.value);
    // The cached page must still show its own role on Back. Follow the original
    // link so normal navigation, history and site click measurement stay intact.
    restoreRole();
    if (destination && destination !== current) destination.click();
  });
  window.addEventListener('pageshow', restoreRole);
  control.append(prompt, select);
  nav.appendChild(control);
  restoreRole();
  fallback.hidden = true;
})();
