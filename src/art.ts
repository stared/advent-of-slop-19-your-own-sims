export const svg = (body: string, box = '0 0 64 64') =>
  `<svg viewBox="${box}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const p = (d: string, c = 'none') => `<path d="${d}" fill="${c}"/>`;
const g = (x: number, y: number, s: number, a: string, r = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${a}</g>`;
const dot = (x: number, y: number, r: number, c = '#181610') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const green = '#78bc44',
  gold = '#ffca48';
const leaf = p('M0 0Q-1-23 30-22Q28 1 0 0Z', green) + p('M0 0L17-13');
const apple =
  p('M31 19C-2 2 4 57 23 57Q31 54 38 57C57 60 67 5 31 19Z', '#f45340') +
  p('M31 22Q32 9 23 5') +
  g(32, 14, 0.48, leaf) +
  p('M15 33Q15 26 20 25', 'white');
const cloud = p('M4 36Q-5 18 15 18C18-1 48 0 46 21Q62 18 60 34Q47 39 4 36Z', 'white');
const heart = p('M32 56C-20 21 17-7 32 19C54-10 79 25 32 56Z', '#ff756b');
export const sun =
  dot(32, 32, 15, gold) +
  Array.from({ length: 12 }, (_, i) => g(32, 32, 1, p('M0 -22L1 -30'), i * 30)).join('');
export const icons = [
  apple,
  cloud + p('M16 43l-4 9m18-7-6 13m20-14-4 8', '#59b3e1'),
  heart,
  p('M40 3L12 36L29 34L21 61L54 23L35 25Z', gold),
  p('M3 32Q32-4 61 32Q32 65 3 32Z', 'white') +
    dot(32, 32, 12, '#95c9ed') +
    dot(32, 32, 5) +
    p('M31 10V3M11 16L6 10M52 16L58 9'),
];
export function head(eve: boolean, awake = false) {
  return (
    p('M-26 0C-27-39 24-37 26-2C30 35-25 41-26 0Z', '#fffefa') +
    (awake ? g(-12, -14, 0.45, icons[4]!) : p('M6 -5l1 10M15 -6v10')) +
    (eve ? g(-19, -20, 0.64, leaf, -50) + g(-19, -20, 0.6, leaf, 23) : '')
  );
}
export function human(eve: boolean, awake: boolean) {
  return `<g class="limbs">${p('M0 -107Q-3-69 1-44M0-102Q-12-84-21-66M0-100Q9-79 22-70')}<path class="leg" d="M1-45Q-11-18-15 0"/><path class="leg" d="M1-45Q14-23 19-1"/>${g(-6, -40, 0.68, leaf, 9)}${eve ? g(-10, -81, 0.64, leaf, 5) + g(-8, -81, 0.52, leaf, -76) : ''}</g>${g(0, -132, 1, head(eve, awake), -6)}`;
}
function lion() {
  let mane = 'M-131 1';
  for (let i = 0; i < 24; i++) {
    const xy = (j: number, r: number) =>
      [
        Math.round(-Math.cos((j * Math.PI) / 12) * r),
        Math.round(Math.sin((j * Math.PI) / 12) * r * 0.89),
      ].join(' ');
    mane +=
      'Q' +
      xy(i + 0.2, 148) +
      ' ' +
      xy(i + 0.48, 158 + 10 * Math.sin(i * 17)) +
      'Q' +
      xy(i + 0.8, 151) +
      ' ' +
      xy(i + 1, 126 + 6 * Math.cos(i * 13));
  }
  return (
    p(mane + 'Z', '#805020') +
    p('M-101 0C-130-61-65-77-35-56C-9-92 60-69 74-23C120 49 26 82-33 70Q-93 66-101 0Z', '#ffbe4d') +
    p('M-80 17Q-44 94 18 18Z', '#ff918d') +
    p('M-101 0Q-88 12-106 20C-107 30-67 34-48 21Q17 44 43-3Q50-27-39 13Q-68 5-101 15', '#ffe89c') +
    p('M-60 20Q-56-1-39 16Q-32 27-60 20Z', 'black') +
    dot(-81, -27, 6) +
    dot(-22, -29, 6) +
    p('M-12-22Q-3-7-13-9Q-17-10-12-22', '#74dfff')
  );
}
const snake =
  p(
    'M-8 83C-15 140-116 214-48 242C9 262 142 246 153 197C172 124 55 130 63 198L75 222L101 215C80 170 128 168 124 190C120 212 4 228-1 210C-9 187 54 162 56 85Z',
    '#399731',
  ) + p('M88 240Q114 264 143 253L110 233', '#399731');
const tree =
  p(
    'M-70 0Q-11-13-37-151L-98-208L-83-221L-29-187L-9-244L13-240L8-153L83-209L90-193L22-116Q8-18 65 0L17-5L28 5L-9-2L-46 6L-34-5Z',
    '#b97b43',
  ) +
  p('M-23-110Q-7-72-19-27M-2-45L4-12M-63-191L-35-169') +
  p(
    'M-137-184C-182-184-188-247-149-257Q-160-312-97-308Q-61-371-8-331Q55-368 86-314Q152-323 147-264C204-230 164-162 123-178Q94-133 51-161Q26-126-16-157Q-66-125-94-169Q-129-150-137-184Z',
    '#93c957',
  ) +
  p(
    'M-158-198Q-142-196-127-214Q-98-188-73-210Q-42-178-5-203Q32-184 58-215Q93-192 112-222Q150-207 169-236Q174-177 123-178Q94-133 51-161Q26-126-16-157Q-66-125-94-169Q-129-150-137-184',
    '#69ad42',
  ) +
  p(
    'M-128-272q4-18 23-14M-78-291q7-17 28-14M11-300q19-15 39 4M95-279l9-10m-9 10l-5-11M-32-241l4 10 12-10M133-234l9-11',
  ) +
  [
    [-142, -239],
    [-90, -286],
    [-62, -220],
    [-19, -322],
    [29, -268],
    [79, -306],
    [97, -221],
    [3, -207],
  ]
    .map(([x, y]) => g(x!, y!, 0.59, apple, x! % 24))
    .join('');
const flower =
  p('M0 0l1 19m0-4l-7-6m7 4l7-7') +
  Array.from({ length: 5 }, (_, i) => g(0, 0, 1, dot(0, -5, 4, 'white'), 72 * i)).join('') +
  dot(0, 0, 3, gold);
const grass = p('M-8-6L-3 0L-2-9M3 0l5-6');
const shroom =
  p('M-4 1L-2-15H4L6 0Z', 'white') + p('M-15-13Q0-46 15-13Q4-8-15-13Z', '#fa6950') + dot(0, -20, 2, 'white');
const laptop =
  p('M0 0H100L105 70H6Z', '#abaeb2') +
  p('M7 6H93L98 64H12Z', '#fffdf1') +
  p('M12 52Q57 42 97 51L98 64H12Z', '#9ace60') +
  p('M6 70H105L127 86H18Z', '#ced1d2') +
  p('M25 75H96M32 79H103') +
  [0, 1]
    .map(
      (i) =>
        `<g id="mini${i}" stroke-width="1.7">${dot(0, -17, 5, 'white')}${p('M0-12V-5L-4 0M0-5L4 0M-5-7L0-11L5-7')}${p('M0-34L3-29L0-24L-3-29Z', '#8dff30')}</g>`,
    )
    .join('');
export const scenery = `
<g stroke-width="2">
${g(316, 28, 1.56, cloud)}${g(774, 68, 1.2, cloud)}
${p('M478 63q12-4 17 7q3-11 13-11m15-16q9-2 13 5q2-9 10-9M712 70q6-2 10 4l9-7')}
${p('M-10 229Q224 153 470 254Q641 184 805 228Q1005 150 1210 208V420H-10Z', '#e2efbb')}
${p('M-10 238Q109 193 390 244Q600 287 851 228Q1035 191 1210 261V420H-10Z', '#c8e592')}
${Array.from({ length: 73 }, (_, i) => g((i * 173 + i * i * 41) % 1200, 259 + ((i * 67 + i * i * 13) % 150), 0.46 + (i % 5) * 0.11, i % 7 ? grass : flower, (i % 27) - 13)).join('')}
${p('M323 420C297 395 397 396 405 384C417 362 530 370 556 380C604 395 724 372 747 420Z', '#a7dfee') + p('M420 392h47m8 7h24m93 4h35m-166-22h17')}
${[
  [186, 322, 124],
  [1005, 360, 144],
]
  .map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="10" stroke="none" fill="#90be5d"/>`)
  .join('')}
</g>
${g(182, 323, 0.88, tree)}
${g(109, 340, 1.16, shroom, -12)}${g(132, 342, 0.75, shroom, 15)}
${g(280, 339, 0.54, apple, 24)}
${g(982, 137, 0.91, snake + `<g class="mane">${g(0, 0, 1, lion(), -9)}</g>`)}
${g(825, 278, 1, laptop, -4)}
<g stroke-width="2">${g(65, 364, 1.17, flower)}${g(800, 348, 1, flower, 14)}${g(823, 359, 0.74, flower)}${g(344, 310, 0.88, flower)}</g>`;
