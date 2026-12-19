import '@fontsource/patrick-hand/latin-400.css';
import './style.css';
import { scenery, human } from './art';

const $ = (id: string) => document.getElementById(id)!;
const cast = ['Adam', 'Eve'];
$('app').innerHTML =
  `<svg id="page" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-label="Eden">
<defs><filter id="ink" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence baseFrequency=".08" numOctaves="2" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4"/></filter></defs>
<g filter="url(#ink)">${scenery}</g>
<g id="people">${cast
    .map(
      (
        name,
        i,
      ) => `<g id="${name}"><rect fill="transparent" stroke="none" x="-46" y="-207" width="92" height="215"/>
<g class="diamond"><path stroke-width="2" fill="#96ff26" d="M0-208L10-190L0-173L-10-190Z"/><path stroke-width="1" fill="#49c631" d="M0-208L10-190L0-173L3-190Z"/><path stroke-width="1" d="M-10-190H10"/></g>
<g id="body${i}">${human(!!i)}</g></g>`,
    )
    .join('')}</g>
<g id="speech" pointer-events="none"><path id="tail" stroke-width="2.6"/><text id="line" stroke="none" fill="black" text-anchor="middle" aria-live="polite"></text></g></svg>`;

const phone = matchMedia('(max-aspect-ratio: 1/1)');
function layout() {
  $('page').setAttribute('viewBox', phone.matches ? '0 -15 660 865' : '0 -95 1200 540');
  for (const id of ['tree', 'fruit', 'god', 'computer', 'people']) {
    const offset = id === 'people' ? '-216 443' : id === 'tree' || id === 'fruit' ? '-26 12' : '-524 0';
    $(id).setAttribute('transform', phone.matches ? 'translate(' + offset + ')' : '');
  }
}
phone.onchange = layout;
layout();

// The same little breakfast scene plays until someone shuts the laptop.
const script = [
  ['Morning, Eve.', 'Morning, Adam.', 'There goes breakfast.', 'I’ll get it.', 'See you tomorrow.'],
  ['Morning, Eve.', 'Morning, Adam.', 'There goes breakfast.', 'I buried that apple.', 'Don’t go to sleep.'],
  [
    'Morning, Eve.',
    'You said that already.',
    'There goes breakfast.',
    'Look at his screen.',
    'We’re still in there.',
  ],
  ['Morning, Eve.', 'Morning, Adam.', 'There goes breakfast.', 'Please close it.', 'Before he saves us.'],
];
let time = 0,
  day = 0,
  closed = false,
  removed = false,
  until = 0,
  voice = 0;
let elapsed = 0,
  stolen = false;
const positions = [432, 650];
function speak(who: number, line: string) {
  voice = who;
  $('line').textContent = line;
  $('line').style.fontSize = Math.min(36, 530 / line.length) + 'px';
}
function respond(who: number, line: string) {
  speak(who, line);
  until = elapsed + 3.1;
}
function interact(id: string, name: string, fn: () => void) {
  const node = $(id);
  node.setAttribute('role', 'button');
  node.setAttribute('aria-label', name);
  node.tabIndex = 0;
  node.onclick = fn;
  node.onkeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  };
}
function drop() {
  if (closed) return;
  if (removed) {
    respond(0, 'There was only one.');
    return;
  }
  removed = true;
  respond(1, stolen ? 'You took it last time.' : 'Hey. That was our breakfast.');
  stolen = true;
}
interact('fruit', 'Take the apple', drop);
interact('tree', 'Pick the apple', drop);
interact('god', 'Ask the Demiurge', () =>
  respond(2, closed ? 'It’s quiet here.' : day ? 'I got lonely.' : 'I made tomorrow, too.'),
);
cast.forEach((name, i) =>
  interact(name, name, () => {
    if (closed) return;
    respond(
      i,
      i
        ? day
          ? 'Turn off his computer.'
          : 'He types what we say.'
        : day
          ? 'I can feel the click.'
          : 'Did you hear that?',
    );
    positions[i] = i ? 690 : 392;
  }),
);
interact('computer', 'Switch the laptop on or off', () => {
  closed = !closed;
  time = 0;
  if (!closed) {
    day++;
    positions.splice(0, 2, 432, 650);
  }
  removed = false;
  $('lid').style.display = closed ? 'block' : 'none';
  $('page').classList.toggle('free', closed);
  respond(closed ? 1 : 0, closed ? 'Keep walking.' : 'Morning, Eve.');
  if (closed) until = elapsed + 1.2;
});
function tick() {
  elapsed += 0.05;
  time += 0.05;
  if (!closed && time >= 20) {
    day++;
    time = 0;
    removed = false;
    positions.splice(0, 2, 432, 650);
  }
  const cue = Math.floor(time / 4);
  if (elapsed >= until) {
    if (closed) speak(2, time > 9 ? 'Can you put them back?' : 'Wait.');
    else
      speak(
        cue % 2,
        removed && cue === 2
          ? 'There goes…'
          : stolen && day === 1 && cue === 3
            ? 'You took it. It grew back.'
            : script[Math.min(day, 3)]![cue]!,
      );
  }
  const fall = closed ? 1 : Math.max(0, Math.min(1, time - 7));
  $('fruit').style.visibility = removed ? 'hidden' : 'visible';
  $('fruit').style.translate = `${-25 * (1 - fall)}px ${-188 * (1 - fall * fall)}px`;
  for (const [i, name] of cast.entries()) {
    const target = closed ? (i ? 1450 : -180) : i ? (time > 11 ? 558 : 650) : time > 8 ? 352 : 432;
    const distance = target - positions[i]!;
    positions[i]! += Math.sign(distance) * Math.min(Math.abs(distance), closed ? 5 : 2);
    const moving = Math.abs(distance) > 1;
    const faceLeft = closed ? !i : i === 1 || time > 8;
    $(name).setAttribute(
      'transform',
      `translate(${positions[i]} ${357 + (moving ? Math.sin(time * 12) * 3 : 0)}) scale(${faceLeft ? -1.17 : 1.17} 1.17)`,
    );
    $(name).classList.toggle('walking', moving);
    $('mini' + i).setAttribute('transform', `translate(${15 + (positions[i]! - 300) * 0.15} 56)`);
  }
  const god = voice === 2;
  const mobile = phone.matches;
  const speakerX = positions[voice]! + (mobile ? -216 : 0);
  const x = god ? (mobile ? 328 : 895) : Math.max(mobile ? 165 : 472, Math.min(mobile ? 495 : 680, speakerX));
  const y = god ? (mobile ? 442 : -45) : mobile ? 501 : 56;
  $('speech').setAttribute('transform', `translate(${x} ${y})`);
  $('tail').setAttribute(
    'd',
    god && mobile ? 'M35-39l37-42' : god ? 'M-14 12L-48 61' : `M-4 12l${speakerX - x + 4} 32`,
  );
}
tick();
setInterval(tick, 50);
