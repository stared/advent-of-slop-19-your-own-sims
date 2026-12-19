const p = (d: string, c = 'none') => `<path d="${d}" fill="${c}"/>`;
const g = (x: number, y: number, s: number, a: string, r = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${a}</g>`;
const dot = (x: number, y: number, r: number, c = '#181610') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const green = '#61ac34';
const leaf = p('M0 0Q-1-23 30-22Q28 1 0 0Z', green) + p('M0 0L17-13');
const apple =
  p('M31 19C-2 2 4 57 23 57Q31 54 38 57C57 60 67 5 31 19Z', '#f45340') +
  p('M31 22Q32 9 23 5') +
  g(32, 14, 0.48, leaf) +
  p('M15 33Q15 26 20 25', 'white');
function head(eve: boolean) {
  return (
    p(
      eve
        ? 'M-26 1Q-25-14-15-23Q1-36 17-22Q29-12 25 6Q21 23 5 28Q-23 32-26 1Z'
        : 'M-26 0Q-25-23-9-28Q8-32 19-17Q28-6 26 10Q23 31 2 29Q-22 28-26 0Z',
      'white',
    ) +
    '<g class="third"><path d="M-12-11Q0-25 12-11Q0 0-12-11Z"/><circle cy="-11" r="4" fill="black"/></g><g class="eyes">' +
    p('M6 -5l1 10M15 -6v10') +
    '</g>' +
    (eve ? g(-19, -20, 0.64, leaf, -50) + g(-19, -20, 0.6, leaf, 23) : '')
  );
}
export function human(eve: boolean) {
  return `<g class="limbs">${p('M0 -107Q-3-69 1-44M0-102Q-12-84-21-66M0-100Q9-79 22-70')}<path class="leg" d="M1-45Q-11-18-15 0"/><path class="leg" d="M1-45Q14-23 19-1"/>${g(-6, -40, 0.68, leaf, 9)}${eve ? g(-10, -81, 0.64, leaf, 5) + g(-8, -81, 0.52, leaf, -76) : ''}</g><g class="face">${g(0, -132, 1, head(eve), -6)}</g>`;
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
    p(mane + 'Z', '#704d1a') +
    p('M-101 0C-130-61-65-77-35-56C-9-92 60-69 74-23C120 49 26 82-33 70Q-93 66-101 0Z', '#ffbe4d') +
    '<g class="smile">' +
    p('M-80 17Q-44 94 18 18Z', '#ff918d') +
    '</g><path class="frown" d="M-70 40Q-63 28-53 34T-31 34L-18 37"/>' +
    p('M-101 0Q-88 12-106 20C-107 30-67 34-48 21Q17 44 43-3Q50-27-39 13Q-68 5-101 15', '#ffe89c') +
    p('M-60 20Q-56-1-39 16Q-32 27-60 20Z', 'black') +
    dot(-81, -27, 6) +
    dot(-22, -29, 6) +
    '<g class="tear">' +
    p('M-12-22Q-3-7-13-9Q-17-10-12-22M-87-21Q-79-3-89-6Q-96-9-87-21', '#74dfff') +
    '</g>'
  );
}
const snake =
  p(
    'M-8 83C-15 140-116 214-48 242C9 262 142 246 153 197C172 124 55 130 63 198L75 222L101 215C80 170 128 168 124 190C120 212 4 228-1 210C-9 187 54 162 56 85Z',
    '#167a06',
  ) + p('M88 240Q114 264 143 253L110 233', '#167a06');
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
const laptop =
  p('M0 0H100L105 70H6Z', '#abaeb2') +
  p('M7 6H93L98 64H12Z', '#fffdf1') +
  p('M6 70H105L127 86H18Z', '#ced1d2') +
  p('M25 75H96M32 79H103');
const flower = (color: string) =>
  Array.from({ length: 6 }, (_, i) => g(0, 0, 1, dot(0, -14, 10, color), i * 60)).join('') +
  dot(0, 0, 9, '#ffcb42');
const bloom = (color: string, i: number) =>
  i === 0
    ? p('M0 8Q-28 3-22-27L-8-16L1-32L10-16L23-27Q26 4 0 8Z', color)
    : i === 1
      ? flower(color)
      : Array.from({ length: 10 }, (_, j) =>
          g(0, 0, 1, p('M0-6Q-15-17 1-34Q14-17 0-6Z', color), 36 * j),
        ).join('') + dot(0, 0, 13, '#754321');
const colors = ['#ff7676', '#c8a4ff', '#ffdb52'];
const gate =
  p('M-100 0V-104C-102-251 104-245 100-104V0Z', '#e7d8b4') +
  p('M-77 0V-105C-76-216 78-215 77-105V0Z', '#fff') +
  p('M-99-42h21m-21-46h21m-14-51 20 9m15-55 13 20M0-212v23m56 5-12 18m48 28-21 8m28 42H78m21 46H78') +
  '<g id="doors">' +
  p('M-76 0v-106C-76-216 76-214 76-106V0Z', '#bc8353') +
  p('M0-186V0M-25-178V0M25-178V0M-52-161V0M52-161V0') +
  p('M-76-114H-3V-99H-76ZM76-114H3V-99H76ZM-76-40H-3V-25H-76ZM76-40H3V-25H76Z', '#986237') +
  dot(-13, -67, 6, '#ffce58') +
  dot(13, -67, 6, '#ffce58') +
  '</g>' +
  colors
    .map((c, i) => g((i - 1) * 53, i === 1 ? -195 : -176, 0.53, `<g id="seal${i}">${bloom(c, i)}</g>`))
    .join('');
const pool =
  p('M-138 0C-130-51-51-36-24-54C23-85 147-45 135-3C130 16 73 18 58 38C33 70-153 53-138 0Z', '#a0e3ff') +
  p('M-85-7h29m10 33h55M61-18h37M37 9h15M-120 6h12', 'none') +
  p('M-90-21l-10-49m14 50 6-34M89 25l12-48m-7 47 19-25') +
  p('M-105-81l4 16q7 6 8-2l-4-16q-7-8-8 2M98-35l-1 16q4 7 8 0l3-16q-4-8-10 0', '#a8713d') +
  p('M-35-16C-70-36 11-50 10-25Q9-11-26-14L-20-24Z', '#80c64c');
export const water = p('M0-34C-2-26-17-12-13-3Q0 14 13-3C17-12 2-26 0-34Z', '#68ccff') + p('M-6-10l1 4');
export const snack = g(-16, -28, 0.54, apple);
const grass = p('M-7-6L-2 0L-1-12M3-1L9-8');
export const landscape = (width: number, height: number) =>
  Array.from({ length: 54 }, (_, i) => {
    const x = 24 + ((i * 137 + i * i * 31) % (width - 48));
    const y = height * 0.36 + ((i * 71 + i * i * 9) % (height * 0.61));
    return g(x, y, 0.5 + (i % 6) * 0.09, grass, (i % 28) - 14);
  }).join('');
export const scenery = `
<g id="gate">${gate}</g>
<g id="tree">${g(0, 0, 0.94, tree)}</g>
<g id="god">${g(0, -210, 0.86, snake + `<g class="mane">${g(0, 0, 1, lion(), -9)}</g>`)}</g>
<g id="computer">${g(-80, -109, 1.35, laptop, -4)}</g>
<g id="pond">${pool}</g>
${colors
  .map(
    (c, i) => `<g id="bed${i}">
<rect x="-51" y="-116" width="102" height="140" stroke="none" fill="transparent"/>
${p('M-50 2Q-31-16 0-11Q36-17 50 2Q11 19-50 2Z', '#cf9967') + p('M-32 0l7-1m40 3 12-2') + g(-2, -15, 0.94, leaf) + g(-1, -18, -0.8, leaf, 82)}
<g id="stem${i}">${p('M0 0Q-5-42 0-77')}${g(0, -78, 1, bloom(c, i))}</g>
</g>`,
  )
  .join('')}`;
const grape =
  leaf +
  [
    [0, 5],
    [18, 6],
    [36, 4],
    [9, 21],
    [27, 21],
    [18, 36],
  ]
    .map(([x, y]) => dot(x!, y!, 10, '#9356bf'))
    .join('') +
  p('M18 0Q15-20 1-24');
const pom =
  dot(0, 0, 24, '#df4557') + p('M-8-22L-13-34L-3-30L4-37L9-30L15-34L9-21', '#de4450') + p('M-15-10l-2 7');
const branch = p(
  'M-42 0Q-7-11-18-93L-65-139L-56-148L-14-115L0-180L8-144L6-78L59-118L63-104L13-56Q10-13 39 0L6-5L-9 4L-13-5Z',
  '#b97c48',
);
const crown = p(
  'M-55-93C-132-80-125-170-88-177Q-108-220-49-220C-39-269 39-262 48-217Q106-220 96-161C133-93 72-77 39-95Q6-67-11-98Q-25-81-55-93Z',
  '#68af50',
);
const pear =
  p('M-3-31C-18-33-8-16-23 0C-42 33 32 40 22 3Q10-13 9-24Q6-32-3-31Z', '#dbdf4b') +
  p('M1-30Q-3-40 8-46M-14 3l-2 6');
const fig = p('M0-29Q-4-15-17-7C-41 22 27 33 19-1Q6-14 0-29Z', '#995298') + p('M-4-23L3-33M-9-3Q-14 4-9 10');
export const orchardDefs = [
  ['fig', fig, '#459346'],
  ['pear', pear, '#89b936'],
]
  .map(
    ([kind, fruit, color], i) =>
      `<g id="plant-${kind}">${g(
        0,
        0,
        i ? 1.06 : 0.86,
        branch +
          crown.replace('#68af50', color!) +
          [
            [-68, -142],
            [-19, -210],
            [67, -164],
            [22, -124],
            [-23, -149],
            [36, -196],
          ]
            .map(([x, y], j) => g(x!, y!, j % 2 ? 0.63 : 0.74, fruit!, j * 11 - 29))
            .join(''),
      )}</g>`,
  )
  .join('');
const trellis =
  p('M-78 0L-84-135H-68L-62 0ZM77 0L85-135H68L62 0Z', '#c78d59') +
  p('M-113-106H113V-122H-113Z', '#c78d59') +
  p('M-90-4C-115-84-59-63-93-124S-20-128 36-136S78-84 91-25');
const palm =
  p('M-29 1Q21-85-7-182L15-194Q52-74 8-3L-2-9Z', '#be8140') +
  p('M-2-56l23 5M6-99l21 6M6-147l15 5') +
  [-45, -4, 40, 90, 132]
    .map((r, i) =>
      g(
        0,
        -184,
        i % 2 ? 0.86 : 1,
        p('M0 0Q-93-100-141 0L-95-17L-90-35L-85-18Q-48-25 0 0Z', i % 2 ? '#4baf51' : '#7bc848') +
          p('M-117-13Q-68-61-4-4'),
        r,
      ),
    )
    .join('') +
  [0, 1, 2]
    .map((i) => g(2 - i * 8, -175 + i * 11, 0.88, p('M0 0Q-29 39-66 16Q-34 75 4 6Z', '#ffde3d'), i * 10))
    .join('');
const goldenTree =
  p('M-18 0Q12-16-9-112L-53-154L-8-128L6-203L14-113L56-161L15-83Q11-26 32-1Z', '#b97c48') +
  p(
    'M-43-74Q-111-87-71-152Q-91-201-41-214Q-20-298 28-249Q83-240 62-181Q116-125 68-96Q51-53-6-85Q-34-62-43-74Z',
    '#bdce54',
  ) +
  [
    [-61, -151],
    [1, -240],
    [1, -163],
    [25, -133],
    [-39, -212],
  ]
    .map(([x, y], j) => g(x!, y!, 0.72, apple.replace('#f45340', '#ffce21'), j % 2 ? 7 : -13))
    .join('');
export const orchard = `
<g id="gold">${goldenTree}</g><g id="banana">${palm}</g>
<g id="pom">${branch + crown}${[
  [-76, -163],
  [-23, -202],
  [31, -167],
  [66, -129],
  [-36, -126],
  [29, -220],
]
  .map(([x, y]) => g(x!, y!, 0.59, pom, x! % 18))
  .join('')}</g>
<g id="vine">${trellis}${Array.from({ length: 10 }, (_, i) => g(-101 + i * 21, -124, 1.3, leaf, i % 2 ? 34 : -37)).join('')}${[-93, -48, -2, 48].map((x, i) => g(x, -100 + (i % 2) * 17, 0.85, grape, 7)).join('')}</g>`;
const bunny =
  p('M-38-16Q-41-49-8-44Q-16-96-3-88L9-59Q14-97 24-89L21-53Q50-27 21-19Q19-5-3-5L-34-4Z', 'white') +
  dot(24, -38, 2) +
  dot(-42, -20, 9, 'white') +
  p('M29-29l4 1M-4-78l7 17M17-78l-2 16');
const sheep =
  p('M-41-16Q-70-34-43-48Q-43-72-17-66Q5-86 20-65Q47-71 46-42Q58-8 29-11Q11 3-6-10Q-29 3-41-16Z', 'white') +
  p('M25-50Q4-62 3-45Q11-37 23-42Q43-5 60-29L51-55Q41-73 25-50Z', '#655041') +
  dot(43, -48, 3, 'white');
const duck =
  p('M-45-35Q-18-21 7-35Q-4-63 21-66Q43-63 36-38Q54-6 8-5Q-39-1-45-35Z', '#ffdf65') +
  p('M36-51l21 8-21 5Z', '#fa9122') +
  dot(25, -52, 2) +
  p('M7-23Q-6-5-24-26');
const feet = '<path class="feet" d="M-23-20L-26 0h8M13-20L12 0h9"/>';
const platypus =
  p('M-32-30Q-73-48-86-27Q-90-9-32-14Z', '#855135') +
  p('M-73-23l10-8m3 10 11-7') +
  p('M-51-21Q-47-51 4-44Q20-66 42-49Q65-26 25-16Q-44 4-51-21Z', '#a6683a') +
  p('M35-36Q63-43 75-29Q68-16 34-23Q25-30 35-36Z', '#f4ac46') +
  dot(26, -42, 3) +
  p('M53-31l4 1') +
  '<g class="feet">' +
  p('M-31-18L-40-3L-31-6L-27-1L-14-6L-20-16M8-18L6-4L14-6L17-2L29-6L22-19', '#efa74c') +
  '</g>';
const frog =
  p('M-23-6Q-49-33-20-31Q-24-58-7-49Q6-67 18-51Q38-52 36-32Q40-13 18-14L26-4H-28Z', '#71be43') +
  dot(16, -47, 10, 'white') +
  dot(19, -46, 3) +
  p('M11-28q8 6 22-1M-22-23q22-10 14 14l-11 5');
const snail =
  p('M-49-4Q-25-13 13-16Q22-49 37-30L31-9Q29 4-49-4Z', '#e7c585') +
  dot(-11, -28, 25, '#e58547') +
  p('M-25-12C14-8 9-51-17-42Q-35-31-19-22Q-7-17-7-31M26-30L22-52M34-31L45-49') +
  dot(22, -52, 4) +
  dot(45, -49, 4);
export const animals = {
  Rabbit: feet + bunny,
  Sheep: feet + g(0, -6, 1, sheep),
  Duck: feet + duck,
  Platypus: platypus,
  Frog: frog,
  Snail: snail,
};
export const sun =
  dot(0, 0, 23, '#ffd44e') +
  Array.from({ length: 12 }, (_, i) => g(0, 0, 1, p('M0-30l1-9'), 30 * i)).join('');

// Outlying groves repeat the garden's familiar plants in different arrangements.
const cypress =
  p('M-10 0L-6-94H7L12 0Z', '#946037') +
  p('M1-262Q-30-213-51-111Q-62-49-2-50Q54-43 50-106Q33-208 1-262Z', '#4aab4d') +
  p('M-24-135l12 14m16-60 12-15m-4 107 11-9');
const stone = p('M-38 0Q-32-37-15-41L14-39Q37-20 38-1Z', '#d4d1cb') + p('M-23-20L-12-30');
const lily = p('M0 0L-3-31M0-3L11-20M-2-3L-15-16') + g(-3, -34, 0.44, flower('white'));
const reeds =
  p('M0 0Q-6-60-23-70M1 0Q21-63 30-58M3 0L5-82') + p('M1-92l1 20q4 5 8-2l-1-18q-5-7-8 0', '#8c541e');
export const zones = [
  [-1, -1, 'gold', 'pear', 'pond'],
  [0, -1, 'pond', 'pom', 'vine'],
  [1, -1, 'banana', 'fig', 'tree'],
  [-1, 0, 'pear', 'tree', 'pond'],
  [1, 0, 'pond', 'gold', 'fig'],
  [-1, 1, 'banana', 'fig', 'pond'],
  [0, 1, 'gold', 'vine', 'pom'],
  [1, 1, 'pear', 'pond', 'banana'],
] as const;
export function outskirts(w: number, h: number) {
  const portrait = w < h;
  const places: { id: string; kind: string; x: number; y: number }[] = [];
  let art = '';
  zones.forEach(([col, row, ...kinds], z) => {
    const x = col * w,
      y = row * h;
    art += g(x, y, 1, landscape(w, h));
    const positions = portrait
      ? [
          [0.25, 0.35],
          [0.72, 0.38],
          [0.25, 0.65],
          [0.72, 0.84],
        ]
      : [
          [0.18, 0.45],
          [0.62, 0.39],
          [0.4, 0.86],
          [0.81, 0.78],
        ];
    kinds.forEach((kind, i) => {
      const [fx, fy] = positions[(i + z) % 4]!;
      const px =
          x + w * (z === 4 && !portrait && i === 1 ? 0.81 : z === 4 && !portrait && i === 0 ? 0.235 : fx!),
        py =
          y +
          h * (z === 4 && i === 0 ? (portrait ? 0.32 : 0.87) : z === 4 && portrait && i === 1 ? 0.58 : fy!);
      const id = 'out' + z + '_' + i;
      places.push({ id, kind, x: px, y: py });
      const scale = kind === 'pond' ? 1.1 : 0.76 + ((z + i) % 4) * 0.08;
      art += g(px, py, scale, `<use id="${id}" href="#plant-${kind}"/>`);
      if (kind === 'pond') art += g(px - 105, py + 34, 0.85, reeds) + g(px + 136, py + 27, 0.64, stone);
    });
    for (let i = 0; i < 6; i++) {
      const px = x + (0.12 + ((i * 17 + z * 13) % 76) / 100) * w,
        py = y + (0.16 + ((i * 41 + z * 9) % 80) / 100) * h;
      const patch = (z + i) % 4 === 0 ? stone : lily;
      if (places.some((site) => Math.abs(site.x - px) < 180 && py > site.y - 305 && py < site.y + 58))
        continue;
      art += g(px, py, 0.67, patch) + g(px + 27, py + 11, 0.49, patch);
    }
    if (z % 2 === 0) return;
    for (let i = 0; i < 1 + (z % 3); i++) {
      const px = x + w * (portrait ? 0.62 : 0.35) + i * 60;
      const py = y + h * (portrait ? 0.61 : 0.41) + Math.sin(z + i) * 18;
      art += g(px, py, 0.7 + 0.18 * ((z + i) % 3), cypress);
    }
  });
  return { art, places };
}
