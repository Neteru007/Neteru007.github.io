// Apply the light/dark choice made in the site header, before the page is painted.
(function () {
  try {
    var theme = localStorage.getItem('site-theme');
    if (theme === 'dark' || theme === 'light')
      document.documentElement.classList.add('theme-' + theme);
  } catch (e) {
    // Storage is blocked: the system setting applies.
  }
})();
