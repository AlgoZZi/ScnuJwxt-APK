"use strict";

// Continuously zoom an inclined grid. Nested spacings crossfade at each octave,
// so the background never jumps back to a visibly smaller grid at a loop edge.
(() => {
  const canvas = document.querySelector("canvas.paper-grid");
  const context = canvas?.getContext("2d");
  if (!context) return;

  const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
  const cycleSeconds = 14;
  const smallestSpacing = 12;
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let frameId = 0;
  let elapsed = 0;
  let previousTime = null;
  let lastPaint = -Infinity;

  function easeBetween(value, start, end) {
    const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
    return t * t * (3 - 2 * t);
  }

  function paint() {
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, width, height);
    context.translate(width / 2, height / 2);
    context.rotate((-14 * Math.PI) / 180);
    context.lineWidth = 1 / pixelRatio;

    const radius = Math.hypot(width, height) / 2 + 2;
    const zoom = Math.pow(2, (elapsed / cycleSeconds) % 1);
    for (
      let spacing = smallestSpacing * zoom;
      spacing < radius * 4;
      spacing *= 2
    ) {
      const fadeIn = easeBetween(spacing, smallestSpacing, 72);
      const fadeOut = 1 - 0.6 * easeBetween(spacing, 400, 1600);
      const alpha = 0.085 * fadeIn * fadeOut;
      if (alpha < 0.002) continue;
      context.strokeStyle = `rgba(70, 77, 57, ${alpha})`;
      context.beginPath();
      const count = Math.ceil(radius / spacing);
      for (let line = -count; line <= count; line++) {
        const position = line * spacing;
        context.moveTo(position, -radius);
        context.lineTo(position, radius);
        context.moveTo(-radius, position);
        context.lineTo(radius, position);
      }
      context.stroke();
    }
  }

  function fitViewport() {
    width = window.innerWidth;
    height = window.innerHeight;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    paint();
  }

  function animate(time) {
    if (previousTime !== null) elapsed += (time - previousTime) / 1000;
    previousTime = time;
    const fps = width < 780 ? 12 : 24;
    if (time - lastPaint >= 1000 / fps) {
      paint();
      lastPaint = time;
    }
    frameId = requestAnimationFrame(animate);
  }

  function syncPlayback() {
    cancelAnimationFrame(frameId);
    previousTime = null;
    lastPaint = -Infinity;
    if (!motionPreference.matches && !document.hidden) {
      frameId = requestAnimationFrame(animate);
    } else {
      paint();
    }
  }

  window.addEventListener("resize", fitViewport, { passive: true });
  document.addEventListener("visibilitychange", syncPlayback);
  motionPreference.addEventListener("change", syncPlayback);
  fitViewport();
  syncPlayback();
})();

const menu = document.querySelector('.menu');
const contents = document.querySelector('.contents');
const floating = document.querySelector('.floating');
const navLinks = [...contents.querySelectorAll('a[href^="#"]:not(.mobile-only)')];
const sections = navLinks.map(link => document.querySelector(link.hash));
const dialog = document.querySelector('.lightbox');
const english = document.documentElement.lang === 'en';

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  contents.classList.toggle('open', open);
}
menu.onclick = () => setMenu(!contents.classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!contents.contains(event.target) && event.target !== menu) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && contents.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

let queued = false;
let activeSection;
function syncNavigation() {
  queued = false;
  const rects = sections.map(section => section.getBoundingClientRect());
  let index = 0;
  rects.forEach(({top}, i) => { if (top <= innerHeight * 0.38) index = i; });
  if (index !== activeSection) {
    navLinks[activeSection]?.removeAttribute('aria-current');
    navLinks[index].setAttribute('aria-current', 'location');
    activeSection = index;
  }
  floating.hidden = rects[0].bottom > 0 || rects[rects.length - 1].top < innerHeight;
}
window.addEventListener('scroll', () => {
  if (!queued) requestAnimationFrame(syncNavigation);
  queued = true;
}, {passive: true});
window.addEventListener('resize', syncNavigation);
syncNavigation();

const viewport = dialog.querySelector('.viewport');
const photo = viewport.querySelector('img');
const zoomButton = dialog.querySelector('.zoom');
let gallery, current, opener;
let zoom = 1, dx = 0, dy = 0;
const clamp = (n, min, max) => Math.max(min, Math.min(n, max));
function transform(scale = 1, x = 0, y = 0) {
  zoom = clamp(scale, 1, 5);
  const {clientWidth: w, clientHeight: h} = viewport;
  const fit = Math.min(w / 1440, h / 3200) * zoom;
  const maxX = Math.max(0, (1440 * fit - w) / 2);
  const maxY = Math.max(0, (3200 * fit - h) / 2);
  dx = clamp(x, -maxX, maxX);
  dy = clamp(y, -maxY, maxY);
  viewport.classList.toggle('zoomed', zoom > 1);
  zoomButton.textContent = zoom > 1 ? '1×' : '2×';
  photo.style.transform = `translate(${dx}px,${dy}px) scale(${zoom})`;
}
function step(direction) {
  current = (current + direction + gallery.length) % gallery.length;
  const slide = gallery[current];
  photo.src = slide.href;
  photo.alt = slide.title;
  dialog.querySelector('.caption').textContent = slide.title;
  dialog.querySelector('.step span').textContent = `${current + 1} / ${gallery.length}`;
  transform();
}
function openPreview(event, items, index) {
  if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  opener = event.currentTarget;
  gallery = items;
  current = index;
  dialog.showModal();
  step(0);
}
const phones = [...document.querySelectorAll('.phone')];
const covers = phones.map(a => ({href: a.href, title: a.firstElementChild.alt}));
phones.forEach((phone, index) => phone.onclick = event => openPreview(event, covers, index));

for (const section of document.querySelectorAll('.feature')) {
  const choices = [...section.querySelectorAll('.choices a')];
  const slides = choices.map(a => ({href: a.href, title: a.textContent}));
  const screen = section.querySelector('.screen');
  const image = screen.firstElementChild;
  const count = section.querySelector('figcaption span');
  let index = 0, start;
  // 宽屏下考试列表和详情并排，窄屏仍使用同一套切换控件。
  let companion;
  if (section.id === 'exams') {
    companion = screen.cloneNode(true);
    companion.className = 'companion';
    companion.onclick = event => openPreview(event, slides, 1 - index);
    screen.after(companion);
  }
  function select(i) {
    index = (i + slides.length) % slides.length;
    choices.forEach((item, n) => {
      if (n === index) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
    });
    const {href, title} = slides[index];
    if (image.src !== href) {
      // 新图解码前保留上一帧，快速切换时只显示最后选择的图片。
      if (image.complete && image.naturalWidth) screen.style.backgroundImage = `url("${image.src}")`;
      image.src = href;
      const clear = () => { if (image.src === href) screen.style.backgroundImage = ''; };
      image.decode().then(clear, clear);
    }
    if (companion) {
      const other = slides[1 - index];
      companion.href = other.href;
      companion.firstElementChild.src = other.href;
      companion.firstElementChild.alt = other.title;
      companion.setAttribute('aria-label', `${english ? 'Enlarge' : '放大查看'} · ${other.title}`);
    }
    screen.href = href;
    image.alt = title;
    screen.setAttribute('aria-label', `${english ? 'Enlarge' : '放大查看'} · ${title}`);
    section.querySelector('.note').textContent = choices[index].dataset.note;
    count.textContent = `${index + 1} / ${choices.length}`;
  }
  choices.forEach((item, i) => item.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    select(i);
  });
  section.querySelector('.prev').onclick = () => select(index - 1);
  section.querySelector('.next').onclick = () => select(index + 1);
  function activate(event, position) {
    // 成绩截图第一行与弹窗关闭按钮；键盘用户可直接使用分项成绩标签。
    if (section.id === 'grades' && position && !event.ctrlKey && !event.metaKey) {
      const rect = screen.getBoundingClientRect();
      const x = (position.clientX - rect.left) / rect.width;
      const y = (position.clientY - rect.top) / rect.height;
      const row = index === 0 && x > .03 && x < .97 && y > .2 && y < .26;
      const close = index === 1 && x > .61 && x < .86 && y > .56 && y < .64;
      if (row || close) {
        event.preventDefault();
        select(row ? 1 : 0);
        return;
      }
    }
    openPreview(event, slides, index);
  }
  screen.onclick = event => activate(event, event.detail ? event : null);
  screen.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? {point: event.touches[0], time: event.timeStamp} : null;
  }, {passive: true});
  screen.addEventListener('touchcancel', () => { start = null; });
  screen.addEventListener('touchend', event => {
    if (!start) return;
    const {point, time} = start;
    start = null;
    const end = event.changedTouches[0];
    const x = end.clientX - point.clientX, y = end.clientY - point.clientY;
    if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) {
      if (event.cancelable) event.preventDefault();
      select(index - Math.sign(x));
    } else if (event.cancelable && event.timeStamp - time < 450 && Math.hypot(x, y) < 10) {
      // 快速滑动后浏览器可能省略 click。直接处理轻触并阻止重复的合成点击。
      activate(event, end);
    }
  }, {passive: false});
  select(0);
}

// 滑动切图和放大拖动使用同一组指针。两指距离决定缩放比例。
const points = new Map();
let drag, lastTap;
function distance() {
  const [a,b] = points.values();
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
}
function toggleZoom(event) {
  if (zoom > 1) return transform();
  const box = viewport.getBoundingClientRect();
  if (!event) return transform(2);
  transform(2, box.left + box.width / 2 - event.clientX, box.top + box.height / 2 - event.clientY);
}
viewport.onpointerdown = event => {
  if (event.button !== 0 || points.size >= 2) return;
  viewport.setPointerCapture(event.pointerId);
  points.set(event.pointerId, event);
  drag = {x: event.clientX, y: event.clientY, dx, dy, scale: zoom, onPhoto: event.target === photo};
  if (points.size === 2) {
    drag.span = Math.max(1, distance());
    lastTap = null;
  }
};
viewport.onpointermove = event => {
  if (!points.has(event.pointerId)) return;
  points.set(event.pointerId, event);
  if (points.size === 2) {
    transform(drag.scale * distance() / drag.span, drag.dx, drag.dy);
  } else if (zoom > 1 && !drag.span) {
    transform(zoom, drag.dx + event.clientX - drag.x, drag.dy + event.clientY - drag.y);
  }
};
viewport.onpointercancel = event => points.delete(event.pointerId);
viewport.onpointerup = event => {
  if (!points.delete(event.pointerId) || drag.span) return;
  const x = event.clientX - drag.x, y = event.clientY - drag.y;
  if (zoom === 1 && Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) {
    step(-Math.sign(x));
  } else if (Math.hypot(x,y) < 8) {
    if (!drag.onPhoto && zoom === 1) return dialog.close();
    if (lastTap && event.timeStamp - lastTap.timeStamp < 330 &&
        Math.hypot(event.clientX-lastTap.clientX,event.clientY-lastTap.clientY) < 36) {
      toggleZoom(event);
      lastTap = null;
    } else lastTap = event;
  }
};
zoomButton.onclick = () => toggleZoom();
dialog.querySelector('.close').onclick = () => dialog.close();
dialog.querySelector('.prev').onclick = () => step(-1);
dialog.querySelector('.next').onclick = () => step(1);
dialog.onkeydown = event => {
  if (event.key === 'ArrowRight') step(1);
  if (event.key === 'ArrowLeft') step(-1);
};
dialog.onclose = () => {
  points.clear();
  lastTap = null;
  opener.focus({preventScroll:true});
};
window.addEventListener('resize', () => { if (dialog.open) transform(); });

// 只在用户点击时查询公开发版信息。找不到同一安装包时，保持发布页作为入口。
async function resolveAPK(release) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const repo = 'AlgoZZi/ScnuJwxt-APK';
    const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      credentials: 'omit', referrerPolicy: 'no-referrer', signal: controller.signal
    });
    if (!response.ok) return;
    const data = await response.json();
    if (data.tag_name !== release.version || data.draft || data.prerelease) return;
    const asset = data.assets.find(file => file.state === 'uploaded' && /\.apk$/i.test(file.name)
      && file.size === release.size && file.digest === `sha256:${release.sha256}`);
    if (asset) {
      const url = new URL(asset.browser_download_url);
      const prefix = `/${repo}/releases/download/${release.version}/`;
      if (url.origin === 'https://github.com' && url.pathname.startsWith(prefix) &&
          decodeURIComponent(url.pathname.slice(prefix.length)) === asset.name) return url.href;
    }
  } catch {
    // 网络受限、超时或元数据不完整时使用链接原本的地址。
  } finally {
    clearTimeout(timer);
  }
}

if (typeof archivedRelease !== 'undefined') {
  const {version, date, size, sha256} = archivedRelease;
  document.querySelectorAll('[data-version]').forEach(el => el.textContent = version);
  document.querySelector('[data-size]').textContent = `${(size / 1048576).toFixed(1)} MiB`;
  document.querySelector('time').textContent = date;
  document.querySelector('.checksum code').textContent = sha256;
  let pending = false;
  for (const button of document.querySelectorAll('[data-apk]')) {
    button.addEventListener('click', async event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (pending) return;
      pending = true;
      button.setAttribute('aria-busy', 'true');
      const destination = await resolveAPK(archivedRelease);
      pending = false;
      button.removeAttribute('aria-busy');
      location.assign(destination || button.href);
    });
  }
} else {
  document.querySelector('.checksum').hidden = true;
}
