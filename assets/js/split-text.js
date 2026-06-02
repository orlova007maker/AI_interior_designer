/**
 * SplitText для vanilla HTML — аналог React-компонента на GSAP.
 * Без платного плагина gsap/SplitText: символы и слова разбиваются вручную.
 */
window.InteriorSplitText = (function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var instances = new WeakMap();

  function parseOptions(el) {
    return {
      delay: parseFloat(el.getAttribute('data-split-delay') || '50'),
      duration: parseFloat(el.getAttribute('data-split-duration') || '1.25'),
      ease: el.getAttribute('data-split-ease') || 'power3.out',
      splitType: el.getAttribute('data-split-type') || 'chars',
      trigger: el.getAttribute('data-split-trigger') || 'scroll',
      threshold: parseFloat(el.getAttribute('data-split-threshold') || '0.1'),
      rootMargin: el.getAttribute('data-split-root-margin') || '-100px',
      from: { opacity: 0, y: 40 },
      to: { opacity: 1, y: 0 }
    };
  }

  function revert(el) {
    var stored = instances.get(el);
    if (!stored) return;

    if (stored.scrollTrigger) stored.scrollTrigger.kill();
    if (stored.tween) stored.tween.kill();

    var original = el.getAttribute('data-split-original');
    if (original) {
      el.innerHTML = decodeURIComponent(original);
      el.removeAttribute('data-split-original');
    }

    el.classList.remove('split-parent', 'is-split');
    instances.delete(el);
  }

  function splitWords(el) {
    if (!el.getAttribute('data-split-original')) {
      el.setAttribute('data-split-original', encodeURIComponent(el.innerHTML));
    }

    var targets = [];
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var textNodes = [];

    while (walker.nextNode()) {
      textNodes.push(walker.currentNode);
    }

    textNodes.forEach(function (node) {
      var text = node.textContent;
      if (!text.trim()) return;

      var parts = text.split(/(\s+)/);
      var frag = document.createDocumentFragment();

      parts.forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
          return;
        }
        var word = document.createElement('span');
        word.className = 'split-word';
        word.textContent = part;
        frag.appendChild(word);
        targets.push(word);
      });

      node.parentNode.replaceChild(frag, node);
    });

    return targets;
  }

  function splitChars(el) {
    if (!el.getAttribute('data-split-original')) {
      el.setAttribute('data-split-original', encodeURIComponent(el.innerHTML));
    }

    var targets = [];
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var textNodes = [];

    while (walker.nextNode()) {
      textNodes.push(walker.currentNode);
    }

    textNodes.forEach(function (node) {
      var text = node.textContent;
      var frag = document.createDocumentFragment();
      var wordGroup = null;
      var wordInner = null;

      function flushWord() {
        if (wordGroup && wordInner) {
          wordGroup.appendChild(wordInner);
          frag.appendChild(wordGroup);
          wordGroup = null;
          wordInner = null;
        }
      }

      for (var i = 0; i < text.length; i++) {
        var ch = text[i];
        if (ch === '\n') continue;

        if (ch === ' ') {
          flushWord();
          var space = document.createElement('span');
          space.className = 'split-char split-char-space';
          space.innerHTML = '&nbsp;';
          frag.appendChild(space);
          targets.push(space);
          continue;
        }

        if (!wordGroup) {
          wordGroup = document.createElement('span');
          wordGroup.className = 'split-word-group';
          wordInner = document.createDocumentFragment();
        }

        var span = document.createElement('span');
        span.className = 'split-char';
        span.textContent = ch;
        wordInner.appendChild(span);
        targets.push(span);
      }

      flushWord();
      node.parentNode.replaceChild(frag, node);
    });

    return targets;
  }

  function getTargets(el, splitType) {
    if (splitType.indexOf('chars') !== -1) return splitChars(el);
    if (splitType.indexOf('words') !== -1) return splitWords(el);
    return splitChars(el);
  }

  function buildScrollStart(threshold, rootMargin) {
    var startPct = (1 - threshold) * 100;
    var marginMatch = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(rootMargin);
    var marginValue = marginMatch ? parseFloat(marginMatch[1]) : 0;
    var marginUnit = marginMatch ? marginMatch[2] || 'px' : 'px';
    var sign = marginValue === 0
      ? ''
      : marginValue < 0
        ? '-=' + Math.abs(marginValue) + marginUnit
        : '+=' + marginValue + marginUnit;
    return 'top ' + startPct + '%' + sign;
  }

  function animateElement(el, customOptions) {
    if (typeof gsap === 'undefined') return;

    revert(el);

    var opts = Object.assign(parseOptions(el), customOptions || {});
    el.classList.add('split-parent');

    if (reduced) {
      el.classList.add('is-split');
      return;
    }

    function runSplit() {
      var targets = getTargets(el, opts.splitType);
      if (!targets.length) return;

      el.classList.add('is-split');
      gsap.set(targets, Object.assign({}, opts.from, { force3D: true }));

      var tweenConfig = Object.assign({}, opts.to, {
        duration: opts.duration,
        ease: opts.ease,
        stagger: opts.delay / 1000,
        force3D: true,
        willChange: 'transform, opacity',
        onComplete: function () {
          el.classList.add('split-done');
          if (typeof opts.onComplete === 'function') opts.onComplete();
        }
      });

      var tween;
      var scrollTrigger;

      if (opts.trigger === 'load') {
        tween = gsap.to(targets, tweenConfig);
      } else {
        tweenConfig.scrollTrigger = {
          trigger: el,
          start: buildScrollStart(opts.threshold, opts.rootMargin),
          once: true,
          fastScrollEnd: true,
          anticipatePin: 0.4
        };
        tween = gsap.to(targets, tweenConfig);
        scrollTrigger = tween.scrollTrigger;
      }

      instances.set(el, { tween: tween, scrollTrigger: scrollTrigger });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(runSplit);
    } else {
      runSplit();
    }
  }

  function init(selector, customOptions) {
    if (typeof gsap === 'undefined') return;

    if (window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    var nodes = selector
      ? document.querySelectorAll(selector)
      : document.querySelectorAll('[data-split-text]');

    nodes.forEach(function (el) {
      animateElement(el, customOptions);
    });
  }

  return {
    init: init,
    animate: animateElement,
    revert: revert
  };
})();
