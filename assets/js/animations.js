/**
 * Общие анимации: progress, parallax, scroll spy, count-up, reveal.
 */
window.InteriorAnimations = (function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function countUp(el, end, opts) {
    if (!el) return;
    opts = opts || {};
    var duration = opts.duration || 700;
    var start = typeof opts.start === 'number' ? opts.start : 0;
    var suffix = opts.suffix || '';
    var prefix = opts.prefix || '';
    var formatter = opts.formatter;

    if (reduced) {
      el.textContent = prefix + (formatter ? formatter(end) : end) + suffix;
      return;
    }

    var startTime = null;
    el.classList.add('count-highlight');

    function frame(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(start + (end - start) * eased);
      el.textContent = prefix + (formatter ? formatter(current) : current) + suffix;
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        setTimeout(function () {
          el.classList.remove('count-highlight');
        }, 300);
      }
    }

    requestAnimationFrame(frame);
  }

  function initScrollProgress() {
    var bar = document.getElementById('scrollProgress');
    if (!bar) return;

    function update() {
      var scrollTop = window.scrollY;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = pct + '%';
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initHeaderShrink() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initScrollSpy() {
    var links = document.querySelectorAll('.nav-links a[href^="#"]');
    if (!links.length) return;

    var sections = [];
    links.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var section = document.getElementById(id);
      if (section) sections.push({ id: id, el: section, link: link });
    });

    if (!sections.length) return;

    function setActive(id) {
      links.forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
      });
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach(function (s) {
      observer.observe(s.el);
    });
  }

  function initParallax() {
    var layers = document.querySelectorAll('.blur, .bg-grid');
    if (!layers.length) return;

    layers.forEach(function (el) {
      el.classList.add('parallax-layer');
    });

    var mouseX = 0;
    var mouseY = 0;
    var scrollY = 0;

    document.addEventListener('mousemove', function (e) {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    window.addEventListener('scroll', function () {
      scrollY = window.scrollY;
    }, { passive: true });

    function tick() {
      layers.forEach(function (el, i) {
        var depth = (i + 1) * 0.015;
        var sx = scrollY * depth * 0.08;
        var mx = mouseX * (8 + i * 4);
        var my = mouseY * (6 + i * 3);
        el.style.transform = 'translate3d(' + mx + 'px, ' + (-sx + my) + 'px, 0)';
      });
      requestAnimationFrame(tick);
    }

    tick();
  }

  function initHeroCascade() {
    var items = document.querySelectorAll('.hero-cascade');
    if (!items.length) return;

    if (reduced) {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    items.forEach(function (el, i) {
      setTimeout(function () {
        el.classList.add('is-visible');
      }, 80 + i * 90);
    });
  }

  function initReveal() {
    var els = document.querySelectorAll('.reveal:not(.hero-cascade)');
    if (!els.length) return;

    if (reduced) {
      els.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            var line = entry.target.querySelector('.section-line span');
            if (line) line.parentElement.classList.add('is-drawn');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach(function (el) {
      observer.observe(el);
    });

    document.querySelectorAll('.section-header .section-line').forEach(function (line) {
      var header = line.closest('.section-header');
      if (header && !header.classList.contains('reveal')) {
        var lineObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              line.classList.add('is-drawn');
              lineObserver.unobserve(entry.target);
            }
          });
        }, { threshold: 0.5 });
        lineObserver.observe(header);
      }
    });
  }

  function initConceptStagger() {
    var cards = document.querySelectorAll('.concept-card.reveal-stagger');
    if (!cards.length) return;

    if (reduced) {
      cards.forEach(function (c) {
        c.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var grid = entry.target;
          var items = grid.querySelectorAll('.concept-card.reveal-stagger');
          items.forEach(function (card, i) {
            setTimeout(function () {
              card.classList.add('is-visible');
            }, i * 140);
          });
          observer.unobserve(grid);
        });
      },
      { threshold: 0.15 }
    );

    var grid = document.querySelector('.concepts-grid');
    if (grid) observer.observe(grid);
  }

  function initStatCountUp() {
    var stats = document.querySelectorAll('[data-count]');
    if (!stats.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var end = parseInt(el.getAttribute('data-count'), 10);
          var suffix = el.getAttribute('data-suffix') || '';
          countUp(el, end, { suffix: suffix, duration: 900 });
          observer.unobserve(el);
        });
      },
      { threshold: 0.6 }
    );

    stats.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initPage(options) {
    options = options || {};
    initReveal();

    if (reduced) {
      document.querySelectorAll('.hero-cascade, .concept-card, .section-line span').forEach(function (el) {
        el.classList.add('is-visible');
        if (el.classList && el.classList.contains('section-line')) {
          el.classList.add('is-drawn');
        }
      });
      document.querySelectorAll('.section-line').forEach(function (l) {
        l.classList.add('is-drawn');
      });
      return;
    }

    initScrollProgress();
    initParallax();

    if (options.headerShrink) initHeaderShrink();
    if (options.scrollSpy) initScrollSpy();
    if (options.heroCascade) initHeroCascade();
    if (options.conceptStagger) initConceptStagger();
    if (options.statCount) initStatCountUp();
  }

  return {
    countUp: countUp,
    initPage: initPage,
    prefersReduced: function () {
      return reduced;
    }
  };
})();
