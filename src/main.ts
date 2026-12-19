import '@fontsource/patrick-hand/latin-400.css';
import './style.css';
import { scenery, orchard, landscape, human, water, animals, sun, snack } from './art';

const $ = (id: string) => document.getElementById(id)!;
const cast = ['Adam', 'Eve'];
const pets = ['Rabbit', 'Sheep', 'Duck'];
const plots = ['bed0', 'bed1', 'bed2'];
const foods = ['tree', 'gold', 'pom', 'vine'];
const names: Record<string, string> = {
  tree: 'Red apples · run faster',
  gold: 'Golden apples · carry two drops',
  pom: 'Pomegranate · refresh open flowers',
  vine: 'Grapes · call the animals',
  gate: 'Garden gate',
  pond: 'Collect water',
  god: 'Ask the Demiurge',
  computer: 'Repeat the morning',
  bed0: 'Water the red flower',
  bed1: 'Water the purple flower',
  bed2: 'Water the yellow flower',
};
$('app').innerHTML =
  `<svg id="page" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-label="Eden">
<defs><filter id="ink" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence baseFrequency=".08" numOctaves="2" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="1.7"/></filter></defs>
<rect id="land" width="100%" height="100%" fill="white" stroke="none"/>
<g id="grass" pointer-events="none" stroke-width="2"/>
<g id="sun">${sun}</g>
<g id="objects" filter="url(#ink)">${scenery}${orchard}</g>
<g id="actors">${pets.map((name, i) => `<g id="${name}">${animals[i]}</g>`).join('')}
${cast
  .map(
    (
      name,
      i,
    ) => `<g id="${name}"><rect fill="transparent" stroke="none" x="-46" y="-207" width="92" height="215"/>
<g class="diamond"><path stroke-width="2" fill="#96ff26" d="M0-208L10-190L0-173L-10-190Z"/><path stroke-width="1" fill="#49c631" d="M0-208L10-190L0-173L3-190Z"/><path stroke-width="1" d="M-10-190H10"/></g>
${human(!!i)}<g id="hand${i}" transform="translate(30 -66)"></g></g>`,
  )
  .join('')}</g>
<g id="target" stroke-dasharray="6 7" pointer-events="none"><ellipse rx="29" ry="10"/></g>
<g id="speech" pointer-events="none"><path id="tail" stroke-width="2.6"/><text id="line" stroke="white" fill="black" stroke-width="11" paint-order="stroke" text-anchor="middle" aria-live="polite"></text></g></svg>`;

type Point = { x: number; y: number };
type Spot = [number, number, number?];
const phone = matchMedia('(max-aspect-ratio: 1/1)');
let width = 1300,
  height = 780;
let map: Record<string, Spot>;
function spot(id: string): Point {
  const [x, y] = map[id]!;
  return { x, y };
}
const people = cast.map((name, i) => ({
  name,
  x: 0,
  y: 0,
  left: !!i,
  task: '',
  drops: 0,
  boost: 0,
  idle: 0,
  point: { x: 0, y: 0 },
  free: false,
}));
const fauna = pets.map((name) => ({ name, x: 0, y: 0, left: false, goal: { x: 0, y: 0 }, wait: 0 }));
const blooms = [0, 0, 0];
let day = 0,
  time = 0,
  selected = 0,
  until = 0,
  voice = 0,
  won = false,
  lure = 0,
  remember = '';
const clamp = (x: number, min: number, max: number) => Math.max(min, Math.min(x, max));
const move = (id: string, x: number, y: number, scale = 1) =>
  $(id).setAttribute('transform', `translate(${x} ${y}) scale(${scale})`);
function layout() {
  const w = width,
    h = height;
  width = phone.matches ? 760 : 1300;
  height = phone.matches ? 1250 : 780;
  map = phone.matches
    ? {
        tree: [128, 349, 0.76],
        gold: [107, 680, 1],
        pom: [658, 695, 0.85],
        vine: [600, 1150],
        pond: [155, 1100],
        gate: [373, 285, 0.96],
        god: [625, 364, 0.76],
        computer: [543, 391, 0.88],
        bed0: [130, 862],
        bed1: [386, 1184],
        bed2: [625, 905],
      }
    : {
        tree: [178, 367],
        gold: [406, 273, 0.81],
        pom: [894, 283, 0.86],
        vine: [1164, 606],
        pond: [171, 630],
        gate: [641, 241, 0.87],
        god: [1137, 390],
        computer: [1006, 392],
        bed0: [393, 577],
        bed1: [673, 722],
        bed2: [921, 545],
      };
  $('page').setAttribute('viewBox', `0 0 ${width} ${height}`);
  $('grass').innerHTML = landscape(width, height);
  for (const [id, coords] of Object.entries(map)) move(id, ...coords);
  for (const a of [...people, ...fauna]) {
    a.x *= width / w;
    a.y *= height / h;
    const goal = 'goal' in a ? a.goal : a.point;
    goal.x *= width / w;
    goal.y *= height / h;
  }
}
layout();
phone.onchange = layout;
function say(i: number, line: string, duration = 3) {
  voice = i;
  until = time + duration;
  $('line').textContent = line;
  $('line').style.fontSize = Math.min(35, 835 / line.length) + 'px';
}
function reset() {
  time = 0;
  won = false;
  lure = 0;
  selected = 0;
  blooms.fill(0);
  people.forEach((a, i) =>
    Object.assign(a, {
      x: width / 2 + (i ? 1 : -1) * (phone.matches ? 91 : 123),
      y: phone.matches ? 613 : 520,
      task: '',
      drops: 0,
      boost: 0,
      idle: 0,
      left: !!i,
      free: false,
    }),
  );
  fauna.forEach((a, i) =>
    Object.assign(a, {
      ...spot(['tree', 'vine', 'pond'][i]!),
      wait: 0,
      goal: spot(['tree', 'vine', 'pond'][i]!),
    }),
  );
  day++;
  say(0, day === 1 ? 'Water three flowers. Then run.' : remember || 'Morning, Eve. Again.', 5);
}
function interact(id: string, name: string, fn: () => void) {
  const node = $(id);
  node.setAttribute('role', 'button');
  node.setAttribute('aria-label', name);
  node.tabIndex = 0;
  const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
  title.textContent = name;
  node.prepend(title);
  node.onclick = fn;
  node.onkeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  };
}
function order(id: string) {
  if (won) {
    say(2, 'The laptop can bring them back.');
    return;
  }
  if (id === 'gate' && !openGate()) {
    say(selected, 'Three flowers must bloom at once.');
    return;
  }
  const a = people[selected]!;
  if (a.task === 'gate') people.forEach((b) => (b.task = ''));
  a.task = id;
  a.idle = 0;
  say(
    selected,
    plots.includes(id)
      ? a.drops
        ? 'I’ll water it.'
        : 'First, the pond.'
      : id === 'gate'
        ? 'Come on!'
        : names[id]!.split(' · ')[0]!,
    1.6,
  );
  if (id === 'gate') for (const b of people) b.task = 'gate';
}
for (const id of [...plots, ...foods, 'pond', 'gate']) interact(id, names[id]!, () => order(id));
cast.forEach((id, i) =>
  interact(id, id, () => {
    if (won) return;
    selected = i;
    const a = people[i]!;
    say(i, a.drops ? 'I have water. Pick a flower.' : 'Which flower should I water?');
  }),
);
interact('god', names.god!, () =>
  say(
    2,
    won
      ? 'I made all this for you.'
      : openGate()
        ? 'Please don’t open it.'
        : time > 65
          ? 'The sun is nearly down.'
          : 'Pick a flower. They’ll fetch water.',
    4,
  ),
);
interact('computer', names.computer!, () => {
  remember = won ? 'You brought us back.' : 'I felt you press that.';
  reset();
});
$('land').onclick = (e) => {
  if (won) return;
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
    ($('page') as unknown as SVGSVGElement).getScreenCTM()!.inverse(),
  );
  if (people[selected]!.task === 'gate') people.forEach((b) => (b.task = ''));
  Object.assign(people[selected]!, {
    task: 'walk',
    point: { x: clamp(p.x, 30, width - 30), y: clamp(p.y, 205, height - 15) },
  });
};
function openGate() {
  return blooms.every((v) => v > 0);
}
const dt = 0.05;
function walk(a: Point & { name: string; left: boolean }, goal: Point, speed: number, scale: number) {
  const dx = goal.x - a.x,
    dy = goal.y - a.y,
    d = Math.hypot(dx, dy);
  const step = Math.min(d, speed * dt);
  if (d > 0) {
    a.x += (dx * step) / d;
    a.y += (dy * step) / d;
  }
  if (Math.abs(dx) > 1) a.left = dx < 0;
  $(a.name).classList.toggle('walking', step > 0);
  $(a.name).setAttribute(
    'transform',
    `translate(${a.x} ${a.y + (step ? Math.sin(time * 14) * 3 : 0)}) scale(${a.left ? -scale : scale} ${scale})`,
  );
  return d <= step;
}
function destination(id: string, i: number) {
  const point = spot(id);
  point.x = clamp(
    point.x + (i ? 1 : -1) * (id === 'gate' ? 34 : plots.includes(id) ? 103 : 64),
    48,
    width - 48,
  );
  point.y += id === 'pond' ? 18 : id === 'gate' ? 0 : 20;
  return point;
}
function updatePerson(i: number) {
  const a = people[i]!;
  if (a.free) return;
  const plot = plots.indexOf(a.task);
  const id = plot >= 0 && !a.drops ? 'pond' : a.task;
  const goal = id === 'walk' ? a.point : id ? destination(id, i) : a;
  if (i === selected) {
    $('target').style.display = id ? '' : 'none';
    move('target', goal.x, goal.y);
  }
  const arrived = walk(a, goal, time < a.boost ? 235 : 133, i === selected ? 0.95 : 0.87);
  $(a.name).querySelector<SVGGElement>('.diamond')!.style.display = i === selected ? '' : 'none';
  move('mini' + i, 17 + (a.x / width) * 64, 56);
  if (!id) {
    a.idle += dt;
    if (a.idle > 9 && a.drops && !openGate()) {
      const thirsty = plots.find((bed, k) => !blooms[k] && !people.some((other) => other.task === bed));
      if (thirsty && i !== selected && blooms.some((v) => v > 0)) {
        a.task = thirsty;
        say(i, 'I’ll get the next one.');
      } else if (!blooms.some((v) => v > 0)) {
        a.task = 'walk';
        a.point = { x: width * (i ? 0.65 : 0.35), y: height * (0.45 + Math.random() * 0.23) };
      }
      a.idle = 0;
    }
    if (a.idle > 8 && !a.drops && !openGate()) {
      a.task = 'pond';
      a.idle = 0;
    }
    return;
  }
  if (!arrived) return;
  a.idle = 0;
  if (id === 'pond') {
    a.drops = Math.max(a.drops, 1);
    if (plot >= 0) return;
  } else if (plot >= 0) {
    a.drops--;
    blooms[plot] = 25;
    if (openGate()) say(i, 'Quick! Tap the gate!', 4);
    else say(i, `${blooms.filter((v) => !v).length} left to water.`, 2);
  } else if (id === 'tree') {
    a.boost = time + 30;
    say(i, 'Race you to the pond!');
  } else if (id === 'gold') {
    a.drops = 2;
    say(i, 'Two drops in one apple!');
  } else if (id === 'pom') {
    blooms.forEach((v, k) => {
      if (v) blooms[k] = 32;
    });
    say(i, 'It keeps the flowers alive.');
  } else if (id === 'vine') {
    lure = time + 14;
    fauna.forEach((pet, k) => {
      pet.wait = 0;
      pet.goal = { x: spot('vine').x + 70 * (k - 1), y: spot('vine').y + 56 };
    });
    say(i, 'They love grapes.');
  } else if (id === 'gate') {
    if (!openGate()) {
      say(i, 'It shut again.');
      people.forEach((b) => (b.task = ''));
      return;
    }
    if (
      !people.every(
        (b, j) => b.task === 'gate' && Math.hypot(b.x - destination('gate', j).x, b.y - goal.y) < 1,
      )
    )
      return;
    won = true;
    remember = 'You brought us back.';
    say(2, 'Who will I make tomorrow for?', 1000);
    for (const b of people) {
      b.free = true;
      $(b.name).style.visibility = 'hidden';
    }
    $('target').style.display = 'none';
  }
  a.task = '';
}
pets.forEach((name, i) =>
  interact(name, name, () => {
    if (won) return;
    const a = fauna[i]!;
    a.wait = 0;
    a.goal = { ...spot('pond'), x: spot('pond').x + 70 * i - 70 };
    say(selected, ['Off you hop.', 'She knows the way.', 'Back to the pond.'][i]!);
  }),
);
function tick() {
  if (!won) time += dt;
  if (time >= 90 && !won) {
    remember = openGate()
      ? 'We were so close.'
      : blooms.some((v) => v)
        ? 'They were alive a moment ago.'
        : 'Same sun. Same morning.';
    reset();
  }
  move('sun', 44 + ((width - 88) * time) / 90, 44 - 15 * Math.sin((time / 90) * Math.PI), 0.78);
  if (time >= 75 && time < 75 + dt) say(2, 'Time to start again.', 4);
  $('sun').style.color = time > 75 ? 'red' : 'black';
  plots.forEach((_, i) => {
    if (!won) blooms[i] = Math.max(0, blooms[i]! - dt);
    const value = blooms[i]!;
    $('stem' + i).setAttribute('transform', `rotate(${-60 * (1 - Math.min(1, value / 9))})`);
    $('stem' + i).style.filter = $('seal' + i).style.filter = value ? '' : 'grayscale(1)';
  });
  $('doors').style.display = openGate() ? 'none' : '';
  people.forEach((a, i) => {
    if (!won) updatePerson(i);
    const hand =
      a.drops > 1
        ? water + '<g transform="translate(20 6) scale(.8)">' + water + '</g>'
        : a.drops
          ? water
          : time < a.boost
            ? snack
            : '';
    if ($('hand' + i).dataset.item !== hand) {
      $('hand' + i).innerHTML = hand;
      $('hand' + i).dataset.item = hand;
    }
    $(a.name).style.visibility = a.free ? 'hidden' : 'visible';
  });
  fauna.forEach((a, i) => {
    if (a.wait > 0) {
      a.wait -= dt;
      walk(a, a, 0, 0.72);
      return;
    }
    if (walk(a, a.goal, time < lure ? 121 : 31 + i * 6, 0.72)) {
      a.wait = 1 + Math.random() * 3;
      const place = spot(
        lure > time ? 'vine' : Math.random() < 0.35 ? 'pond' : foods[Math.floor(Math.random() * 4)]!,
      );
      a.goal = { x: place.x + Math.random() * 116 - 58, y: place.y + Math.random() * 54 };
    }
  });
  $('speech').style.display = until > time ? '' : 'none';
  const person = people[voice];
  const sx = person?.x ?? spot('god').x;
  const sy = person ? person.y - 235 : spot('god').y - 320;
  const x = clamp(sx, 218, width - 218),
    y = Math.max(45, sy);
  move('speech', x, y);
  $('tail').setAttribute('d', `M0 10L${sx - x} 34`);
}
reset();
tick();
setInterval(tick, dt * 1000);
