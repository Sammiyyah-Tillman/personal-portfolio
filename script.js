const themeToggle = document.querySelecctor('#theme-toggle');
themeToggle.addEventListener('click',() => {
  const isDark = document.body.classList.toggle('darl-mode');
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.textContent = isDark ? 'Toggle Light Mode' : 'Toggle Dark Mode';
});
