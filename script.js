const printButton = document.querySelector('#printButton');
const themeButton = document.querySelector('#themeButton');

printButton.addEventListener('click', () => window.print());

themeButton.addEventListener('click', () => {
  const darkMode = document.body.classList.toggle('dark');
  themeButton.setAttribute('aria-pressed', String(darkMode));
  themeButton.textContent = darkMode ? 'Switch to light' : 'Switch theme';
});
