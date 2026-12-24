/* ============================================================
   Carrinho da Lúcia — Cardápio Digital
   Renderiza o cardápio a partir de window.MENU_DATA e cuida da
   navegação por categorias (rolagem suave, categoria ativa e
   botão de voltar ao topo).
   ============================================================ */
(function () {
  'use strict';

  var data = window.MENU_DATA;
  var navEl = document.getElementById('categorias');
  var navList = document.getElementById('cat-list');
  var menuEl = document.getElementById('cardapio');
  var toTopEl = document.getElementById('to-top');

  if (!data || !Array.isArray(data.categorias) || !navEl || !navList || !menuEl || !toTopEl) {
    return;
  }

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var desktopQuery = window.matchMedia('(min-width: 1024px)');

  var navLinks = [];
  var sections = [];
  var activeId = null;
  var forcedId = null;
  var forcedUntil = 0;
  var ticking = false;

  /* ---------- utilidades de DOM ---------- */

  function svgIcon(symbolId, className) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', className || 'icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var use = document.createElementNS(SVG_NS, 'use');
    use.setAttribute('href', '#' + symbolId);
    svg.appendChild(use);
    return svg;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function priceEl(value) {
    var price = el('span', 'price');
    price.appendChild(el('span', 'price__currency', 'R$'));
    price.appendChild(document.createTextNode('\u00A0' + value));
    return price;
  }

  /* ---------- construção do cardápio ---------- */

  function buildItem(item) {
    var li = el('li', 'item' + (item.precos.length > 1 ? ' item--duplo' : ''));
    li.appendChild(el('span', 'item__name', item.nome));

    var dots = el('span', 'item__dots');
    dots.setAttribute('aria-hidden', 'true');
    li.appendChild(dots);

    var prices = el('span', 'item__prices');
    item.precos.forEach(function (preco) {
      prices.appendChild(priceEl(preco));
    });
    li.appendChild(prices);
    return li;
  }

  function buildFlavors(flavors) {
    var box = el('div', 'flavors');

    var label = el('p', 'flavors__label');
    label.appendChild(svgIcon('ic-sun', 'flavors__icon'));
    label.appendChild(document.createTextNode('Sabores disponíveis'));
    box.appendChild(label);

    var list = el('ul', 'flavors__list');
    list.setAttribute('aria-label', 'Sabores disponíveis');
    flavors.forEach(function (sabor) {
      list.appendChild(el('li', 'flavor', sabor));
    });
    box.appendChild(list);
    return box;
  }

  function buildCombo(cat) {
    var combo = el('div', 'combo');

    var box = el('div', 'combo__box');

    var label = el('p', 'combo__label');
    label.appendChild(svgIcon('ic-basket', 'combo__label-icon'));
    label.appendChild(document.createTextNode('O combo vem com'));
    box.appendChild(label);

    var ingredients = el('ul', 'combo__ingredients');
    ingredients.setAttribute('aria-label', 'O combo vem com');
    cat.composicao.forEach(function (nome) {
      var li = el('li', 'combo__ingredient');
      li.appendChild(el('span', 'combo__chip', nome));
      ingredients.appendChild(li);
    });
    box.appendChild(ingredients);
    combo.appendChild(box);

    var priceWrap = el('div', 'combo__price');
    cat.precos.forEach(function (preco) {
      var price = priceEl(preco);
      price.classList.add('price--destaque');
      priceWrap.appendChild(price);
    });
    combo.appendChild(priceWrap);
    return combo;
  }

  function buildCategory(cat) {
    var section = el('section', 'cat');
    if (cat.layout === 'destaque') section.classList.add('cat--combo');
    if (cat.ampla) section.classList.add('cat--wide');
    section.id = cat.id;
    section.setAttribute('aria-labelledby', cat.id + '-titulo');

    var head = el('div', 'cat__head');
    var iconWrap = el('span', 'cat__icon');
    iconWrap.appendChild(svgIcon('ic-' + cat.icone, 'cat__icon-svg'));
    head.appendChild(iconWrap);

    var title = el('h2', 'cat__title', cat.nome);
    title.id = cat.id + '-titulo';
    head.appendChild(title);
    section.appendChild(head);

    var body = el('div', 'cat__body');
    if (cat.layout === 'destaque') {
      body.appendChild(buildCombo(cat));
    } else {
      if (Array.isArray(cat.sabores) && cat.sabores.length) {
        body.appendChild(buildFlavors(cat.sabores));
      }
      var items = el('ul', 'items');
      cat.itens.forEach(function (item) {
        items.appendChild(buildItem(item));
      });
      body.appendChild(items);
    }
    section.appendChild(body);
    return section;
  }

  function buildNav() {
    data.categorias.forEach(function (cat) {
      var li = el('li', 'cat-nav__item');
      var link = el('a', 'cat-nav__link');
      link.href = '#' + cat.id;
      link.dataset.target = cat.id;
      link.appendChild(svgIcon('ic-' + cat.icone, 'cat-nav__icon'));
      link.appendChild(el('span', 'cat-nav__label', cat.nomeCurto || cat.nome));
      li.appendChild(link);
      navList.appendChild(li);
      navLinks.push(link);
    });
  }

  function buildMenu() {
    var fragment = document.createDocumentFragment();
    data.categorias.forEach(function (cat) {
      var section = buildCategory(cat);
      fragment.appendChild(section);
      sections.push(section);
    });
    menuEl.appendChild(fragment);
  }

  /* ---------- navegação e categoria ativa ---------- */

  // Distância entre o topo da viewport e o início do conteúdo da seção.
  function stickyOffset() {
    return desktopQuery.matches ? 22 : navEl.offsetHeight + 10;
  }

  function syncCssVars() {
    document.documentElement.style.setProperty('--nav-h', navEl.offsetHeight + 'px');
  }

  function centerChip(id) {
    if (navList.scrollWidth <= navList.clientWidth + 1) return;
    var link = navLinks.find(function (item) { return item.dataset.target === id; });
    if (!link) return;

    var listRect = navList.getBoundingClientRect();
    var linkRect = link.getBoundingClientRect();

    // Se o chip já está totalmente visível, não mexe na rolagem horizontal.
    if (linkRect.left >= listRect.left + 8 && linkRect.right <= listRect.right - 8) return;

    var left = navList.scrollLeft + (linkRect.left - listRect.left) - (navList.clientWidth - linkRect.width) / 2;
    navList.scrollTo({
      left: Math.max(0, left),
      behavior: reduceMotion.matches ? 'auto' : 'smooth'
    });
  }

  function setActive(id, options) {
    options = options || {};
    if (id === activeId) return;
    activeId = id;

    navLinks.forEach(function (link) {
      var on = link.dataset.target === id;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });

    if (options.scrollChip !== false && !desktopQuery.matches) centerChip(id);
  }

  function updateOnScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    toTopEl.classList.toggle('is-visible', y > 520);

    if (!sections.length) return;

    var line = stickyOffset() + 8;
    var current = sections[0].id;
    var passed = [];

    for (var i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top - line <= 0) passed.push(sections[i]);
      else break;
    }

    if (passed.length) {
      // Seções que dividem a mesma linha na grade (desktop) têm o mesmo topo.
      // Mantém a escolhida pelo usuário ou usa a primeira da linha como padrão.
      var lastTop = passed[passed.length - 1].getBoundingClientRect().top;
      var tied = passed.filter(function (section) {
        return Math.abs(section.getBoundingClientRect().top - lastTop) <= 2;
      });
      var keep = tied.find(function (section) { return section.id === activeId; });
      current = keep ? keep.id : tied[0].id;
    }

    // Ao chegar ao fim da página, a última categoria fica ativa.
    var doc = document.documentElement;
    if (window.innerHeight + y >= doc.scrollHeight - 2) {
      current = sections[sections.length - 1].id;
    }

    // Durante uma rolagem suave programada, mantém o destino ativo.
    if (forcedId && performance.now() < forcedUntil) current = forcedId;

    setActive(current);

    if (navEl.classList) {
      navEl.classList.toggle('is-stuck', navEl.getBoundingClientRect().top <= 1);
    }
  }

  function requestScrollUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      updateOnScroll();
    });
  }

  function scrollToSection(id, options) {
    options = options || {};
    var target = document.getElementById(id);
    if (!target) return;

    var y = window.scrollY || window.pageYOffset || 0;
    var top = Math.max(0, target.getBoundingClientRect().top + y - stickyOffset());
    var smooth = !options.instant && !reduceMotion.matches;

    forcedId = smooth ? id : null;
    forcedUntil = smooth ? performance.now() + 900 : 0;

    window.scrollTo({ top: top, behavior: smooth ? 'smooth' : 'auto' });

    if (options.updateHash !== false) {
      if (window.history && history.replaceState) {
        history.replaceState(null, '', '#' + id);
      } else {
        window.location.hash = id;
      }
    }

    setActive(id);
    if (!smooth) updateOnScroll();
  }

  function scrollToHash() {
    var hash = window.location.hash;
    if (!hash || hash.length < 2) return false;

    var id;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch (error) {
      return false;
    }

    var exists = sections.some(function (section) { return section.id === id; });
    if (!exists) return false;

    scrollToSection(id, { instant: true, updateHash: false });
    return true;
  }

  /* ---------- eventos ---------- */

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      scrollToSection(link.dataset.target);
    });
  });

  document.addEventListener('click', function (event) {
    var trigger = event.target && event.target.closest ? event.target.closest('[data-scroll]') : null;
    if (!trigger) return;

    var id = trigger.getAttribute('data-scroll');
    if (!id || !document.getElementById(id)) return;

    event.preventDefault();
    scrollToSection(id);
  });

  toTopEl.addEventListener('click', function (event) {
    event.preventDefault();
    forcedId = null;
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    if (window.history && history.replaceState) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  });

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', function () {
    syncCssVars();
    updateOnScroll();
  });
  window.addEventListener('hashchange', scrollToHash);

  if ('ResizeObserver' in window) {
    new ResizeObserver(function () {
      syncCssVars();
      updateOnScroll();
    }).observe(navEl);
  }

  var onBreakpointChange = function () {
    syncCssVars();
    updateOnScroll();
  };
  if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', onBreakpointChange);
  else if (desktopQuery.addListener) desktopQuery.addListener(onBreakpointChange);

  /* ---------- início ---------- */

  buildNav();
  buildMenu();
  syncCssVars();
  setActive(sections[0].id, { scrollChip: false });

  window.requestAnimationFrame(function () {
    if (!scrollToHash()) updateOnScroll();
  });

  // Recalcula depois que as fontes terminam de carregar (evita pequenos desvios de altura).
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      syncCssVars();
      updateOnScroll();
    });
  }
})();
