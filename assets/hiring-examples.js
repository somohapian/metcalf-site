(() => {
  const nav = document.querySelector('.hiring-examples');
  if (!nav) return;

  const fallback = nav.querySelector('details');
  const current = fallback.querySelector('a[aria-current="page"]');
  if (!current) return;

  const links = Array.from(fallback.querySelectorAll('a[href]'));
  const control = document.createElement('label');
  control.className = 'example-control';
  const prompt = document.createElement('span');
  prompt.className = 'example-prompt';
  prompt.textContent = fallback.querySelector('.example-prompt').textContent;
  const select = document.createElement('select');
  select.setAttribute('aria-description', 'Choosing a role opens its guide.');
  for (const link of links) {
    const option = document.createElement('option');
    option.textContent = link.textContent;
    option.value = link.getAttribute('href');
    option.defaultSelected = link === current;
    select.appendChild(option);
  }

  function restoreRole() {
    select.value = current.getAttribute('href');
  }
  select.addEventListener('change', () => {
    const destination = links[select.selectedIndex];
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
