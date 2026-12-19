import {
  interrupt,
  atGate,
  wantsGift,
  give,
  change,
  choose,
  createLife,
  eat,
  live,
  talk,
  urgent,
} from './life';
import { inspect } from './inspect';
import '@fontsource/patrick-hand/latin-400.css';
import './style.css';
import { creator, uses, type Kind } from './create';
import { camera } from './camera';
import {
  orchardDefs,
  zones,
  outskirts,
  scenery,
  orchard,
  landscape,
  human,
  water,
  animals,
  sun,
  snack,
} from './art';

const $ = (id: string) => document.getElementById(id)!;
const cast = ['Adam', 'Eve'];
const species: (keyof typeof animals)[] = [
  'Rabbit',
  'Sheep',
  'Duck',
  'Snail',
  'Frog',
  'Rabbit',
  'Duck',
  'Platypus',
  'Frog',
  'Snail',
  'Sheep',
];
const pets = species.map((kind, i) => (i < 3 ? kind : kind + i));
const swims = (name: string) => ['Duck', 'Frog', 'Platypus'].includes(speciesOf(name));
const createdSpecies = new Map<string, string>();
const speciesOf = (name: string) => createdSpecies.get(name) ?? name.replace(/\d+$/, '');
const echoes = ['echo0', 'echo1'];
const plots = ['bed0', 'bed1', 'bed2'];
const homeFoods = ['tree', 'gold', 'pom', 'vine', 'banana'];
const names: Record<string, string> = {
  ...uses,
  echo0: 'Follow yesterday’s Adam',
  echo1: 'Follow yesterday’s Eve',
  fig: 'Figs · remember yesterday',
  pear: 'Pears · restore energy',
  gift: 'Bring him an apple',
  nap: 'Nap',
  talk: 'Talk',
  banana: 'Bananas · cheer up',
  Platypus: 'Pet the platypus',
  Frog: 'Play with the frog',
  Snail: 'Watch the snail',
  Rabbit: 'Pet the rabbit',
  Sheep: 'Pet the sheep',
  Duck: 'Play with the duck',
  walk: 'Walk',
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
for (const id of pets) names[id] = names[speciesOf(id)]!;
$('app').innerHTML =
  `<svg id="page" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-label="Eden">
<defs>${orchardDefs}<filter id="ink" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence baseFrequency=".043" numOctaves="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="3.1"/></filter></defs>
<g id="world">
<rect id="land" x="-5000" y="-5000" width="10000" height="10000" fill="white" stroke="none"/>
<g id="groves"></g>
<g id="grass" pointer-events="none" stroke-width="2"/>
<g id="objects" filter="url(#ink)">${scenery}${orchard}</g><g id="creations"></g><g id="sun">${sun}</g>
</g><g id="display" pointer-events="none" aria-hidden="true">
<g transform="translate(-80 -109) rotate(-4) scale(1.35) translate(7 6) skewX(5)">
<rect width="86" height="58" stroke="none" fill="#222"/><svg id="screen" overflow="hidden"><use href="#world"/><use href="#foreground"/></svg></g></g>
<g id="foreground"><g id="present" pointer-events="none">${snack}</g><g id="actors">${echoes.map((id, i) => `<g id="${id}" opacity=".57"><rect x="-40" y="-180" width="80" height="180" fill="transparent" stroke="none"/>${human(!!i)}</g>`).join('')}${pets.map((name, i) => `<g id="${name}" filter="url(#ink)">${animals[species[i]!]!}</g>`).join('')}
${cast
  .map(
    (
      name,
      i,
    ) => `<g id="${name}" filter="url(#ink)"><rect fill="transparent" stroke="none" x="-46" y="-207" width="92" height="215"/>
<g class="diamond"><path stroke-width="2" fill="#96ff26" d="M0-208L10-190L0-173L-10-190Z"/><path stroke-width="1" fill="#49c631" d="M0-208L10-190L0-173L3-190Z"/><path stroke-width="1" d="M-10-190H10"/></g>
<text class="sleep" x="-14" y="-143" stroke="none" fill="black" font-size="31">zz</text>${human(!!i)}<g id="hand${i}" transform="translate(30 -66)"></g></g>`,
  )
  .join('')}</g>
<g id="target" stroke-dasharray="6 7" pointer-events="none"><ellipse rx="29" ry="10"/></g>
<g id="speech" pointer-events="none"><path id="balloon" filter="url(#ink)" stroke-width="2.8" fill="white"/><text id="line" stroke="none" fill="black" font-family="Arial,sans-serif" text-anchor="middle" aria-live="polite"></text></g></g>
</svg><button id="home" hidden>↩ Garden</button><span id="hint">↔ Drag to explore</span><div id="find"><button hidden id="find0">Adam</button><button hidden id="find1">Eve</button></div>`;
const view = camera();
const nearby = new Map<string, string>();
for (const kind of [...homeFoods, 'pond']) {
  const plant = $(kind);
  plant.innerHTML = '<g id="plant-' + kind + '">' + plant.innerHTML + '</g>';
}

const foods = [...homeFoods, 'fig', 'pear'];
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
  ...createLife(!!i),
  name,
  x: 0,
  y: 0,
  left: !!i,
  task: '',
  location: '',
  drops: 0,
  boost: 0,
  dance: 0,
  idle: 0,
  point: { x: 0, y: 0 },
  free: false,
  metEcho: false,
}));
const animal = (name: string) => ({
  name,
  x: 0,
  y: 0,
  left: false,
  lured: false,
  goal: { x: 0, y: 0 },
  wait: 0,
});
const fauna = pets.map(animal);
// Samples are fractions of the home garden so rotation keeps yesterday aligned.
type Pose = { x: number; y: number; left: boolean; sleep: boolean; hidden: boolean };
let yesterday: Pose[][] = [];
let today: Pose[][] = [];
const doubles = echoes.map((name) => ({ name, x: 0, y: 0, hidden: true }));
function replay() {
  const frame = yesterday[Math.min(today.length, yesterday.length - 1)];
  doubles.forEach((double, i) => {
    const pose = frame?.[i];
    const node = $(double.name);
    double.hidden = !pose || pose.hidden;
    node.style.display = double.hidden ? 'none' : '';
    if (!pose || double.hidden) return;
    double.x = pose.x * width;
    double.y = (pose.y - 1) * height;
    node.classList.toggle('napping', pose.sleep);
    node.setAttribute('transform', `translate(${double.x} ${double.y}) scale(${pose.left ? -0.9 : 0.9} .9)`);
  });
  today.push(
    people.map((a) => ({
      x: a.x / width,
      y: a.y / height,
      left: a.left,
      sleep: !!a.rest,
      hidden: a.free || a.x < 0 || a.x > width || a.y < 0 || a.y > height,
    })),
  );
}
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
const garden = creator(
  () => panel.close(),
  order,
  (pieces) => {
    for (const id of nearby.keys())
      if (id.startsWith('item')) {
        nearby.delete(id);
        delete map[id];
      }
    const existing = new Map(fauna.splice(pets.length).map((a) => [a.name, a]));
    createdSpecies.clear();
    for (const [id, p] of Object.entries(pieces)) {
      if (p.kind in animals) {
        createdSpecies.set(id, p.kind);
        names[id] = names[p.kind]!;
        const origin = garden.position(id);
        const a = existing.get(id) ?? { ...animal(id), ...origin, goal: origin };
        fauna.push(a);
        move(id, a.x, a.y, 0.85);
      } else if (foods.includes(p.kind)) {
        nearby.set(id, p.kind);
        map[id] = [p.x * width, p.y * height];
      }
    }
  },
  (id) => {
    const index = fauna.findIndex((a) => a.name === id);
    if (index >= pets.length) fauna.splice(index, 1);
    delete names[id];
    for (const a of people)
      if (a.location === id || a.task === id) {
        a.task = '';
        a.location = '';
        a.rest = 0;
      }
  },
);
function layout() {
  const w = width,
    h = height;
  width = phone.matches ? 760 : 1300;
  height = phone.matches ? 1250 : 780;
  map = phone.matches
    ? {
        banana: [624, 392, 0.78],
        tree: [128, 349, 0.76],
        gold: [107, 680, 1],
        pom: [658, 695, 0.85],
        vine: [600, 1150],
        pond: [155, 1100],
        gate: [373, 285, 0.96],
        god: [1230, 459, 0.88],
        computer: [1112, 469, 0.9],
        bed0: [130, 862],
        bed1: [386, 1184],
        bed2: [625, 905],
      }
    : {
        banana: [1137, 340, 0.94],
        tree: [173, 367],
        gold: [426, 264, 0.77],
        pom: [894, 283, 0.86],
        vine: [1164, 606],
        pond: [171, 630],
        gate: [641, 241, 0.87],
        god: [1720, 395],
        computer: [1589, 397],
        bed0: [393, 577],
        bed1: [673, 722],
        bed2: [921, 545],
      };
  view.layout(width, height);
  const { art, places } = outskirts(width, height);
  $('groves').innerHTML = art;
  nearby.clear();
  for (const { id, kind, x, y } of places) {
    nearby.set(id, kind);
    map[id] = [x, y];
    interact(id, names[kind]!, () => order(kind, id));
  }
  garden.layout(width, height);
  move('display', ...map.computer!);
  move('present', spot('computer').x + 81, spot('computer').y + 26, 1.35);

  $('grass').innerHTML = landscape(width, height);
  for (const [id, coords] of Object.entries(map)) if (!nearby.has(id)) move(id, ...coords);
  for (const a of [...people, ...fauna]) {
    a.x *= width / w;
    a.y *= height / h;
    const goal = 'goal' in a ? a.goal : a.point;
    goal.x *= width / w;
    goal.y *= height / h;
  }
}
layout();
phone.onchange = () => {
  layout();
  if (time < 2) positionAnimals();
};
const panel = inspect(order);
let joyUntil = 0,
  sadUntil = 0,
  replyAt = 0,
  reply = '',
  bubbleWidth = 200;
function blame(i: number, line: string, answer: string) {
  say(i, line, 2.4);
  sadUntil = time + 9;
  replyAt = time + 2.5;
  reply = answer;
}
function say(i: number, line: string, duration = 3) {
  if (replyAt && time < replyAt && i !== 2 && time > 0 && !won) return;
  replyAt = 0;
  voice = i;
  until = time + duration;
  $('line').textContent = line;
  $('line').style.fontSize = Math.min(29, 715 / line.length) + 'px';
  bubbleWidth = ($('line') as unknown as SVGTextElement).getComputedTextLength() / 2 + 18;
}
function reset() {
  if (today.length > 1) yesterday = today;
  today = [];
  panel.close();
  view.center();
  sadUntil = joyUntil = replyAt = 0;
  for (const a of people) {
    if (day && time >= 15) change(a, 'Gnosis', a.trait === 'Curious' ? 20 : 14);
    a.autonomous = true;
    a.offered = false;
    a.rest = 0;
  }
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
      location: '',
      drops: 0,
      boost: 0,
      dance: 0,
      idle: 0,
      left: !!i,
      apple: false,
      metEcho: false,
      free: false,
    }),
  );
  positionAnimals();
  day++;
  say(0, day === 1 ? 'Eve, why is there a gate?' : remember || 'Morning, Eve. Again.', 5);
}
function positionAnimals() {
  fauna.forEach((a, i) => {
    const key = ['tree', 'vine', 'pond'][i] ?? 'out' + (i - 3) + '_0';
    const origin = createdSpecies.has(a.name) ? garden.position(a.name) : spot(key);
    if (nearby.get(key) === 'pond' && !swims(a.name)) origin.y += 86;
    Object.assign(a, origin, { wait: 0, goal: origin, left: false, lured: false });
  });
}
function interact(id: string, name: string, fn: () => void) {
  const node = $(id);
  node.setAttribute('role', 'button');
  node.setAttribute('aria-label', name);
  node.tabIndex = 0;
  const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
  title.textContent = name;
  node.prepend(title);
  node.onfocus = () => {
    if (!node.matches(':focus-visible')) return;
    const rect = node.getBoundingClientRect();
    if (rect.left < 0 || rect.top < 0 || rect.right > innerWidth || rect.bottom > innerHeight) {
      const page = document.querySelector<SVGSVGElement>('#page')!;
      const point = new DOMPoint(rect.x + rect.width / 2, rect.y + rect.height / 2).matrixTransform(
        page.getScreenCTM()!.inverse(),
      );
      view.focus(point);
    }
  };
  node.onclick = fn;
  node.onkeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  };
}
function order(id: string, location = id) {
  panel.close();
  if (won) return;
  const a = people[selected]!;
  if (id === 'auto') {
    if (a.rest || (a.task && a.autonomous)) return;
    a.location = '';
    a.task = '';
    a.idle = 6;
    a.autonomous = true;
    say(selected, 'My turn.');
    return;
  }
  if (id === 'talk' && people[1 - selected]!.free) return;
  if (id === 'gate') {
    if (!openGate()) {
      say(selected, 'Try the flowers. Or 75 gnosis.');
      return;
    }
    const responses = people.map((b, i) => atGate(b, people[1 - i]!, people[1 - i]!.free));
    let spoke = false;
    for (const i of [selected, 1 - selected]) {
      const b = people[i]!;
      if (b.free) continue;
      const result = responses[i]!;
      if (result === 'leave') {
        b.task = 'gate';
        b.location = '';
        b.autonomous = false;
        b.idle = 0;
      } else {
        if (b.task === 'gate') b.task = '';
        if (!b.rest && (result === 'eat' || result === 'sleep')) {
          b.task = result === 'eat' ? b.food : 'nap';
          b.location = '';
          b.autonomous = true;
          b.idle = 0;
        }
        if (spoke) continue;
        b.memory = {
          stay: 'I can’t leave him here alone.',
          wait: 'I’ll wait for ' + cast[1 - i] + '.',
          eat: 'I need breakfast first.',
          sleep: 'Let me sleep first.',
        }[result];
        say(i, b.memory, 4);
        spoke = true;
      }
    }
    if (!spoke) say(selected, 'Come on!');
    return;
  }
  const need = urgent(a);
  if (need && id !== need && !(need === a.food && foods.includes(id))) {
    say(selected, need === 'nap' ? 'I can’t keep my eyes open.' : 'I need to eat first.');
    a.location = '';
    a.task = need;
    a.autonomous = true;
    return;
  }
  const woke = a.rest > 0;
  const interrupted =
    woke ||
    a.task === 'gift' ||
    (foods.includes(a.task) && (a.task !== id || (a.location && location !== a.location)));
  if (woke && id === 'nap') return;
  if (interrupted) {
    const other = people[1 - selected]!;
    interrupt(
      a,
      other,
      other.free ? Infinity : Math.hypot(a.x - other.x, a.y - other.y),
      woke ? 'nap' : a.task === 'gift' ? 'gift' : 'food',
    );
  }
  a.location = location;
  const gift = a.task === 'gift';
  a.rest = 0;
  a.autonomous = false;

  a.task = id;
  a.idle = 0;
  if (woke) blame(selected, 'You made sleep. Let me use it.', 'I thought you liked mornings.');
  else if (gift) blame(selected, 'Fine. Keep your stupid garden.', 'Was that for me?');
  else if (interrupted) blame(selected, 'He invented hunger. Then this.', 'I put apples everywhere.');
  else if (plots.includes(id)) say(selected, a.drops ? 'I’ll water it.' : 'First, the pond.', 1.7);
}
for (const id of [...plots, ...homeFoods, 'pond', 'gate']) interact(id, names[id]!, () => order(id));
cast.forEach((id, i) =>
  interact(id, id, () => {
    if (won || people[i]!.free) return;
    selected = i;
    const a = people[i]!;
    const frame = document.querySelector<SVGSVGElement>('#page')!.viewBox.baseVal;
    panel.show(a.x < frame.x + frame.width / 2);
    if (a.needs.Gnosis >= 75) say(i, 'I can see the edge of the page.');
  }),
);
people.forEach((a, i) => {
  $('find' + i).onclick = () => {
    panel.close();
    selected = i;
    view.focus(a);
  };
});
interact('god', names.god!, () =>
  say(
    2,
    won
      ? 'I made all this for you.'
      : openGate()
        ? 'Please don’t open it.'
        : time > 65
          ? 'The sun is nearly down.'
          : 'I made a world. They want out.',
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
  order('walk');
  Object.assign(people[selected]!, {
    point: { x: clamp(p.x, -width + 30, 2 * width - 30), y: clamp(p.y, -height + 205, 2 * height - 15) },
  });
};
function openGate() {
  return blooms.every((v) => v > 0) || people.some((a) => a.needs.Gnosis >= 75);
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
  const person = people[i]!;
  if (id in uses) {
    const p = garden.position(person.location);
    return { x: p.x + (i ? 1 : -1) * (id === 'Sofa' ? 40 : 89), y: p.y + (id === 'Sofa' ? 6 : 23) };
  }
  if (id === 'gift') return { x: spot('computer').x - 118, y: spot('computer').y + 79 };
  let site = id;
  if (nearby.get(person.location) === id) site = person.location;
  else if (person.autonomous || person.task !== id) {
    for (const [remote, kind] of nearby) {
      if (kind !== id) continue;
      const distance = (key: string) => Math.hypot(person.x - spot(key).x, person.y - spot(key).y);
      if (distance(remote) < distance(site)) site = remote;
    }
  }
  const point = spot(site);
  point.x = clamp(
    point.x + (i ? 1 : -1) * (id === 'gate' ? 34 : plots.includes(id) ? 103 : 64),
    -width + 48,
    2 * width - 48,
  );
  point.y += id === 'pond' ? 18 : id === 'gate' ? 0 : 20;
  return point;
}
function decide(i: number) {
  const a = people[i]!;
  a.autonomous = true;
  a.idle = 0;
  a.location = '';
  a.task = choose(a);
  const other = people[1 - i]!;
  if (a.task === 'talk' && other.free) a.task = a.pet;
  if (
    !a.task &&
    a.apple &&
    !other.free &&
    !other.rest &&
    other.needs.Fullness < 45 &&
    a.needs.Affection >= 55
  )
    a.task = 'talk';
  const kind = a.task === 'nap' ? 'Sofa' : a.task === a.food ? 'Table' : a.task === a.pet ? 'Radio' : null;
  if (kind && !urgent(a)) {
    const item = garden.nearest(kind, a);
    if (item) {
      a.task = kind;
      a.location = item;
    }
  }
  // A new neighbor can be more interesting than a long trip to a favorite pet.
  if (a.task === a.pet) {
    const local = fauna.find((b) => createdSpecies.has(b.name) && Math.hypot(a.x - b.x, a.y - b.y) < 225);
    if (local) a.task = local.name;
  }
  if (a.task === a.pet) {
    const dist = (b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
    a.task = fauna.filter((b) => speciesOf(b.name) === a.pet).sort((b, c) => dist(b) - dist(c))[0]!.name;
  }
  if (!a.task && wantsGift(a) && !people.some((b) => b.keepsake || b.task === 'gift')) {
    a.task = 'gift';
    a.offered = true;
  }
  if (!a.task) {
    const bed = plots.find((bed, k) => !blooms[k] && !people.some((other) => other.task === bed));
    if (bed && !openGate() && a.needs.Affection > 50 && blooms.some((v) => v > 0)) a.task = bed;
    else {
      a.task = 'walk';
      a.point = {
        x: clamp(a.x + Math.random() * 400 - 200, -width + 50, width * 2 - 50),
        y: clamp(a.y + Math.random() * 240 - 120, -height + 215, 2 * height - 30),
      };
    }
  }
  if (time < until) return;
  if (a.task === 'gift') say(i, 'Does he get a lunch break?');
  else if (a.task === 'nap') say(i, 'I’ll just close my eyes.');
  else if (a.task === a.food)
    say(
      i,
      a.lastMeal === a.food
        ? 'Even breakfast repeats.'
        : i
          ? 'I want a pomegranate.'
          : 'I could eat a whole tree.',
    );
  else if (a.task === 'talk') say(i, 'Can I tell you something?');
  else if (pets.includes(a.task) || createdSpecies.has(a.task))
    say(i, createdSpecies.has(a.task) ? 'Who made you?' : i ? 'Here, bunny.' : 'Where’s my duck?');
  else if (plots.includes(a.task)) say(i, 'I’ll help.');
}
function updatePerson(i: number) {
  const a = people[i]!;
  if (a.free) return;
  const diamond = $(a.name).querySelector<SVGGElement>('.diamond')!;
  diamond.style.display = i === selected ? '' : 'none';
  diamond.setAttribute('transform', a.rest ? 'translate(0 26)' : '');
  $(a.name).classList.toggle('aware', a.needs.Gnosis >= 75);

  const other = people[1 - i]!;
  $(a.name).classList.toggle('dancing', time < a.dance && !a.rest && !a.task);
  live(a, dt, !!a.task && a.task !== 'nap');
  $(a.name).classList.toggle('napping', a.rest > 0);
  if (a.rest > 0) {
    if (i === selected) $('target').style.display = 'none';
    a.rest = Math.max(0, a.rest - dt);
    if (!a.rest) {
      a.task = '';
      a.idle = 4;
    }
    return;
  }
  if (!a.task && (a.idle > 5 || urgent(a))) decide(i);
  if (a.task === 'nap') {
    if (voice === i && !a.autonomous) until = 0;
    a.rest = 6;
    $(a.name).classList.remove('walking');
    if (i === selected) $('target').style.display = 'none';
    return;
  }

  const plot = plots.indexOf(a.task);
  const id = plot >= 0 && !a.drops ? 'pond' : a.task;
  const double = doubles.find((d) => d.name === id);
  if (double?.hidden) {
    a.task = '';
    say(i, 'Where did I go?');
    return;
  }
  const peer = id === 'talk' ? other : (double ?? fauna.find((p) => p.name === id));
  const goal = peer
    ? { x: clamp(peer.x + (a.x < peer.x ? -74 : 74), -width + 38, 2 * width - 38), y: peer.y }
    : id === 'walk'
      ? a.point
      : id
        ? destination(id, i)
        : a;
  if (i === selected) {
    $('target').style.display = id ? '' : 'none';
    move('target', goal.x, goal.y);
  }
  const arrived = walk(
    a,
    goal,
    (time < a.boost ? 235 : 133) * (a.needs.Energy < 22 ? 0.68 : 1),
    i === selected ? 0.95 : 0.87,
  );

  if (!id) {
    a.idle += dt;
    return;
  }
  const closeEnough = peer && Math.hypot(peer.x - a.x, peer.y - a.y) < 85;
  if (!arrived && !closeEnough) {
    if (peer) {
      a.idle += dt;
      if (a.idle > 14) {
        a.task = '';
        a.idle = 0;
        say(i, 'Wait for me next time.');
      }
    }
    return;
  }
  a.idle = 0;
  const repeat = foods.includes(id) && eat(a, id);
  if (id in uses) {
    const kind = id as Kind;
    if (kind === 'Sofa') {
      a.rest = 5;
      change(a, 'Energy', 18);
      say(i, 'Five more minutes.');
    } else if (kind === 'Radio') {
      change(a, 'Fun', 48);
      a.dance = time + 4;
      if (!other.free && !other.rest && Math.hypot(a.x - other.x, a.y - other.y) < 300) {
        change(other, 'Fun', 23);
        change(a, 'Company', 24);
        change(other, 'Company', 24);
        other.dance = time + 4;
      }
      say(i, 'I know the next song.');
    } else if (kind === 'Table') {
      change(a, 'Fullness', 38);
      say(i, 'Who keeps filling this bowl?');
    } else {
      change(a, 'Gnosis', 16);
      a.memory = 'My reflection blinked first.';
      say(i, a.memory);
    }
  } else if (double) {
    a.memory = echoes[i] === id ? 'I caught up to yesterday.' : 'I saw two of ' + cast[1 - i] + '.';
    if (!a.metEcho) {
      change(a, 'Gnosis', 35);
      a.metEcho = true;
    }
    say(i, a.memory, 4);
  } else if (id === 'gift') {
    give(a);
    joyUntil = time + 8;
    sadUntil = 0;
    say(2, 'I didn’t make this one.', 4);
  } else if (id === 'talk') {
    const result = talk(a, other);
    if (other.task === 'talk') {
      other.task = '';
      other.idle = 0;
    }
    a.left = a.x > other.x;
    other.left = !a.left;
    if (result === 'rejected') say(1 - i, 'Can this wait?');
    else if (result === 'shared') say(1 - i, 'You remembered I was hungry.');
    else if (result === 'heard')
      say(a.memory.startsWith('Apparently') ? 1 - i : i, 'He moved my legs. I swear.');
    else if (result === 'remember') say(i, 'We had this talk yesterday.');
    else say(i, a.needs.Affection > 70 ? 'I’d pick you again.' : 'Do you ever dream of outside?');
  } else if (pets.includes(id) || createdSpecies.has(id)) {
    change(a, 'Fun', a.pet === speciesOf(id) ? 52 : 33);
    change(a, 'Company', 11);
    const pet = fauna.find((p) => p.name === id)!;
    pet.wait = 3;
    const kind = speciesOf(id);
    if (kind === 'Platypus') change(a, 'Gnosis', 8);
    const reaction: Record<string, string> = {
      Duck: 'He made you waterproof.',
      Platypus: 'He ran out of duck parts.',
      Frog: 'You knew it would rain?',
      Snail: 'Take your time. We have forever.',
    };
    say(i, reaction[kind] ?? 'You’re real, right?');
  } else if (id === 'pond') {
    a.drops = Math.max(a.drops, 1);
    if (plot >= 0) return;
  } else if (plot >= 0) {
    change(a, 'Fun', 6);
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
    say(i, blooms.some((v) => v) ? 'It keeps the flowers alive.' : 'I remember eating this tomorrow.');
  } else if (id === 'banana') {
    change(a, 'Fun', 22);
    say(i, 'It comes in its own wrapper.');
  } else if (id === 'pear') {
    change(a, 'Energy', 36);
    say(i, 'I can walk all day.');
  } else if (id === 'fig') {
    change(a, 'Gnosis', 20);
    say(i, yesterday.length ? 'Yesterday is north of here.' : 'I remember doing this.');
  } else if (id === 'vine') {
    lure = time + 14;
    const vine = spot(nearby.get(a.location) === 'vine' ? a.location : 'vine');
    fauna
      .filter((pet, k) => k < 3 || Math.hypot(pet.x - vine.x, pet.y - vine.y) < 650)
      .forEach((pet, k) => {
        pet.wait = 0;
        pet.lured = true;
        pet.goal = { x: vine.x + 70 * (k - 1), y: vine.y + 56 };
      });
    say(i, 'They love grapes.');
  } else if (id === 'gate') {
    if (!openGate()) {
      say(i, 'It shut again.');
      for (const b of people) if (b.task === 'gate') b.task = '';
      return;
    }
    a.free = true;
    panel.close();
    selected = 1 - i;
    won = other.free;
    replyAt = 0;
    if (won) {
      remember = 'You brought us back.';
      say(2, 'Who will I make tomorrow for?', 1000);
    } else if (other.task !== 'gate') {
      if (other.task === 'talk') other.task = '';
      other.memory = a.name + ' went through without me.';
      change(other, 'Company', -25);
      change(other, 'Gnosis', 12);
      if (!other.rest) say(selected, other.memory, 4);
    }
    $('target').style.display = 'none';
  }
  if (repeat) blame(i, 'A whole universe. Same lunch.', 'You said it was your favorite.');
  a.task = '';
}
[...pets, ...echoes].forEach((name) => interact(name, names[name]!, () => order(name)));
function tick() {
  if (garden.active) return;
  if (!won) time += dt;
  if (replyAt && time >= replyAt) say(2, reply);
  $('god').classList.toggle('sad', won || time < sadUntil);
  $('god').classList.toggle('joy', time < joyUntil);
  $('present').style.display = people.some((a) => a.keepsake) ? '' : 'none';
  const focus = people[selected]!;
  const activity = focus.rest ? 'Sleeping' : focus.task ? names[focus.task]!.split(' · ')[0] : 'Idle';
  panel.render(
    focus,
    activity + (focus.task && focus.autonomous ? ' · own choice' : ''),
    people[1 - selected]!.free,
  );

  if (time >= 90 && !won) {
    const adam = people[0]!;
    remember = adam.rest
      ? 'I was just falling asleep.'
      : adam.task === 'talk'
        ? 'What was I saying?'
        : openGate()
          ? 'We were so close.'
          : blooms.some((v) => v)
            ? 'They were alive a moment ago.'
            : 'Same sun. Same morning.';
    reset();
  }
  if (!won) replay();
  move('sun', 44 + ((width - 88) * time) / 90, 44 - 15 * Math.sin((time / 90) * Math.PI), 0.78);
  if (day > 1 && time >= 16 && time < 16 + dt && until < time) say(selected, 'I saw us up north.');
  if (time >= 75 && time < 75 + dt) say(2, 'Time to start again.', 4);
  $('sun').style.stroke = time > 75 ? '#bf1717' : 'black';
  plots.forEach((_, i) => {
    if (!won) blooms[i] = Math.max(0, blooms[i]! - dt);
    const value = blooms[i]!;
    $('stem' + i).setAttribute('transform', `rotate(${-60 * (1 - Math.min(1, value / 9))})`);
    $('stem' + i).style.filter = $('seal' + i).style.filter = value ? '' : 'grayscale(1)';
  });
  const revealed = people.some((a) => a.needs.Gnosis >= 75);
  if (revealed && $('doors').style.display !== 'none' && !won)
    say(
      people.findIndex((a) => a.needs.Gnosis >= 75),
      'There was never a lock.',
      4,
    );
  $('doors').style.display = openGate() ? 'none' : '';
  people.forEach((a, i) => {
    if (!won) updatePerson(i);
    const hand =
      a.task === 'gift' || (a.task === 'talk' && a.apple)
        ? snack
        : a.drops > 1
          ? water + '<g transform="translate(20 6) scale(.8)">' + water + '</g>'
          : a.drops
            ? water
            : a.apple
              ? snack
              : '';
    if ($('hand' + i).dataset.item !== hand) {
      $('hand' + i).innerHTML = hand;
      $('hand' + i).dataset.item = hand;
    }
    $(a.name).style.visibility = a.free ? 'hidden' : 'visible';
  });
  fauna.forEach((a, i) => {
    const species = speciesOf(a.name);
    const scale = createdSpecies.has(a.name) ? 0.85 : 0.72;
    if (a.wait > 0) {
      a.wait -= dt;
      walk(a, a, 0, scale);
      return;
    }
    if (time >= lure) a.lured = false;
    const speed = species === 'Snail' ? 13 : species === 'Frog' ? 62 : 31 + (i % 3) * 6;
    if (!walk(a, a.goal, a.lured ? 121 : speed, scale)) return;
    a.wait = 1 + Math.random() * 3;
    if (a.lured) return;
    const aquatic = swims(a.name);
    if (createdSpecies.has(a.name)) {
      const nest = garden.position(a.name);
      const ponds = ['pond', ...[...nearby].filter(([, kind]) => kind === 'pond').map(([key]) => key)];
      const pool = ponds.map(spot).find((p) => Math.hypot(nest.x - p.x, nest.y - p.y) < 460);
      const swim = aquatic && pool && Math.random() < 0.6;
      const center = swim ? pool : nest;
      a.goal = {
        x: clamp(center.x + (Math.random() - 0.5) * (swim ? 154 : 440), -width + 60, 2 * width - 60),
        y: clamp(center.y + (Math.random() - 0.5) * (swim ? 48 : 290), -height + 75, 2 * height - 20),
      };
    } else {
      const key =
        i >= 3
          ? 'out' + (i - 3) + '_' + Math.floor(Math.random() * (zones[i - 3]!.length - 2))
          : Math.random() < 0.35
            ? 'pond'
            : homeFoods[Math.floor(Math.random() * homeFoods.length)]!;
      const place = spot(key);
      if ((key === 'pond' || nearby.get(key) === 'pond') && !aquatic) place.y += 78;
      a.goal = { x: place.x + Math.random() * 116 - 58, y: place.y + Math.random() * 54 };
    }
  });
  $('speech').style.display = until > time ? '' : 'none';
  const person = people[voice];
  const sx = person?.x ?? spot('god').x;
  const sy = person ? person.y - 239 : spot('god').y - 320;
  const frame = document.querySelector<SVGSVGElement>('#page')!.viewBox.baseVal;
  people.forEach((a, i) => {
    const button = $('find' + i);
    const dx = a.x - frame.x,
      dy = a.y - 95 - frame.y;
    button.hidden = a.free || (dx >= 10 && dx <= frame.width - 10 && dy >= 10 && dy <= frame.height - 10);
    if (!button.hidden)
      button.textContent = (dx < 0 ? '← ' : dx > frame.width ? '→ ' : dy < 10 ? '↑ ' : '↓ ') + a.name;
  });
  const x = clamp(sx, frame.x + bubbleWidth + 12, frame.x + frame.width - bubbleWidth - 12),
    y = clamp(
      sy,
      frame.y +
        Math.max(
          voice === 2 ? 82 : 55,
          sx + bubbleWidth > frame.x + frame.width * (1 - 340 / window.innerWidth)
            ? 34 + (32 * frame.width) / window.innerWidth
            : 0,
        ),
      frame.y + frame.height - 44,
    );
  if (
    person?.free ||
    sx < frame.x ||
    sx > frame.x + frame.width ||
    sy + 100 < frame.y ||
    sy > frame.y + frame.height
  )
    $('speech').style.display = 'none';
  $('hint').hidden = view.moved || (!won && (time > 8 || day > 1));
  const hint = won ? 'Someone’s still here →' : '↔ Drag to explore';
  if ($('hint').textContent !== hint) $('hint').textContent = hint;

  move('speech', x, y);
  const r = bubbleWidth;
  const tip = clamp(sx - x, -r + 6, r - 6);
  const tail = clamp(tip, -r + 40, r - 40);
  $('balloon').setAttribute(
    'd',
    `M${-r} -9Q${-r + 1} -35 ${-r + 30} -34Q0 -37 ${r - 23} -33Q${r + 5} -32 ${r} -4Q${r} 15 ${r - 28} 13L${tail + 12} 14L${tip} 34L${tail - 7} 14L${-r + 25} 14Q${-r} 14 ${-r} -9Z`,
  );
}
reset();
tick();
setInterval(tick, dt * 1000);
