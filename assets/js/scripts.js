var body = document.querySelector('body');
var menuTrigger = document.querySelector('#toggle-menu-main-mobile');
var menuContainer = document.querySelector('#menu-main-mobile');
var hamburgerIcon = document.querySelector('.hamburger');

// ── Mobile menu ─────────────────────────────────────────────
// While the menu is open, the page behind it is inert: keyboard and screen
// reader users stay in the menu and its header buttons.
if (menuTrigger !== null && menuContainer !== null && hamburgerIcon !== null) {
  var setMenu = function(open) {
    menuContainer.classList.toggle('open', open);
    hamburgerIcon.classList.toggle('is-active', open);
    body.classList.toggle('lock-scroll', open);
    hamburgerIcon.setAttribute('aria-expanded', String(open));
    document.querySelectorAll('.skip-link, .wrapper > *:not(.header)').forEach(function(el) {
      el.toggleAttribute('inert', open);
    });
  };
  var isMenuOpen = function() {
    return menuContainer.classList.contains('open');
  };

  menuTrigger.addEventListener('click', function() {
    var open = !isMenuOpen();
    setMenu(open);
    if (open) {
      var firstLink = menuContainer.querySelector('a');
      if (firstLink !== null) firstLink.focus();
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && isMenuOpen()) {
      setMenu(false);
      hamburgerIcon.focus();
    }
  });

  // The button is hidden on wide screens: never leave the menu open there
  window.addEventListener('resize', function() {
    if (isMenuOpen() && menuTrigger.offsetParent === null) setMenu(false);
  });

  // Back button: the browser may restore the page with the menu still open
  window.addEventListener('pageshow', function(e) {
    if (e.persisted && isMenuOpen()) setMenu(false);
  });
}

// ── Theme switcher (Light / Dark) ───────────────────────────
var themeToggle = document.querySelector('#theme-toggle');
if (themeToggle !== null) {
  themeToggle.addEventListener('click', function() {
    var currentTheme = document.documentElement.getAttribute('data-theme');
    var isDark = currentTheme === 'dark' || (!currentTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var targetTheme = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', targetTheme);
    localStorage.setItem('theme', targetTheme);
  });
}

