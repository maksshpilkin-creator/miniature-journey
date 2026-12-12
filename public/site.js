const select = (query, root = document) => root.querySelector(query);
const selectAll = (query, root = document) => [...root.querySelectorAll(query)];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const phone = matchMedia('(max-width: 809px)');
const formatter = new Intl.NumberFormat('ru-RU');

function setupDeveloperBadge() {
  const badge = select('[data-developer-badge]');
  if (!badge || !('IntersectionObserver' in window)) return;
  const controls = selectAll('main :is(a[href], button, input, select, textarea, summary, [data-compare-stage]), .site-footer, .mobile-actions');
  let observer;

  function watchArea() {
    observer?.disconnect();
    badge.classList.remove('is-clear');
    const box = badge.getBoundingClientRect();
    if (!box.width) return;

    // Narrow the observer viewport to the badge, with space for focus outlines.
    const root = document.documentElement;
    const margin = [6 - box.top, box.right + 6 - root.clientWidth,
      box.bottom + 6 - root.clientHeight, 6 - box.left];
    const overlaps = new Set();
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) overlaps.add(entry.target);
        else overlaps.delete(entry.target);
      }
      badge.classList.toggle('is-clear', overlaps.size === 0);
    }, { rootMargin: margin.map(value => Math.round(value) + 'px').join(' ') });
    for (const control of controls) observer.observe(control);
  }

  function start() {
    window.setTimeout(() => {
      watchArea();
      window.addEventListener('resize', watchArea);
    }, 1500);
  }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
}

function setupCursor() {
  const cursor = select('[data-site-cursor]');
  const label = select('span', cursor);
  const mouse = matchMedia('(any-hover: hover) and (any-pointer: fine) and (forced-colors: none)');
  const labels = { view: 'Открыть', book: 'Записаться', prev: 'Назад', next: 'Далее', drag: 'Сдвинуть' };
  let position = null;
  let frame = 0;

  function hide() {
    delete document.documentElement.dataset.customCursor;
    delete cursor.dataset.variant;
    delete cursor.dataset.pressed;
  }

  function reset() {
    position = null;
    hide();
  }

  function draw() {
    frame = 0;
    if (!position || !mouse.matches) return;
    const [x, y] = position;
    const target = document.elementFromPoint(x, y);
    if (!target || target.closest('select, textarea, [contenteditable="true"], [data-cursor="native"]')) {
      hide();
      return;
    }

    const step = target.closest('[data-slide-step]')?.dataset.slideStep;
    const dragging = select('[data-compare-stage][data-dragging]');
    const variant = dragging ? 'drag' : target.closest('[data-cursor]')?.dataset.cursor ||
      (step === '-1' ? 'prev' : step === '1' ? 'next' : target.closest('[data-compare-stage]') ? 'drag' : 'dot');
    if (cursor.dataset.variant !== variant) {
      cursor.dataset.variant = variant;
      label.textContent = labels[variant] || '';
    }
    cursor.style.translate = `${x}px ${y}px`;
    document.documentElement.dataset.customCursor = '';
  }

  function queue() {
    if (position && !frame) frame = requestAnimationFrame(draw);
  }

  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !mouse.matches) return reset();
    position = [event.clientX, event.clientY];
    queue();
  }, { passive: true });
  window.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') cursor.dataset.pressed = '';
    else reset();
  }, { passive: true });
  window.addEventListener('pointerup', () => { delete cursor.dataset.pressed; });
  window.addEventListener('pointercancel', reset);
  window.addEventListener('scroll', queue, { passive: true, capture: true });
  window.addEventListener('resize', queue);
  window.addEventListener('blur', reset);
  document.documentElement.addEventListener('pointerleave', reset);
  document.addEventListener('keydown', event => {
    if (event.key === 'Tab' || event.key === 'Escape') reset();
  });
  mouse.addEventListener('change', reset);
}

function setupWheelScroll() {
  const finePointer = matchMedia('(pointer: fine)');
  const root = document.scrollingElement;
  if (!root) return;
  let frame = 0;
  let destination = 0;
  let current = 0;
  let lastScroll = 0;

  function cancel() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  }

  function canScrollInside(target, delta) {
    for (let node = target; node instanceof Element && node !== document.body; node = node.parentElement) {
      if (node === root || !['auto', 'scroll'].includes(getComputedStyle(node).overflowY)) continue;
      const bottom = node.scrollHeight - node.clientHeight;
      if (bottom > 1 && (delta < 0 ? node.scrollTop > 0 : node.scrollTop < bottom - 1)) return true;
    }
    return false;
  }

  function tick() {
    const remaining = destination - current;
    const finished = Math.abs(remaining) < .5;
    current += finished ? remaining : remaining * .1;
    window.scrollTo({ top: current, behavior: 'instant' });
    lastScroll = window.scrollY;
    frame = finished ? 0 : requestAnimationFrame(tick);
  }

  function wheel(event) {
    if (reducedMotion.matches || !finePointer.matches || !event.cancelable || event.defaultPrevented ||
        event.ctrlKey || event.metaKey || event.shiftKey ||
        !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        document.body.classList.contains('menu-open') ||
        event.target.closest?.('select, input[type="number"]') || canScrollInside(event.target, event.deltaY)) {
      cancel();
      return;
    }
    const units = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? window.innerHeight : 1;
    const max = Math.max(0, root.scrollHeight - window.innerHeight);
    if (!frame) current = destination = window.scrollY;
    const next = Math.max(0, Math.min(max, destination + event.deltaY * units));
    if (!frame && next === current) return;
    event.preventDefault();
    destination = next;
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function configure() {
    cancel();
    if (finePointer.matches && !reducedMotion.matches) {
      window.addEventListener('wheel', wheel, { passive: false });
    } else {
      window.removeEventListener('wheel', wheel);
    }
  }

  window.addEventListener('scroll', () => {
    if (frame && Math.abs(window.scrollY - lastScroll) > 1) cancel();
  }, { passive: true });
  window.addEventListener('pointerdown', cancel, { passive: true });
  window.addEventListener('keydown', cancel);
  finePointer.addEventListener('change', configure);
  reducedMotion.addEventListener('change', configure);
  configure();
}

function playIntro() {
  const loader = select('[data-preloader]');
  if (!loader || reducedMotion.matches || matchMedia('(print)').matches || location.hash) return 0;
  loader.hidden = false;
  loader.addEventListener('animationend', event => {
    if (event.target === loader) loader.hidden = true;
  });
  window.setTimeout(() => { loader.hidden = true; }, 1950);
  return 1200;
}

function activateMotion(delay) {
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
  const headings = selectAll('[data-letters]');
  const reveals = selectAll('[data-reveal], [data-slide-text]');
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      const repeats = target.hasAttribute('data-repeat');
      if (intersectionRatio >= .15) {
        target.classList.add('in-view');
        if (!repeats) observer.unobserve(target);
      } else if (repeats && !isIntersecting) {
        target.classList.remove('in-view');
      }
    }
  }, { threshold: [0, .15] });

  for (const heading of headings) {
    const text = heading.textContent.trim();
    const inner = document.createElement('span');
    inner.setAttribute('aria-hidden', 'true');
    let index = 0;
    for (const word of text.split(/\s+/)) {
      if (index > 0) inner.append(' ');
      const group = document.createElement('span');
      group.className = 'word';
      for (const char of word) {
        const letter = document.createElement('span');
        letter.className = 'letter';
        letter.textContent = char;
        letter.style.setProperty('--letter', String(index++));
        group.append(letter);
      }
      inner.append(group);
    }
    const label = document.createElement('span');
    label.className = 'sr-only';
    label.textContent = text;
    heading.replaceChildren(label, inner);
  }
  document.documentElement.classList.add('motion');
  window.setTimeout(() => {
    for (const node of [...headings, ...reveals]) observer.observe(node);
  }, delay);

  reducedMotion.addEventListener('change', event => {
    document.documentElement.classList.toggle('motion', !event.matches);
  });
}

function setupPhotoZoom() {
  const photos = selectAll('[data-photo-zoom]');
  if (!photos.length) return;
  let frame = 0;

  function draw() {
    frame = 0;
    for (const photo of photos) {
      const section = photo.parentElement.getBoundingClientRect();
      const distance = Math.min(section.height, window.innerHeight);
      const progress = Math.max(0, Math.min(1, (window.innerHeight - section.top) / distance));
      photo.style.setProperty('--photo-scale', (1.15 - .15 * progress).toFixed(4));
    }
  }

  function queue() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function configure() {
    if (reducedMotion.matches) {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      return;
    }
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    draw();
  }

  reducedMotion.addEventListener('change', configure);
  configure();
}

function setupVideo() {
  const video = select('[data-hero-video]');
  if (!video) return;
  const update = () => {
    if (reducedMotion.matches) {
      video.pause();
      video.classList.remove('is-playing');
      video.removeAttribute('src');
      video.load();
      return;
    }
    const source = phone.matches ? video.dataset.phone : video.dataset.wide;
    if (video.getAttribute('src') !== source) {
      video.classList.remove('is-playing');
      video.src = source;
    }
    video.play().catch(() => video.classList.remove('is-playing'));
  };
  video.addEventListener('playing', () => video.classList.add('is-playing'));
  video.addEventListener('error', () => video.classList.remove('is-playing'));
  phone.addEventListener('change', update);
  reducedMotion.addEventListener('change', update);
  update();
}

function setupMenu() {
  const header = select('[data-header-bar]');
  const menu = select('[data-menu]');
  const trigger = select('[data-menu-button]');
  const label = select('.menu-label', trigger);
  let closingTimer;

  function setOpen(open, returnFocus = true) {
    clearTimeout(closingTimer);
    trigger.setAttribute('aria-expanded', String(open));
    trigger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    label.textContent = open ? 'Закрыть' : 'Меню';
    if (open) {
      menu.hidden = false;
      menu.inert = false;
      menu.getBoundingClientRect();
      header.dataset.open = '';
      document.body.classList.add('menu-open');
      select('a', menu)?.focus();
    } else {
      delete header.dataset.open;
      menu.inert = true;
      document.body.classList.remove('menu-open');
      if (returnFocus) trigger.focus();
      closingTimer = window.setTimeout(() => { menu.hidden = true; }, reducedMotion.matches ? 0 : 490);
    }
  }

  trigger.addEventListener('click', () => setOpen(trigger.getAttribute('aria-expanded') !== 'true'));
  for (const link of selectAll('a', menu)) {
    link.addEventListener('click', () => {
      const url = new URL(link.href, location.href);
      const target = url.pathname === location.pathname && url.hash && document.getElementById(url.hash.slice(1));
      setOpen(false, !target);
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    });
  }
  document.addEventListener('keydown', event => {
    if (trigger.getAttribute('aria-expanded') !== 'true') return;
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
    }
    if (event.key === 'Tab') {
      const order = [trigger, ...selectAll('a', menu)];
      const current = order.indexOf(document.activeElement);
      if (event.shiftKey && current <= 0) {
        event.preventDefault();
        order.at(-1).focus();
      } else if (!event.shiftKey && (current === -1 || current === order.length - 1)) {
        event.preventDefault();
        trigger.focus();
      }
    }
  });
  document.addEventListener('click', event => {
    if (trigger.getAttribute('aria-expanded') === 'true' && !header.contains(event.target)) setOpen(false);
  });
}

function animateSwitch(buttons) {
  const holder = buttons[0].parentElement;
  const thumb = document.createElement('span');
  thumb.className = 'switch-thumb';
  thumb.setAttribute('aria-hidden', 'true');
  holder.prepend(thumb);

  function position() {
    const active = buttons.find(button => button.getAttribute('aria-pressed') === 'true');
    if (!active) return;
    holder.style.setProperty('--switch-x', active.offsetLeft + 'px');
    holder.style.setProperty('--switch-width', active.offsetWidth + 'px');
    holder.dataset.slider = '';
  }
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(position);
    observer.observe(holder);
    for (const button of buttons) observer.observe(button);
  }
  position();
  return button => {
    for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
    position();
  };
}

function setupPrices() {
  for (const group of selectAll('[data-price-switch]')) {
    const buttons = selectAll('[data-vehicle]', group);
    const amounts = selectAll('[data-prices]', group).map(element =>
      [element, element.dataset.prices.split(',').map(Number)]);
    const status = select('[data-price-status]', group);
    const activate = animateSwitch(buttons);
    let active = 0;

    for (const button of buttons) button.addEventListener('click', () => {
      const index = Number(button.dataset.vehicle);
      if (index === active) return;
      active = index;
      activate(button);
      for (const [amount, prices] of amounts) {
        amount.textContent = 'от ' + formatter.format(prices[index]) + ' ₽';
        if (!reducedMotion.matches) amount.animate?.([
          { opacity: .25, transform: 'translateY(4px)' },
          { opacity: 1, transform: 'none' }
        ], { duration: 340, easing: 'cubic-bezier(.22, 1, .36, 1)' });
      }
      status.textContent = 'Показаны цены для класса «' + button.textContent + '»';
    });
  }
}

function setupStudio() {
  const studio = select('[data-studio-switch]');
  if (!studio) return;
  const buttons = selectAll('[data-studio]', studio);
  const panels = selectAll('[data-studio-panel]', studio);
  const activate = animateSwitch(buttons);
  for (const button of buttons) button.addEventListener('click', () => {
    activate(button);
    for (const panel of panels) panel.hidden = panel.dataset.studioPanel !== button.dataset.studio;
  });
}

function setupGallery() {
  const gallery = select('[data-gallery]');
  if (!gallery) return;
  const selectBox = select('#gallery-filter', gallery);
  const items = selectAll('[data-category]', gallery);
  const empty = select('[data-gallery-empty]', gallery);
  const status = select('[data-gallery-count]', gallery);
  selectBox.addEventListener('change', () => {
    let count = 0;
    for (const item of items) {
      const wasHidden = item.hidden;
      item.hidden = Boolean(selectBox.value && item.dataset.category !== selectBox.value);
      if (item.hidden) item.classList.remove('is-filtered-in');
      else if (wasHidden) item.classList.add('is-filtered-in');
      if (!item.hidden) count++;
    }
    empty.hidden = count > 0;
    status.textContent = 'Показано фотографий: ' + count;
  });
  gallery.addEventListener('animationend', event => {
    if (event.animationName === 'fade-up') event.target.classList.remove('is-filtered-in');
  });
}

function setupCompare() {
  const stage = select('[data-compare-stage]');
  if (!stage) return;
  const slides = selectAll('[data-slide]', stage);
  const input = select('.compare-input', stage);
  const handle = select('[data-compare-handle]', stage);
  const arrows = selectAll('[data-slide-step]', stage);
  const dots = selectAll('[data-slide-index]', stage);
  const status = select('[data-compare-status]', stage);
  let index = 0;
  let visible = false;
  let hovered = false;
  let interacted = false;
  let drag = null;
  let timer;

  function syncSplit() {
    stage.style.setProperty('--split', input.value + '%');
    input.setAttribute('aria-valuetext', input.value + ' % общего ракурса');
    stage.dataset.splitEdge = input.value < 12 ? 'left' : input.value > 88 ? 'right' : '';
  }

  function schedule() {
    clearTimeout(timer);
    if (!visible || hovered || interacted || document.hidden || reducedMotion.matches ||
        stage.contains(document.activeElement) || slides.length < 2) return;
    timer = window.setTimeout(() => show(index + 1), 3000);
  }

  function interact() {
    interacted = true;
    clearTimeout(timer);
  }

  function show(next, manual = false) {
    if (manual) interact();
    const previous = index;
    index = (next + slides.length) % slides.length;
    if (index === previous) return;
    slides[previous].classList.remove('is-current');
    slides[previous].setAttribute('aria-hidden', 'true');
    slides[index].classList.add('is-current');
    slides[index].setAttribute('aria-hidden', 'false');
    dots[previous].setAttribute('aria-current', 'false');
    dots[index].setAttribute('aria-current', 'true');
    input.value = '50';
    syncSplit();
    if (manual) status.textContent = dots[index].getAttribute('aria-label');
    schedule();
  }

  function moveDivider(event) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width) return;
    input.value = String(Math.round(100 * (event.clientX - rect.left - drag.offset) / rect.width));
    syncSplit();
  }

  for (const arrow of arrows) arrow.addEventListener('click', () => show(index + Number(arrow.dataset.slideStep), true));
  for (const dot of dots) dot.addEventListener('click', () => show(Number(dot.dataset.slideIndex), true));
  input.addEventListener('input', () => {
    interact();
    syncSplit();
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'PageUp' || event.key === 'PageDown') {
      event.preventDefault();
      show(index + (event.key === 'PageUp' ? -1 : 1), true);
    } else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
      event.preventDefault();
      const direction = ['ArrowLeft', 'ArrowDown'].includes(event.key) ? -1 : 1;
      input.value = String(Number(input.value) + direction * (event.shiftKey ? 10 : 2));
      interact();
      syncSplit();
    }
  });
  handle.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    const rect = stage.getBoundingClientRect();
    drag = { id: event.pointerId, offset: event.clientX - rect.left - rect.width * input.value / 100 };
    stage.dataset.dragging = '';
    if (event.pointerType === 'mouse') input.focus({ preventScroll: true });
    handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener('pointermove', event => {
    if (drag?.id === event.pointerId) moveDivider(event);
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    handle.addEventListener(type, event => {
      if (drag?.id !== event.pointerId) return;
      if (type === 'pointerup') moveDivider(event);
      drag = null;
      delete stage.dataset.dragging;
    });
  }
  stage.addEventListener('pointerdown', interact);
  stage.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hovered = true;
    schedule();
  });
  stage.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    hovered = false;
    schedule();
  });
  stage.addEventListener('focusin', schedule);
  stage.addEventListener('focusout', () => queueMicrotask(schedule));
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', schedule);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .4;
      hovered = stage.matches(':hover') && matchMedia('(hover: hover)').matches;
      schedule();
    }, { threshold: .4 });
    observer.observe(stage);
  }
  syncSplit();
}

setupMenu();
setupPrices();
setupStudio();
setupGallery();
setupCompare();
setupCursor();
setupWheelScroll();
setupPhotoZoom();
setupVideo();
setupDeveloperBadge();
activateMotion(playIntro());
