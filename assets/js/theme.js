/**
 * Переключение светлой и тёмной темы.
 * Сохраняет выбор в localStorage.
 */
(function () {
  const THEME_KEY = 'interior-theme';

  window.InteriorTheme = {
    set: function (theme) {
      if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      localStorage.setItem(THEME_KEY, theme);
    },

    toggle: function () {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      this.set(isDark ? 'light' : 'dark');
    },

    initToggleButton: function () {
      var btn = document.getElementById('themeToggle');
      if (!btn) return;
      btn.addEventListener('click', function () {
        window.InteriorTheme.toggle();
      });
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    window.InteriorTheme.initToggleButton();
  });
})();
