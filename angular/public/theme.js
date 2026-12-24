// Apply the light/dark choice made in the site header, before the page is painted.
(function () {
  try {
    var theme = localStorage.getItem('site-theme');
    if (theme !== 'dark' && theme !== 'light') return;
    var root = document.documentElement;
    // The application switches classes; static pages need the color scheme itself.
    if (root.hasAttribute('data-app')) root.classList.add('theme-' + theme);
    else root.style.colorScheme = theme;
  } catch (e) {
    // Storage is blocked: the system setting applies.
  }
})();
