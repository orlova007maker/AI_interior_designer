/**
 * Interactive Bento Gallery — vanilla JS (порт React-компонента).
 */
(function () {
  var MEDIA_ITEMS = [
    {
      id: 1,
      type: 'image',
      title: 'Emerald & Oak',
      desc: 'Глубокий зелёный, натуральное дерево, латунь и многоуровневый свет.',
      url: 'assets/images/concept-bedroom.jpg',
      span: 'bento-span-tall',
      room: 'Спальня',
      style: 'Luxury Modern',
      link: 'app.html?room=Спальня&style=Luxury+Modern'
    },
    {
      id: 2,
      type: 'image',
      title: 'Marble Line',
      desc: 'Рифлёные панели, мраморная столешница, зеркальный фартук.',
      url: 'assets/images/concept-kitchen.jpg',
      span: 'bento-span-wide',
      room: 'Кухня',
      style: 'Современная классика',
      link: 'app.html?room=Кухня&style=Современная+классика'
    },
    {
      id: 3,
      type: 'image',
      title: 'Quiet Entry',
      desc: 'Рифлёный шкаф, канальная обивка, скрытая LED-подсветка.',
      url: 'assets/images/concept-hallway.jpg',
      span: 'bento-span-md',
      room: 'Прихожая',
      style: 'Минимализм',
      link: 'app.html?room=Гостиная&style=Минимализм'
    },
    {
      id: 4,
      type: 'image',
      title: 'Spa Teal',
      desc: 'Шеврон из бирюзы, деревянная тумба, камень и матовый чёрный.',
      url: 'assets/images/concept-bathroom.jpg',
      span: 'bento-span-lg',
      room: 'Ванная',
      style: 'Japandi',
      link: 'app.html?room=Ванная&style=Japandi'
    },
    {
      id: 5,
      type: 'image',
      title: 'Warm Living',
      desc: 'Мягкий текстиль, нейтральная база и акцентное освещение.',
      url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80',
      span: 'bento-span-md',
      room: 'Гостиная',
      style: 'Скандинавский',
      link: 'app.html?room=Гостиная&style=Скандинавский'
    },
    {
      id: 6,
      type: 'image',
      title: 'Calm Retreat',
      desc: 'Спокойная палитра, натуральные материалы, минимум визуального шума.',
      url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=80',
      span: 'bento-span-wide',
      room: 'Спальня',
      style: 'Japandi',
      link: 'app.html?room=Спальня&style=Japandi'
    },
    {
      id: 7,
      type: 'image',
      title: 'Loft Industrial',
      desc: 'Кирпич, металл, высокие потолки и контрастные акценты.',
      url: 'https://images.unsplash.com/photo-1560448204-e02f11c2d0be?w=900&q=80',
      span: 'bento-span-sm',
      room: 'Гостиная',
      style: 'Лофт',
      link: 'app.html?room=Гостиная&style=Лофт'
    },
    {
      id: 8,
      type: 'image',
      title: 'Nordic Light',
      desc: 'Светлые стены, дерево, текстиль и много естественного света.',
      url: 'https://images.unsplash.com/photo-1618221195710-e788270bae58?w=900&q=80',
      span: 'bento-span-md',
      room: 'Спальня',
      style: 'Скандинавский',
      link: 'app.html?room=Спальня&style=Скандинавский'
    },
    {
      id: 9,
      type: 'image',
      title: 'Study Focus',
      desc: 'Рабочая зона, акустика, встроенное хранение и тёплый свет.',
      url: 'https://images.unsplash.com/photo-1524758637874-983eb758598b?w=900&q=80',
      span: 'bento-span-sm',
      room: 'Кабинет',
      style: 'Минимализм',
      link: 'app.html?room=Кабинет&style=Минимализм'
    },
    {
      id: 10,
      type: 'image',
      title: 'Soft Nursery',
      desc: 'Безопасные материалы, мягкие оттенки и гибкие зоны хранения.',
      url: 'https://images.unsplash.com/photo-1615875227912-75e848d6d42a?w=900&q=80',
      span: 'bento-span-wide',
      room: 'Детская',
      style: 'Скандинавский',
      link: 'app.html?room=Детская&style=Скандинавский'
    },
    {
      id: 11,
      type: 'image',
      title: 'Classic Dining',
      desc: 'Симметрия, лепнина, благородные материалы и приглушённый свет.',
      url: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?w=900&q=80',
      span: 'bento-span-md',
      room: 'Кухня',
      style: 'Современная классика',
      link: 'app.html?room=Кухня&style=Современная+классика'
    },
    {
      id: 12,
      type: 'image',
      title: 'Open Kitchen',
      desc: 'Открытая планировка, каменные поверхности, акцентная подсветка.',
      url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80',
      span: 'bento-span-lg',
      room: 'Кухня',
      style: 'Luxury Modern',
      link: 'app.html?room=Кухня&style=Luxury+Modern'
    },
    {
      id: 13,
      type: 'image',
      title: 'Urban Lounge',
      desc: 'Зонирование отдыха, дизайнерский свет и премиальные фактуры.',
      url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80',
      span: 'bento-span-sm',
      room: 'Гостиная',
      style: 'Luxury Modern',
      link: 'app.html?room=Гостиная&style=Luxury+Modern'
    },
    {
      id: 14,
      type: 'image',
      title: 'Zen Corner',
      desc: 'Japandi-уголок: дерево, лён, спокойные тона и тактильный декор.',
      url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80',
      span: 'bento-span-tall',
      room: 'Гостиная',
      style: 'Japandi',
      link: 'app.html?room=Гостиная&style=Japandi'
    }
  ];

  var items = MEDIA_ITEMS.slice();
  var selectedId = null;
  var dragState = null;
  var dockDrag = null;

  var gridEl, modalEl, modalImg, modalTitle, modalDesc, modalLink, dockEl;

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    gridEl = document.getElementById('bentoGrid');
    modalEl = document.getElementById('bentoModal');
    if (!gridEl || !modalEl) return;

    modalImg = document.getElementById('bentoModalImg');
    modalTitle = document.getElementById('bentoModalTitle');
    modalDesc = document.getElementById('bentoModalDesc');
    modalLink = document.getElementById('bentoModalLink');
    dockEl = document.getElementById('bentoDock');

    document.getElementById('bentoModalClose').addEventListener('click', closeModal);
    modalEl.addEventListener('click', function (e) {
      if (e.target === modalEl) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });

    initDockDrag();
    renderGrid();
    renderDock();
  }

  function renderGrid() {
    gridEl.innerHTML = '';

    items.forEach(function (item, index) {
      var el = document.createElement('article');
      el.className = 'bento-item ' + item.span;
      el.dataset.id = String(item.id);
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', item.title + ' — ' + item.room);

      el.innerHTML =
        '<img src="' + item.url + '" alt="' + escapeHtml(item.title) + '" loading="lazy" decoding="async">' +
        '<div class="bento-item__overlay">' +
          '<span class="bento-item__room">' + escapeHtml(item.room) + '</span>' +
          '<h3 class="bento-item__title">' + escapeHtml(item.title) + '</h3>' +
          '<p class="bento-item__desc">' + escapeHtml(item.desc) + '</p>' +
        '</div>';

      el.addEventListener('click', function () {
        if (dragState && dragState.moved) return;
        openModal(item.id);
      });

      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(item.id);
        }
      });

      initItemDrag(el, index);
      gridEl.appendChild(el);
    });
  }

  function initItemDrag(el, index) {
    var startX = 0;
    var startY = 0;
    var moved = false;

    function onDown(e) {
      if (e.button !== undefined && e.button !== 0) return;
      dragState = { el: el, index: index, moved: false };
      startX = e.clientX || (e.touches && e.touches[0].clientX);
      startY = e.clientY || (e.touches && e.touches[0].clientY);
      el.classList.add('is-dragging');
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
      document.addEventListener('touchmove', onMove, { passive: false });
      document.addEventListener('touchend', onUp);
    }

    function onMove(e) {
      if (!dragState) return;
      var x = e.clientX || (e.touches && e.touches[0].clientX);
      var y = e.clientY || (e.touches && e.touches[0].clientY);
      var dx = x - startX;
      var dy = y - startY;

      if (Math.abs(dx) + Math.abs(dy) > 12) {
        moved = true;
        dragState.moved = true;
      }
    }

    function onUp(e) {
      if (!dragState) return;
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('touchend', onUp);
      el.classList.remove('is-dragging');

      if (moved) {
        var x = e.clientX || (e.changedTouches && e.changedTouches[0].clientX) || startX;
        var y = e.clientY || (e.changedTouches && e.changedTouches[0].clientY) || startY;
        var dist = (x - startX) + (y - startY);
        if (Math.abs(dist) > 50) {
          var newItems = items.slice();
          var dragged = newItems[index];
          var target = dist > 0
            ? Math.min(index + 1, items.length - 1)
            : Math.max(index - 1, 0);
          newItems.splice(index, 1);
          newItems.splice(target, 0, dragged);
          items = newItems;
          renderGrid();
          renderDock();
        }
      }

      dragState = null;
    }

    el.addEventListener('mousedown', onDown);
    el.addEventListener('touchstart', onDown, { passive: true });
  }

  function openModal(id) {
    var item = items.find(function (i) { return i.id === id; });
    if (!item) return;

    selectedId = id;
    modalImg.src = item.url;
    modalImg.alt = item.title;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc + ' · ' + item.style;
    modalLink.href = item.link;

    modalEl.classList.add('is-open');
    modalEl.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    dockEl.classList.add('is-visible');
    renderDock();

    if (typeof gsap !== 'undefined') {
      gsap.fromTo('.bento-modal__panel', { scale: 0.96, y: 20 }, { scale: 1, y: 0, duration: 0.45, ease: 'power3.out' });
    }
  }

  function closeModal() {
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('hidden', '');
    document.body.style.overflow = '';
    dockEl.classList.remove('is-visible');
    selectedId = null;
    renderDock();
  }

  function renderDock() {
    if (!dockEl) return;
    var inner = dockEl.querySelector('.bento-dock__inner');
    if (!inner) return;
    inner.innerHTML = '';

    items.forEach(function (item, index) {
      var thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.className = 'bento-dock__thumb' + (selectedId === item.id ? ' is-active' : '');
      thumb.style.setProperty('--dock-rotate', (index % 2 === 0 ? -12 : 12) + 'deg');
      thumb.setAttribute('aria-label', item.title);
      thumb.innerHTML = '<img src="' + item.url + '" alt="">';
      thumb.addEventListener('click', function (e) {
        e.stopPropagation();
        if (selectedId) openModal(item.id);
      });
      inner.appendChild(thumb);
    });
  }

  function initDockDrag() {
    var offsetX = 0;
    var offsetY = 0;
    var pointerStart = { x: 0, y: 0 };

    dockEl.addEventListener('mousedown', startDockDrag);
    dockEl.addEventListener('touchstart', startDockDrag, { passive: true });

    function startDockDrag(e) {
      if (e.target.closest('.bento-dock__thumb')) return;
      dockDrag = true;
      dockEl.classList.add('is-dragging');
      pointerStart.x = e.clientX || e.touches[0].clientX;
      pointerStart.y = e.clientY || e.touches[0].clientY;
      document.addEventListener('mousemove', moveDock);
      document.addEventListener('mouseup', endDockDrag);
      document.addEventListener('touchmove', moveDock, { passive: false });
      document.addEventListener('touchend', endDockDrag);
    }

    function moveDock(e) {
      if (!dockDrag) return;
      e.preventDefault();
      var x = e.clientX || e.touches[0].clientX;
      var y = e.clientY || e.touches[0].clientY;
      offsetX += x - pointerStart.x;
      offsetY += y - pointerStart.y;
      pointerStart.x = x;
      pointerStart.y = y;
      dockEl.style.transform = 'translate(calc(-50% + ' + offsetX + 'px), ' + offsetY + 'px)';
    }

    function endDockDrag() {
      dockDrag = false;
      dockEl.classList.remove('is-dragging');
      document.removeEventListener('mousemove', moveDock);
      document.removeEventListener('mouseup', endDockDrag);
      document.removeEventListener('touchmove', moveDock);
      document.removeEventListener('touchend', endDockDrag);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
})();
