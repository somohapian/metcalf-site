(() => {
  const picker = document.querySelector('.hiring-examples details');
  if (!picker) return;

  function closeOutside(event) {
    if (picker.open && !picker.contains(event.target)) picker.open = false;
  }

  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  picker.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) {
      event.preventDefault();
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
})();
