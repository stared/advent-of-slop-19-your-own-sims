type Point = { x: number; y: number };
export function camera() {
  const page = document.querySelector<SVGSVGElement>('#page')!;
  const screen = document.querySelector<SVGSVGElement>('#screen')!;
  const home = document.getElementById('home')!;
  let width = 0,
    height = 0,
    scale = 1;
  let cx = 0,
    cy = 0;
  let drag: { id: number; start: Point; center: Point } | null = null;
  let dragged = false;
  function paint() {
    const w = page.clientWidth / scale,
      h = page.clientHeight / scale;
    const limitX = Math.max(0, (3 * width - w) / 2),
      limitY = Math.max(0, (3 * height - h) / 2);
    cx = Math.max(-limitX, Math.min(limitX, cx));
    cy = Math.max(-limitY, Math.min(limitY, cy));
    const view = [width / 2 + cx - w / 2, height / 2 + cy - h / 2, w, h].join(' ');
    page.setAttribute('viewBox', view);
    screen.setAttribute('viewBox', view);
    const factor = Math.min(86 / w, 58 / h);
    screen.setAttribute('width', String(w * factor));
    screen.setAttribute('height', String(h * factor));
    screen.setAttribute('x', String((86 - w * factor) / 2));
    screen.setAttribute('y', String((58 - h * factor) / 2));
    home.hidden = Math.hypot(cx, cy) < 15;
    page.classList.toggle('home-view', home.hidden);
  }
  function center() {
    cx = cy = 0;
    paint();
  }
  home.onclick = center;
  page.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    dragged = false;
    drag = { id: e.pointerId, start: { x: e.clientX, y: e.clientY }, center: { x: cx, y: cy } };
  });
  page.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.start.x,
      dy = e.clientY - drag.start.y;
    if (!dragged && Math.hypot(dx, dy) < 6) return;
    if (!dragged) page.setPointerCapture(e.pointerId);
    dragged = true;
    cx = drag.center.x - dx / scale;
    cy = drag.center.y - dy / scale;
    page.classList.add('dragging');
    paint();
  });
  function end(e: PointerEvent) {
    if (drag?.id === e.pointerId) {
      drag = null;
      page.classList.remove('dragging');
    }
  }
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
  page.addEventListener(
    'click',
    (e) => {
      if (dragged && e.detail) {
        e.stopPropagation();
        e.preventDefault();
      }
    },
    true,
  );
  window.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Home') center();
    else if (e.key === 'ArrowRight') cx += 120;
    else if (e.key === 'ArrowLeft') cx -= 120;
    else if (e.key === 'ArrowUp') cy -= 120;
    else if (e.key === 'ArrowDown') cy += 120;
    else return;
    e.preventDefault();
    paint();
  });
  function resize() {
    scale = Math.min(page.clientWidth / width, page.clientHeight / height);
    paint();
  }
  window.addEventListener('resize', resize);
  return {
    center,
    focus(p: Point) {
      cx = p.x - width / 2;
      cy = p.y - height / 2 - 95;
      paint();
    },
    layout(w: number, h: number) {
      if (width) {
        cx *= w / width;
        cy *= h / height;
      }
      width = w;
      height = h;
      resize();
    },
    get moved() {
      return !home.hidden;
    },
  };
}
