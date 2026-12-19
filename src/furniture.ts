const drawings = {
  Sofa: `<path fill="#ba5943" d="M-89-5L-93-83Q-98-116-69-114L65-115Q92-115 91-91L89-7Z"/>
  <path fill="#f58963" d="M-80-60L-78-90Q-80-108-60-106L-14-107Q0-107 0-96Q7-108 18-106L64-105Q82-105 78-83L77-51Z"/>
  <path fill="#84492c" d="M-86-27V0H-72L-69-23M72-23V0H86L88-27"/>
  <path fill="#de6950" d="M-97-15L-105-60Q-107-79-89-77Q-71-79-72-50L70-51Q68-79 88-79Q108-78 102-57L97-17Q-5-11-97-15Z"/>
  <path fill="#ffa474" d="M-73-57Q-1-63 70-56L74-36Q-7-31-75-36Z"/><path d="M1-95L0-60L-3-36M-39-85l4 4m34-1 1-3m39 0 4 3"/>`,
  Radio: `<path d="M11-64L45-124M-26-69V-85H27V-67"/><circle cx="45" cy="-124" r="4" fill="black"/>
  <path fill="#f7cb56" d="M-58-4L-60-64Q-61-73-48-72L55-70Q61-69 60-55L58-3Z"/>
  <circle fill="#47433f" cx="-24" cy="-37" r="25"/><circle fill="#a9a092" cx="-24" cy="-37" r="13"/>
  <path fill="white" d="M9-56H47V-43H9Z"/><path d="M21-57v14"/><circle cx="19" cy="-24" r="8" fill="#ec6945"/><circle cx="42" cy="-24" r="8" fill="white"/>`,
  Mirror: `<path fill="#a76936" d="M-42-9Q-57-17-52-102Q-53-181 1-179Q57-179 51-94L50-10L29-9L37 1H-42L-32-10Z"/>
  <path fill="#cdf2fb" d="M-40-21L-41-108Q-40-166-1-166Q46-165 40-96L39-21Z"/>
  <path stroke="white" stroke-width="6" d="M-27-91L14-135M-19-74L-1-95"/>
  <path d="M-15-57Q-3-75 17-57Q-1-40-15-57Z" fill="white"/><circle cy="-57" r="5" fill="black"/>`,
  Table: `<path fill="#97603a" d="M-75-69V-2H-60L-56-69M53-69L56 0H71L74-70Z"/>
  <path fill="#f2bc77" d="M-85-59L-89-80L-63-94H67L88-76L85-58Z"/><path d="M-86-79L86-76"/>
  <path fill="#8fcb4a" d="M-13-105Q-28-145-39-112Q-38-94-13-105Z"/>
  <path fill="#ed5443" d="M-6-127Q-29-137-23-112Q-17-98 5-104Q20-131-6-127Z"/><path d="M-6-125l5-12"/>
  <path fill="#ffdb4f" d="M-6-104Q23-108 31-134Q52-101-6-99Z"/>
  <path fill="#76bce1" d="M-43-110Q-35-81-4-84Q31-81 41-109Z"/>`,
};
export type Kind = keyof typeof drawings;
export const uses: Record<Kind, string> = {
  Sofa: 'Rest on sofa',
  Radio: 'Dance',
  Mirror: 'Look in mirror',
  Table: 'Have a snack',
};
type Point = { x: number; y: number };
type Piece = Point & { kind: Kind };
const kinds = Object.keys(drawings) as Kind[];
const storage = 'eden-furniture-v1';
const $ = (id: string) => document.getElementById(id)!;
export function furnish(
  close: () => void,
  use: (kind: Kind, id: string) => void,
  cancel: (id: string) => void,
) {
  const page = document.querySelector<SVGSVGElement>('#page')!;
  const layer = $('furniture');
  const controls = document.createElement('div');
  controls.id = 'build';
  controls.innerHTML = `<button id="furnish">Furnish</button><div id="tools" hidden><div id="instruction" role="status"></div><div class="palette">${kinds.map((k) => `<button data-tool="${k}" title="${uses[k]}"><svg viewBox="-110 -185 220 190" fill="none" stroke="black" stroke-width="6" stroke-linejoin="round">${drawings[k]}</svg>${k}</button>`).join('')}<button data-tool="Move">Move</button><button data-tool="Remove">Remove</button><button id="done">Done</button></div></div>`;
  $('app').append(controls);
  let w = 0,
    h = 0,
    tool: Kind | 'Remove' | 'Move' = 'Sofa',
    moving = '',
    next = 0;
  let pieces: Record<string, Piece> = { item0: { kind: 'Sofa', x: 0.85, y: 0.32 } };
  try {
    const saved = localStorage.getItem(storage);
    if (saved) {
      const entries = Object.values<Piece>(JSON.parse(saved));
      pieces = {};
      for (const p of entries)
        if (p && kinds.includes(p.kind) && Number.isFinite(p.x) && Number.isFinite(p.y))
          pieces['item' + next++] = p;
    }
  } catch {
    /* Storage is optional. */
  }
  function position(id: string) {
    const p = pieces[id]!;
    return { x: p.x * w, y: p.y * h };
  }
  function draw() {
    layer.innerHTML = Object.entries(pieces)
      .map(([id, p]) => {
        const { x, y } = position(id);
        return `<g id="${id}" data-piece="${id}" transform="translate(${x} ${y})" filter="url(#ink)" role="button" aria-label="${uses[p.kind]}" tabindex="0"><title>${uses[p.kind]}</title><rect x="-55" y="-100" width="110" height="100" fill="transparent" stroke="none"/>${drawings[p.kind]}</g>`;
      })
      .join('');
    for (const [id, p] of Object.entries(pieces)) {
      $(id).onclick = () => use(p.kind, id);
      $(id).onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          $(id).dispatchEvent(new MouseEvent('click', { bubbles: true }));
        }
      };
    }
  }
  const ghost = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  ghost.setAttribute('pointer-events', 'none');
  page.append(ghost);
  function select(t: typeof tool) {
    ghost.style.display = 'none';
    if (moving) $(moving)?.classList.remove('moving');
    moving = '';
    tool = t;
    for (const b of controls.querySelectorAll<HTMLButtonElement>('[data-tool]'))
      b.setAttribute('aria-pressed', String(b.dataset.tool === t));
    $('instruction').textContent =
      t === 'Move'
        ? 'Choose furniture to move'
        : t === 'Remove'
          ? 'Tap furniture to remove it'
          : 'Tap open ground to place · ' + uses[t];
  }
  function toggle(active: boolean) {
    close();
    $('tools').hidden = !active;
    $('furnish').hidden = active;
    $('app').classList.toggle('building', active);
    select('Sofa');
  }
  $('furnish').onclick = () => toggle(true);
  $('done').onclick = () => toggle(false);
  for (const b of controls.querySelectorAll<HTMLButtonElement>('[data-tool]'))
    b.onclick = () => select(b.dataset.tool as typeof tool);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('tools').hidden) toggle(false);
  });
  function placement(e: MouseEvent) {
    const { x, y } = new DOMPoint(e.clientX, e.clientY).matrixTransform(page.getScreenCTM()!.inverse());
    const kind = tool === 'Move' || tool === 'Remove' ? pieces[moving]!.kind : tool;
    const radius = (k: Kind) => (k === 'Sofa' ? 105 : k === 'Table' ? 90 : 60);
    const height = (k: Kind) => (k === 'Mirror' ? 180 : k === 'Table' ? 135 : 120);
    function overlaps(px: number, py: number, r: number, h: number) {
      return Math.abs(x - px) < radius(kind) + r && y > py - h && y - height(kind) < py;
    }
    const blocked = Object.entries(pieces).some(
      ([id, p]) => id !== moving && overlaps(position(id).x, position(id).y, radius(p.kind), height(p.kind)),
    );
    const landmark = ['gate', 'computer', 'god', 'bed0', 'bed1', 'bed2'].some((id) => {
      const node = $(id) as unknown as SVGGElement;
      const box = node.getBoundingClientRect();
      const a = new DOMPoint(box.left, box.top).matrixTransform(page.getScreenCTM()!.inverse());
      const b = new DOMPoint(box.right, box.bottom).matrixTransform(page.getScreenCTM()!.inverse());
      return box.width > 0 && overlaps((a.x + b.x) / 2, b.y, (b.x - a.x) / 2, b.y - a.y);
    });
    const valid =
      e.target === $('land') &&
      !blocked &&
      !landmark &&
      x >= -w + radius(kind) &&
      x <= 2 * w - radius(kind) &&
      y >= -h + height(kind) &&
      y <= 2 * h - 5;
    return { x, y, kind, valid };
  }
  page.addEventListener('pointermove', (e) => {
    if (
      $('tools').hidden ||
      e.pointerType === 'touch' ||
      tool === 'Remove' ||
      (tool === 'Move' && !moving) ||
      e.buttons
    ) {
      ghost.style.display = 'none';
      return;
    }
    const { x, y, kind, valid } = placement(e);
    if (ghost.dataset.kind !== kind) {
      ghost.innerHTML = drawings[kind];
      ghost.dataset.kind = kind;
    }
    ghost.setAttribute('transform', `translate(${x} ${y})`);
    ghost.style.display = '';
    ghost.style.opacity = valid ? '.7' : '.25';
    ghost.style.stroke = valid ? 'black' : 'red';
  });
  page.addEventListener('pointerleave', () => (ghost.style.display = 'none'));
  page.addEventListener(
    'click',
    (e) => {
      if ($('tools').hidden) return;
      e.stopPropagation();
      const hit = (e.target as Element).closest<SVGGElement>('[data-piece]');
      if (hit) {
        select(tool);
        if (tool === 'Remove') {
          cancel(hit.id);
          delete pieces[hit.id];
        } else {
          select('Move');
          moving = hit.id;
          hit.classList.add('moving');
          $('instruction').textContent = 'Tap its new spot';
          return;
        }
      } else {
        if (tool === 'Remove' || (tool === 'Move' && !moving)) return;
        const { x, y, kind, valid } = placement(e);
        if (!valid) {
          $('instruction').textContent = 'Too close. Try a clear spot.';
          return;
        }
        if (moving) cancel(moving);
        pieces[moving || 'item' + ++next] = { kind, x: x / w, y: y / h };
      }
      draw();
      select(tool);
      try {
        localStorage.setItem(storage, JSON.stringify(pieces));
      } catch {
        $('instruction').textContent = 'Changes last until reload';
      }
    },
    true,
  );
  return {
    layout(width: number, height: number) {
      w = width;
      h = height;
      draw();
    },
    position,
    nearest(kind: Kind, a: Point) {
      let best = '',
        distance = 440;
      for (const [id, p] of Object.entries(pieces)) {
        if (p.kind !== kind) continue;
        const point = position(id);
        const d = Math.hypot(a.x - point.x, a.y - point.y);
        if (d < distance) {
          distance = d;
          best = id;
        }
      }
      return best;
    },
    get active() {
      return !$('tools').hidden;
    },
  };
}
