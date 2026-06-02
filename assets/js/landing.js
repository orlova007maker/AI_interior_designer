/**
 * Лендинг: прокрутка, калькулятор, анимации через InteriorAnimations.
 */
document.addEventListener('DOMContentLoaded', function () {
  InteriorAnimations.initPage({
    headerShrink: true,
    scrollSpy: true,
    heroCascade: true,
    conceptStagger: false,
    statCount: true
  });

  InteriorSplitText.init();

  initSmoothScroll();
  initCalculator();
});

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id.length < 2) return;

      var target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function initCalculator() {
  var areaEl = document.getElementById('calcArea');
  if (!areaEl) return;

  var ids = [
    'calcArea', 'calcObject', 'calcLevel', 'calcRooms',
    'calcDesign', 'calcReplan', 'calcSmart', 'calcFurniture', 'calcEngineering'
  ];

  var BASE_PER_SQM = {
    economy: 32000,
    comfort: 52000,
    premium: 92000
  };

  var OBJECT_MULT = {
    new: 0.92,
    secondary: 1,
    house: 1.12,
    commercial: 1.28
  };

  var EXTRA_PER_SQM = {
    design: 2200,
    replan: 1800,
    smart: 1500,
    furniture: 4500,
    engineering: 2800
  };

  var formatMoney = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0
  });

  var prevValues = {
    calcTotalSum: 0,
    calcWorks: 0,
    calcMaterials: 0,
    calcExtras: 0,
    calcPerSqm: 0
  };

  function moneyFormatter(n) {
    return formatMoney.format(n);
  }

  function animateMoney(id, value, suffix) {
    var el = document.getElementById(id);
    if (!el) return;
    InteriorAnimations.countUp(el, Math.round(value), {
      start: prevValues[id] || 0,
      duration: 650,
      formatter: moneyFormatter,
      suffix: suffix || ''
    });
    prevValues[id] = value;
  }

  function getArea() {
    var area = parseFloat(areaEl.value, 10);
    if (isNaN(area) || area < 10) return 10;
    if (area > 500) return 500;
    return area;
  }

  function getTermMonths(area, level, extrasCount) {
    var base = level === 'premium' ? 5 : level === 'comfort' ? 4 : 3;
    var areaAdd = area > 120 ? 2 : area > 80 ? 1 : 0;
    var extraAdd = Math.min(extrasCount, 3);
    return base + areaAdd + extraAdd + '–' + (base + areaAdd + extraAdd + 2) + ' мес.';
  }

  function calculate() {
    var area = getArea();
    var objectType = document.getElementById('calcObject').value;
    var level = document.getElementById('calcLevel').value;
    var rooms = parseInt(document.getElementById('calcRooms').value, 10);

    var basePerSqm = BASE_PER_SQM[level] * OBJECT_MULT[objectType];
    var roomMult = 1 + (rooms - 1) * 0.04;
    basePerSqm *= roomMult;

    var worksBase = basePerSqm * area * 0.58;
    var materialsBase = basePerSqm * area * 0.42;

    var extrasTotal = 0;
    var extrasCount = 0;

    if (document.getElementById('calcDesign').checked) {
      extrasTotal += EXTRA_PER_SQM.design * area;
      extrasCount++;
    }
    if (document.getElementById('calcReplan').checked) {
      extrasTotal += EXTRA_PER_SQM.replan * area + 45000;
      extrasCount++;
    }
    if (document.getElementById('calcSmart').checked) {
      extrasTotal += EXTRA_PER_SQM.smart * area;
      extrasCount++;
    }
    if (document.getElementById('calcFurniture').checked) {
      extrasTotal += EXTRA_PER_SQM.furniture * area;
      extrasCount++;
    }
    if (document.getElementById('calcEngineering').checked) {
      extrasTotal += EXTRA_PER_SQM.engineering * area;
      extrasCount++;
    }

    var total = worksBase + materialsBase + extrasTotal;
    var perSqm = total / area;

    animateMoney('calcTotalSum', total);
    animateMoney('calcPerSqm', perSqm, ' / м²');
    animateMoney('calcWorks', worksBase);
    animateMoney('calcMaterials', materialsBase);
    animateMoney('calcExtras', extrasTotal);
    document.getElementById('calcTerm').textContent = getTermMonths(area, level, extrasCount);
  }

  ids.forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    var eventName = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(eventName, calculate);
  });

  calculate();
}
