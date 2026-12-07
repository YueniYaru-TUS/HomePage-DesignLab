(() => {
  const menu = document.querySelector('.mobile-menu');
  const trigger = menu.querySelector('summary');
  const narrow = matchMedia('(max-width: 660px)');

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    trigger.focus();
  });

  document.addEventListener('click', (event) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });

  narrow.addEventListener('change', () => {
    if (!narrow.matches) menu.open = false;
  });
})();
