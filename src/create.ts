import { animals } from './art';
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
const plants = {
  tree: 'Apple',
  gold: 'Golden',
  banana: 'Banana',
  pom: 'Pomegranate',
  fig: 'Fig',
  pear: 'Pear',
  vine: 'Grapes',
};
type Creation = Kind | keyof typeof animals | keyof typeof plants;
export type Piece = Point & { kind: Creation };
const species = Object.keys(animals) as (keyof typeof animals)[];
const seeds = Object.keys(plants) as (keyof typeof plants)[];
function label(k: Creation) {
  return k in plants ? plants[k as keyof typeof plants] : k;
}
function art(k: Creation) {
  if (k in animals) return animals[k as keyof typeof animals];
  if (k in plants) return `<use href="#plant-${k}" transform="scale(.68)"/>`;
  return drawings[k as Kind];
}
function options(items: Creation[]) {
  return items
    .map((k) => {
      const box = k in plants ? '-138 -245 276 255' : k in animals ? '-90 -98 180 110' : '-110 -185 220 190';
      return `<button data-tool="${k}" aria-label="${label(k)}"><svg viewBox="${box}" fill="none" stroke="black" stroke-width="4" stroke-linejoin="round">${art(k)}</svg>${k === 'pom' ? '<span>Pomegranate</span>' : label(k)}</button>`;
    })
    .join('');
}
const kinds = Object.keys(drawings) as Kind[];
const storage = 'eden-furniture-v1';
const $ = (id: string) => document.getElementById(id)!;
export function creator(
  close: () => void,
  use: (kind: string, id: string) => void,
  sync: (pieces: Record<string, Piece>) => void,
  cancel: (id: string) => void,
) {
  const page = document.querySelector<SVGSVGElement>('#page')!;
  const layer = $('creations');
  const controls = document.createElement('div');
  controls.id = 'build';
  controls.innerHTML = `<div id="modes"><button id="create">Create</button> <button id="edit" hidden>Edit</button></div>
  <div id="workbench" hidden>
    <div id="tools" hidden>
      <div class="categories" role="group" aria-label="Create">
        <button data-set="plants">Plants</button>
        <button data-set="animals">Animals</button>
      </div>
      <div class="palette" id="plants">${options(seeds)}</div>
      <div class="palette" id="animals" hidden>${options(species)}</div>
      <div class="palette" id="oddities" hidden>${options(kinds)}</div>
    </div>
    <div id="editor" hidden>
      <span id="selection" role="status"></span>
      <button id="move">Move</button><button id="remove">Remove</button>
      <button id="cancel">Cancel</button>
    </div>
    <div class="playback">
      <span id="instruction" role="status"></span>
      <button id="resume"><svg width="15" height="17" viewBox="0 0 15 17" aria-hidden="true"><path d="M2 1L14 8L2 16Z" fill="currentColor" stroke="currentColor" stroke-linejoin="round"/></svg>Resume</button>
    </div>
  </div>`;
  $('app').append(controls);
  let w = 0,
    h = 0,
    tool: Creation = 'tree',
    selected = '',
    next = 0;
  type Mode = 'play' | 'create' | 'edit' | 'move' | 'remove';
  let mode: Mode = 'play';
  const pieces: Record<string, Piece> = {};
  try {
    const saved = localStorage.getItem(storage);
    if (saved) {
      const entries = Object.values<Piece>(JSON.parse(saved));

      for (const p of entries)
        if (
          p &&
          [...kinds, ...seeds, ...species].includes(p.kind) &&
          Number.isFinite(p.x) &&
          Number.isFinite(p.y)
        )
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
    $('edit').hidden = Object.keys(pieces).length === 0;
    layer.innerHTML = Object.entries(pieces)
      .map(([id, p]) => {
        const { x, y } = position(id);
        const title = p.kind in uses ? uses[p.kind as Kind] : label(p.kind);
        return `<g id="${id}" data-piece="${id}" transform="translate(${x} ${y})" filter="url(#ink)" role="button" aria-label="${title}" tabindex="0"><title>${title}</title><rect x="-55" y="-100" width="110" height="100" fill="transparent" stroke="none"/>${art(p.kind)}<ellipse class="mark" rx="${p.kind in animals ? 48 : 68}" ry="13" cy="3" pointer-events="none"/></g>`;
      })
      .join('');
    sync(pieces);
    for (const [id, p] of Object.entries(pieces)) {
      $(id).onclick = () => use(p.kind in animals ? id : p.kind, id);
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
    tool = t;
    choices[lastSet] = t;
    for (const b of controls.querySelectorAll<HTMLButtonElement>('[data-tool]'))
      b.setAttribute('aria-pressed', String(b.dataset.tool === t));
    $('instruction').textContent =
      t in plants
        ? label(t) + ' · tap open ground'
        : t in animals
          ? t === 'Platypus'
            ? 'Dziobak · tap land or water'
            : t === 'Duck' || t === 'Frog'
              ? label(t) + ' · tap land or water'
              : label(t) + ' · tap open ground'
          : uses[t as Kind];
  }
  const choices: Record<string, Creation> = { plants: 'tree', animals: 'Platypus', oddities: 'Sofa' };
  let lastSet = 'plants';
  function show(set: string) {
    lastSet = set;
    for (const id of ['plants', 'animals', 'oddities']) $(id).hidden = id !== set;
    for (const b of controls.querySelectorAll<HTMLButtonElement>('[data-set]'))
      b.setAttribute('aria-pressed', String(b.dataset.set === set));
    select(choices[set]!);
  }
  for (const b of controls.querySelectorAll<HTMLButtonElement>('[data-set]'))
    b.onclick = () => show(b.dataset.set!);
  function setMode(nextMode: Mode, id = '') {
    if (mode === 'play') close();
    mode = nextMode;
    selected = id;
    ghost.style.display = 'none';
    $('app').classList.toggle('building', mode !== 'play');
    $('app').classList.toggle('editing', mode !== 'play' && mode !== 'create');
    $('modes').hidden = mode !== 'play';
    $('workbench').hidden = mode === 'play';
    $('tools').hidden = mode !== 'create';
    $('editor').hidden = mode === 'play' || mode === 'create';
    if (mode === 'create') show(lastSet === 'oddities' ? 'plants' : lastSet);
    for (const node of layer.querySelectorAll('[data-piece]')) {
      node.classList.toggle('chosen', node.id === id);
      node.classList.toggle('moving', mode === 'move' && node.id === id);
    }
    const name = id ? label(pieces[id]!.kind) : '';
    $('selection').textContent =
      mode === 'move'
        ? 'Tap a new spot for ' + name
        : mode === 'remove'
          ? 'Remove ' + name + '?'
          : name || 'Tap something you created';
    $('move').hidden = !id || mode !== 'edit';
    $('remove').hidden = !id || mode === 'move';
    $('remove').textContent = mode === 'remove' ? 'Yes' : 'Remove';
    $('cancel').hidden = mode !== 'move' && mode !== 'remove';
    $('editor').classList.toggle('confirming', mode === 'remove');
    if (mode !== 'create') $('instruction').textContent = 'Garden paused';
  }
  function finish() {
    if (mode === 'move' || mode === 'remove') setMode('edit', selected);
    else setMode('play');
  }
  function save() {
    draw();
    try {
      localStorage.setItem(storage, JSON.stringify(pieces));
    } catch {
      $(mode === 'create' ? 'instruction' : 'selection').textContent = 'Changes last until reload';
    }
  }
  $('create').onclick = () => setMode('create');
  $('edit').onclick = () => setMode('edit');
  $('resume').onclick = () => setMode('play');
  $('cancel').onclick = finish;
  $('move').onclick = () => setMode('move', selected);
  $('remove').onclick = () => {
    if (mode !== 'remove') {
      setMode('remove', selected);
      return;
    }
    cancel(selected);
    delete pieces[selected];
    setMode(Object.keys(pieces).length ? 'edit' : 'play');
    save();
  };
  for (const b of controls.querySelectorAll<HTMLButtonElement>('[data-tool]'))
    b.onclick = () => select(b.dataset.tool as Creation);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mode !== 'play') finish();
  });
  function placement(e: MouseEvent) {
    const { x, y } = new DOMPoint(e.clientX, e.clientY).matrixTransform(page.getScreenCTM()!.inverse());
    const kind = mode === 'move' ? pieces[selected]!.kind : tool;
    const radius = (k: Creation) =>
      k in animals
        ? 36
        : k in plants
          ? k === 'tree'
            ? 110
            : 78
          : k === 'Sofa'
            ? 105
            : k === 'Table'
              ? 90
              : 60;
    const height = (k: Creation) =>
      k in animals
        ? 52
        : k in plants
          ? k === 'vine'
            ? 120
            : 200
          : k === 'Mirror'
            ? 180
            : k === 'Table'
              ? 135
              : 120;
    function overlaps(px: number, py: number, r: number, h: number) {
      return Math.abs(x - px) < radius(kind) + r && y > py - h && y - height(kind) < py;
    }
    const blocked = Object.entries(pieces).some(
      ([id, p]) =>
        id !== selected && overlaps(position(id).x, position(id).y, radius(p.kind), height(p.kind)),
    );
    const landmark = ['gate', 'computer', 'god', 'bed0', 'bed1', 'bed2'].some((id) => {
      const node = $(id) as unknown as SVGGElement;
      const box = node.getBoundingClientRect();
      const a = new DOMPoint(box.left, box.top).matrixTransform(page.getScreenCTM()!.inverse());
      const b = new DOMPoint(box.right, box.bottom).matrixTransform(page.getScreenCTM()!.inverse());
      return box.width > 0 && overlaps((a.x + b.x) / 2, b.y, (b.x - a.x) / 2, b.y - a.y);
    });
    const water = (e.target as Element).closest('#pond,[href="#plant-pond"]');
    const valid =
      (e.target === $('land') || (water && ['Frog', 'Duck', 'Platypus'].includes(kind))) &&
      !blocked &&
      !landmark &&
      x >= -w + radius(kind) &&
      x <= 2 * w - radius(kind) &&
      y >= -h + height(kind) &&
      y <= 2 * h - 5;
    return { x, y, kind, valid };
  }
  page.addEventListener('pointermove', (e) => {
    if ((mode !== 'create' && mode !== 'move') || e.pointerType === 'touch' || e.buttons) {
      ghost.style.display = 'none';
      return;
    }
    const { x, y, kind, valid } = placement(e);
    if (ghost.dataset.kind !== kind) {
      ghost.innerHTML = art(kind);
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
      if (mode === 'play') return;
      e.stopPropagation();
      const target = e.target as Element;
      const hit = target.closest<SVGGElement>('[data-piece]');
      if (mode === 'edit' || mode === 'remove') {
        setMode('edit', hit?.id);
        return;
      }
      if (mode === 'create' && target.closest('#sun')) {
        show('oddities');
        return;
      }
      const { x, y, kind, valid } = placement(e);
      if (!valid) {
        $(mode === 'create' ? 'instruction' : 'selection').textContent = 'Too close. Try a clear spot.';
        return;
      }
      const moving = mode === 'move';
      const id = moving ? selected : 'item' + ++next;
      if (moving) cancel(id);
      pieces[id] = { kind, x: x / w, y: y / h };
      if (moving) setMode('edit');
      else select(tool);
      save();
      if (!moving && kind in plants)
        $(id)
          .querySelector('use')!
          .animate([{ transform: 'scale(.06)' }, { transform: 'scale(.72)' }, { transform: 'scale(.68)' }], {
            duration: 850,
          });
    },
    true,
  );
  return {
    layout(width: number, height: number) {
      w = width;
      h = height;
      draw();
      if (selected) setMode(mode, selected);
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
      return mode !== 'play';
    },
  };
}
