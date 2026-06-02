/**
 * Генератор интерьерных концепций (демо-режим без внешнего API).
 */
(function () {
  const STORAGE_KEY = 'interior-last-form';
  const PALETTES = {
    default: ['#EAE1D6', '#C8B6A6', '#8C7B6B', '#2B2B2B'],
    japandi: ['#F4F0E8', '#C9B8A8', '#6B5E52', '#2A2926'],
    loft: ['#D4D4D4', '#8A8A8A', '#4A4A4A', '#1A1A1A'],
    luxury: ['#F5F0E6', '#C4A574', '#5C4A3A', '#0D0D0D'],
    scandi: ['#FFFFFF', '#E8E4DE', '#B8B0A4', '#3D3D3D']
  };

  const STYLE_HINTS = {
    'Минимализм': 'чистые линии, скрытое хранение, минимум декора',
    Japandi: 'натуральное дерево, спокойствие, баланс японского и сканди',
    'Скандинавский': 'светлые стены, текстиль, уют и функциональность',
    'Современная классика': 'симметрия, лепнина, благородные материалы',
    'Лофт': 'кирпич, металл, открытые коммуникации, высокие потолки',
    'Luxury Modern': 'камень, бархат, акцентное освещение, премиальные фактуры'
  };

  const ROOM_TIPS = {
    'Гостиная': 'зонирование отдыха и приёма гостей',
    'Спальня': 'приглушённый свет и спокойная палитра',
    'Кухня': 'эргономика и износостойкие поверхности',
    'Ванная': 'влагостойкие материалы и зеркала с подсветкой',
    'Кабинет': 'фокус на рабочей зоне и акустике',
    'Детская': 'безопасные материалы и гибкое хранение'
  };

  var generateBtn, loader, resultSection, moodInput, toast, paletteEl;

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    generateBtn = document.getElementById('generateBtn');
    loader = document.getElementById('loader');
    resultSection = document.getElementById('resultSection');
    moodInput = document.getElementById('mood');
    toast = document.getElementById('toast');
    paletteEl = document.getElementById('palette');

    restoreForm();
    applyUrlParams();
    generateBtn.addEventListener('click', generateConcept);

    var copyBtn = document.getElementById('copyBtn');
    var resetBtn = document.getElementById('resetBtn');
    if (copyBtn) copyBtn.addEventListener('click', copyConcept);
    if (resetBtn) resetBtn.addEventListener('click', resetForm);
  }

  function getFormData() {
    return {
      roomType: document.getElementById('roomType').value,
      styleType: document.getElementById('styleType').value,
      budget: document.getElementById('budget').value,
      colors: document.getElementById('colors').value.trim(),
      mood: document.getElementById('mood').value.trim()
    };
  }

  function saveForm(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) { /* ignore */ }
  }

  function restoreForm() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var data = JSON.parse(raw);
      if (data.roomType) document.getElementById('roomType').value = data.roomType;
      if (data.styleType) document.getElementById('styleType').value = data.styleType;
      if (data.budget) document.getElementById('budget').value = data.budget;
      if (data.colors) document.getElementById('colors').value = data.colors;
      if (data.mood) document.getElementById('mood').value = data.mood;
    } catch (e) { /* ignore */ }
  }

  /** Предзаполнение из ссылок «Создать похожую» на лендинге */
  function applyUrlParams() {
    var params = new URLSearchParams(window.location.search);
    var room = params.get('room');
    var style = params.get('style');
    var roomSelect = document.getElementById('roomType');
    var styleSelect = document.getElementById('styleType');

    if (room) {
      for (var i = 0; i < roomSelect.options.length; i++) {
        if (roomSelect.options[i].value === room) {
          roomSelect.selectedIndex = i;
          break;
        }
      }
    }

    if (style) {
      for (var j = 0; j < styleSelect.options.length; j++) {
        if (styleSelect.options[j].value === style) {
          styleSelect.selectedIndex = j;
          break;
        }
      }
    }
  }

  function validateForm(data) {
    moodInput.classList.remove('invalid');
    if (!data.mood) {
      moodInput.classList.add('invalid');
      moodInput.focus();
      showToast('Опишите атмосферу пространства — это ключ к концепции');
      return false;
    }
    return true;
  }

  function pickPalette(styleType) {
    if (styleType === 'Japandi') return PALETTES.japandi;
    if (styleType === 'Лофт') return PALETTES.loft;
    if (styleType === 'Luxury Modern') return PALETTES.luxury;
    if (styleType === 'Скандинавский') return PALETTES.scandi;
    return PALETTES.default;
  }

  function renderPalette(colors) {
    paletteEl.innerHTML = '';
    colors.forEach(function (hex, i) {
      var swatch = document.createElement('div');
      swatch.className = 'color-swatch swatch-pop';
      swatch.style.background = hex;
      swatch.style.animationDelay = (i * 0.09) + 's';
      swatch.title = hex;
      paletteEl.appendChild(swatch);
    });
  }

  function animateResultBlocks() {
    var blocks = resultSection.querySelectorAll('.result-block');
    blocks.forEach(function (block) {
      block.classList.remove('is-visible');
    });

    blocks.forEach(function (block, i) {
      setTimeout(function () {
        block.classList.add('is-visible');
      }, 100 + i * 130);
    });

    var card = resultSection.querySelector('.glass-card');
    if (card) {
      card.classList.remove('success-glow');
      void card.offsetWidth;
      card.classList.add('success-glow');
    }
  }

  function generateConcept() {
    var data = getFormData();
    if (!validateForm(data)) return;

    saveForm(data);
    generateBtn.disabled = true;
    loader.classList.add('active');
    resultSection.classList.remove('active');
    resultSection.querySelectorAll('.result-block').forEach(function (b) {
      b.classList.remove('is-visible');
    });

    setTimeout(function () {
      loader.classList.remove('active');
      generateBtn.disabled = false;
      resultSection.classList.add('active');

      var styleHint = STYLE_HINTS[data.styleType] || 'акцент на гармонию и комфорт';
      var roomTip = ROOM_TIPS[data.roomType] || 'функциональная планировка';
      var moodText = data.mood;

      document.getElementById('conceptTitle').textContent =
        data.styleType + ' для пространства «' + data.roomType + '»';

      document.getElementById('conceptDescription').innerHTML =
        'Интерьер в стиле <strong>' + data.styleType + '</strong> ' +
        'с атмосферой: <strong>' + moodText + '</strong>. ' +
        styleHint + '. Учтите особенности помещения: ' + roomTip + '.';

      document.getElementById('conceptPalette').innerHTML =
        'Основная палитра: <strong>' +
        (data.colors || 'молочный, бежевый, графитовый') +
        '</strong>. Рекомендуем натуральные оттенки, матовые текстуры и мягкие контрасты.';

      renderPalette(pickPalette(data.styleType));

      document.getElementById('conceptFurniture').innerHTML =
        'Мебель с чистыми линиями для <strong>' + data.roomType + '</strong>: ' +
        'мягкий текстиль, дизайнерское кресло, скрытые системы хранения, ' +
        'журнальный столик из натуральных материалов и акцентный декор.';

      document.getElementById('conceptMaterials').innerHTML =
        'Дерево, декоративная штукатурка, микроцемент, лён, стекло, ' +
        'матовый металл и камень — в духе стиля «' + data.styleType + '».';

      document.getElementById('conceptLighting').innerHTML =
        'Многоуровневое освещение: встроенный потолочный свет, локальная подсветка, ' +
        'тёплые LED-ленты, бра и акцентные подвесы для атмосферы «' + moodText + '».';

      document.getElementById('conceptAdvice').innerHTML =
        'Бюджет: <strong>' + data.budget + '</strong>. ' +
        'Акцент на визуально дорогих материалах, воздухе в пространстве и освещении — ' +
        'премиальность без перегруза деталями.';

      animateResultBlocks();
      resultSection.scrollIntoView({ behavior: 'smooth' });
    }, 1500);
  }

  function getConceptPlainText() {
    var blocks = resultSection.querySelectorAll('.result-block');
    var lines = [document.getElementById('conceptTitle').textContent, ''];
    blocks.forEach(function (block) {
      var h = block.querySelector('h3');
      var p = block.querySelector('p');
      if (h && p) {
        lines.push(h.textContent);
        lines.push(p.textContent.replace(/\s+/g, ' ').trim());
        lines.push('');
      }
    });
    return lines.join('\n');
  }

  function copyConcept() {
    if (!resultSection.classList.contains('active')) {
      showToast('Сначала сгенерируйте концепцию');
      return;
    }
    var text = getConceptPlainText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast('Концепция скопирована в буфер обмена');
      });
    } else {
      showToast('Копирование недоступно в этом браузере');
    }
  }

  function resetForm() {
    document.getElementById('roomType').selectedIndex = 0;
    document.getElementById('styleType').selectedIndex = 0;
    document.getElementById('budget').selectedIndex = 0;
    document.getElementById('colors').value = '';
    document.getElementById('mood').value = '';
    moodInput.classList.remove('invalid');
    resultSection.classList.remove('active');
    localStorage.removeItem(STORAGE_KEY);
    showToast('Форма очищена');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toast.classList.remove('visible');
    }, 2800);
  }
})();
