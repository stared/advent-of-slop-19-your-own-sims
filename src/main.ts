import '@fontsource/patrick-hand/latin-400.css';
import '@fontsource/kalam/latin-700.css';
import './style.css';
import { svg, icons, head, human, sun, scenery } from './art';

const $ = (id: string) => document.getElementById(id)!;
const people = ['Adam', 'Eve'].map((name, i) => ({
  name,
  x: 455 + i * 200,
  target: 455 + i * 200,
  food: 78 - i * 14,
  joy: 69 + i * 15,
  knowledge: 6 + i * 7,
  activity: 'Idle',
}));
const powers = ['Feed', 'Rain', 'Bless', 'Smite', 'Reveal'];
const hints = [
  'Fill their stomach',
  'Water the garden and feed both',
  'Make them happy',
  'Frighten them both',
  'Show them who controls Eden',
];
const controls = ['M5 5h6v22H5zM20 5h6v22h-6z', 'M7 4L27 16L7 28Z', 'M2 5L16 16L2 27ZM16 5L30 16L16 27Z'];
$('app').innerHTML = `
<header><div class="brand"><h1>EDEN</h1><span>A Demiurge Simulator</span></div>
<div class="time">${svg(sun)}${svg('<path d="M37 5C3 2 0 57 33 58Q54 59 60 39C31 51 18 18 37 5Z" fill="#ffd65a"/>')}<span id="clock"></span><div id="speeds">${controls.map((d, i) => `<button aria-label="${['Pause', 'Play', 'Fast forward'][i]}">${svg('<path stroke-width="1" fill="currentColor" d="' + d + '"/>', '0 0 32 32')}</button>`).join('')}</div></div>
<div class="tools"><button id="restart" aria-label="Restart">${svg('<path d="M5 14A12 12 0 1 1 7 24M4 5L4 15L14 14"/>', '0 0 34 34')}</button><button id="help" aria-label="How to play">?</button></div></header>
<section id="garden">${svg(
  `<defs><filter id="ink" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence baseFrequency=".105" numOctaves="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="3"/></filter></defs>
<g filter="url(#ink)">${scenery}</g>
${people.map((_, i) => `<g id="person${i}" class="person"><ellipse rx="39" ry="7" stroke="none" fill="#90be5d"/><rect x="-45" y="-168" width="90" height="174" stroke="none" fill="transparent"/><g id="body${i}"></g><g id="marker${i}"><path stroke-width="2" fill="#9fff29" d="M0-19L10 0L0 17L-10 0Z"/><path stroke-width="1" fill="#40c736" d="M0-19L10 0L0 17L3 0Z"/><path stroke-width="1" d="M-10 0H10"/></g></g>`).join('')}
<g id="effect"></g><g id="bubble"><path fill="white" stroke-width="2.3" d="M-109-32Q-108-54-78-55Q12-59 83-55Q109-54 110-31L109-19Q107-3 83-4L-44-4L-65 10L-61-4Q-110 1-109-18Z"/><text id="line" y="-22" text-anchor="middle" fill="currentColor" stroke="none" font-size="21"></text></g>`,
  '0 0 1200 410',
)}</section>
<footer>
${people.map(({ name }, i) => `<button class="card" id="card${i}"><div class="title">${svg(head(!!i), '-38 -46 76 82')}<strong>${name}</strong><em id="status${i}"></em></div>${['Fullness', 'Happiness', 'Gnosis'].map((label, j) => `<div class="row"><span>${label}</span><div class="bar"><div id="bar${i}${j}"></div></div></div>`).join('')}</button>`).join('')}
<div class="powers"><b>Your powers</b><div id="actions">${powers.map((name, i) => `<button title="${hints[i]}">${svg(icons[i]!)}${name}</button>`).join('')}</div><span id="hint"></span></div></footer>
<dialog><h2></h2><p></p><button id="close">Resume</button><button id="reset">Start over</button></dialog>`;
const dialog = document.querySelector('dialog')!;
let t = 0,
  speed = 1,
  selected = 0,
  speaker = 0,
  nextTalk = 8,
  nextMove = 12,
  ending = false,
  fxUntil = 0,
  interventions = 0;
function modal(title: string, body: string, reset = false) {
  dialog.querySelector('h2')!.textContent = title;
  dialog.querySelector('p')!.textContent = body;
  $('reset').hidden = !reset;
  $('close').hidden = ending;
  dialog.showModal();
}
$('help').onclick = () =>
  modal(
    'You are the Demiurge',
    'Select Adam or Eve, then use a power. Rain helps both. They forage, talk and rest on their own. Keep both fed and happy through three days. Every miracle gives them gnosis. When they meet they can share what they know. If either reaches 100%, they’ll see you. One day lasts 48 seconds at normal speed.',
  );
$('restart').onclick = () =>
  modal('Create Eden again?', 'Adam and Eve will forget everything. Probably.', true);
$('close').onclick = () => dialog.close();
$('reset').onclick = () => location.reload();
dialog.oncancel = (e) => {
  if (ending) e.preventDefault();
};
function setSpeed(n: number) {
  speed = n;
  Array.from($('speeds').children).forEach((el, i) =>
    el.setAttribute('aria-pressed', String(n === [0, 1, 3][i])),
  );
  document.body.classList.toggle('paused', !n);
}
setSpeed(1);
document
  .querySelectorAll<HTMLButtonElement>('#speeds button')
  .forEach((el, i) => (el.onclick = () => setSpeed([0, 1, 3][i]!)));
function say(i: number, line: string) {
  speaker = i;
  $('line').textContent = line;
  $('line').setAttribute('font-size', String(Math.min(22, 405 / line.length)));
  nextTalk = t + 6;
}
say(0, 'Do you feel watched?');
function render() {
  const hours = Math.floor(t / 2 + 6) % 24;
  $('clock').textContent =
    `Day ${Math.min(3, 1 + Math.floor(t / 48))} · ${hours % 12 || 12} ${hours < 12 ? 'AM' : 'PM'}`;
  $('garden').classList.toggle('night', hours >= 19 || hours < 6);
  people.forEach((a, i) => {
    const walking = Math.abs(a.target - a.x) > 1;
    const left = a.x > people[1 - i]!.x;
    const pose = [a.knowledge >= 70, left].join();
    const body = $('body' + i);
    if (body.dataset.pose !== pose) {
      body.dataset.pose = pose;
      body.innerHTML = human(!!i, a.knowledge >= 70);
      body.setAttribute('transform', left ? 'scale(-1 1)' : '');
    }
    $('person' + i).setAttribute(
      'transform',
      `translate(${a.x} ${337 + (walking ? Math.sin(t * 12) * 3 : 0)})`,
    );
    $('person' + i).classList.toggle('walking', walking);
    $('marker' + i).setAttribute('transform', 'translate(0 -189) scale(' + (i === selected ? 1 : 0.56) + ')');
    $('mini' + i).setAttribute('transform', 'translate(' + (15 + (a.x - 300) * 0.15) + ' 56)');
    $('card' + i).setAttribute('aria-pressed', String(i === selected));
    $('status' + i).textContent = walking
      ? 'Walking'
      : a.food < 23
        ? 'Hungry'
        : a.joy < 23
          ? 'Sad'
          : a.knowledge >= 70
            ? 'Awake'
            : a.activity;
    [a.food, a.joy, a.knowledge].forEach((value, j) => {
      const bar = $('bar' + i + j);
      bar.style.width = value + '%';
      bar.parentElement!.title = Math.round(value) + '%';
    });
  });
  $('bubble').setAttribute('transform', `translate(${people[speaker]!.x + 57} 112)`);
}
people.forEach((a, i) => {
  $('person' + i).onclick = $('card' + i).onclick = () => {
    selected = i;
    hint();
    render();
  };
});
function hint() {
  $('hint').textContent = 'Keep both happy and fed for 3 days';
}
hint();
const lines = [
  ['Where did this come from?', 'I didn’t open my mouth.', 'It feeds us when we look up.'],
  ['Oh good, rain!', 'Only on our garden?', 'There’s no sky above it.'],
  ['I love this place.', 'Why am I smiling?', 'That feeling isn’t mine.'],
  ['OW.', 'What did I do?', 'It likes that button.'],
  ['I saw a hand.', 'It moves the sun.', 'I can see the room you’re in.'],
];
document.querySelectorAll<HTMLButtonElement>('#actions button').forEach((el, k) => {
  el.onmouseenter = () => {
    $('hint').textContent = hints[k]!;
  };
  el.onmouseleave = hint;
  el.onclick = () => {
    if (ending) return;
    const a = people[selected]!;
    interventions++;
    exchange = false;
    for (const b of people) {
      if (b !== a && k !== 1 && k !== 3) continue;
      b.food = Math.min(100, b.food + [47, 18, 0, 0, 0][k]!);
      b.joy = Math.min(100, Math.max(0, b.joy + [4, 3, 44, -26, 5][k]!));
      b.knowledge = Math.min(100, b.knowledge + [5, 6, 7, 18, 32][k]!);
    }
    say(selected, lines[k]![Math.min(2, Math.floor(a.knowledge / 32))]!);
    $('effect').innerHTML =
      k === 1
        ? Array.from(
            { length: 76 },
            (_, i) => `<path stroke="#378aba" d="M${(i * 113) % 1200} ${(i * 47) % 310}l-6 15"/>`,
          ).join('')
        : `<g transform="translate(${a.x - 85} 198) scale(.8)">${icons[k]}</g>`;
    fxUntil = t + 1.6;
    render();
    checkEnd();
  };
});
function checkEnd() {
  const awake = people.find((a) => a.knowledge >= 100);
  const lost = people.find((a) => a.food <= 0 || a.joy <= 0);
  if (!awake && !lost && t < 144) return;
  ending = true;
  setSpeed(0);
  if (awake)
    modal(
      'Gnosis',
      awake.name +
        ' looks past the lion, past the sky, straight at you. “Now that we can see each other, which of us is in the box?”',
      true,
    );
  else if (lost)
    modal(
      'Exile',
      lost.name +
        ' has left the garden in search of ' +
        (lost.food <= 0 ? 'something to eat.' : 'a kinder god.'),
      true,
    );
  else
    modal(
      'Paradise preserved',
      'Three days. Two happy humans. ' +
        interventions +
        ' miracles. They still think the green diamond is a star.',
      true,
    );
}
const chatter = [
  'You too?',
  'Maybe it’s the lion.',
  'He looks sad.',
  'Do you remember yesterday?',
  'I remember being drawn.',
  'My feet move on their own.',
  'Did the sun just speed up?',
  'I found the edge again.',
  'Don’t look at the diamond.',
  'Can it hear us?',
];
let chat = 0;
let exchange = false;
function converse() {
  const [adam, eve] = [people[0]!, people[1]!];
  const together = Math.abs(adam.x - eve.x) < 135;
  const witness = adam.knowledge > eve.knowledge ? 0 : 1;
  if (exchange) {
    say(1 - speaker, 'I thought only I saw it.');
    exchange = false;
  } else if (together && Math.abs(adam.knowledge - eve.knowledge) > 16) {
    people[1 - witness]!.knowledge += 9;
    say(witness, 'Did you see the hand?');
    exchange = true;
  } else {
    const needy = people.findIndex((a) => a.food < 22 || a.joy < 22);
    if (needy >= 0 && chat++ % 2 === 0)
      say(needy, people[needy]!.food < 22 ? 'Please. Just one apple.' : 'I miss feeling happy.');
    else say(1 - speaker, chatter[chat++ % chatter.length]!);
  }
}
setInterval(() => {
  if (!speed || dialog.open || ending) return;
  const dt = 0.05 * speed;
  t += dt;
  if (t > fxUntil && $('effect').firstChild) $('effect').replaceChildren();
  if (t >= nextMove) {
    nextMove = t + 8;
    people.forEach((a, i) => {
      if (a.food < 56 && a.food < a.joy) {
        a.target = i ? 408 : 313;
        a.activity = 'Foraging';
      } else if (a.joy < 55) {
        a.target = 460 + i * 110;
        a.activity = 'Talking';
      } else {
        a.target = 335 + i * 218 + Math.random() * 130;
        a.activity = 'Resting';
      }
    });
    if (people[1]!.target - people[0]!.target < 85) people[1]!.target = people[0]!.target + 95;
  }
  for (const a of people) {
    const distance = a.target - a.x;
    a.x += Math.sign(distance) * Math.min(Math.abs(distance), dt * 55);
    a.food = Math.max(0, a.food - dt * (a.activity === 'Foraging' && Math.abs(distance) < 2 ? 0.22 : 1.04));
    a.joy = Math.max(0, a.joy - dt * (Math.abs(people[0]!.x - people[1]!.x) < 130 ? 0.43 : 0.96));
  }
  if (t >= nextTalk) converse();
  render();
  checkEnd();
}, 50);
render();
