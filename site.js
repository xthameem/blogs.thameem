(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const toggle = document.getElementById('themeToggle');
  const stored = localStorage.getItem('theme') || 'dark';
  if (stored === 'light') document.documentElement.classList.add('light');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const isLight = document.documentElement.classList.toggle('light');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
  }
})();


