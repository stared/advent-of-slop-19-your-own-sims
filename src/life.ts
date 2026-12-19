// The garden resets. People keep their needs, memories and opinions.
export const labels = ['Fullness', 'Energy', 'Company', 'Fun', 'Affection', 'Gnosis'] as const;
export type Stat = (typeof labels)[number];
export type Needs = Record<Stat, number>;
export function createLife(eve: boolean) {
  const needs: Needs = eve
    ? { Fullness: 76, Energy: 69, Company: 58, Fun: 36, Affection: 55, Gnosis: 18 }
    : { Fullness: 34, Energy: 81, Company: 45, Fun: 70, Affection: 64, Gnosis: 5 };
  return {
    needs,
    trait: eve ? 'Curious' : 'Sociable',
    food: eve ? 'pom' : 'tree',
    pet: eve ? 'Rabbit' : 'Duck',
    lastMeal: '',
    apple: false,
    rest: 0,
    memory: '',
    grievance: 0,
    offered: false,
    keepsake: false,
    autonomous: true,
  };
}
export type Life = ReturnType<typeof createLife>;
export function change(a: Life, key: Stat, delta: number) {
  a.needs[key] = Math.max(0, Math.min(100, a.needs[key] + delta));
}
export function live(a: Life, dt: number, moving: boolean) {
  change(a, 'Fullness', -dt * (moving ? 1.24 : 0.86));
  change(a, 'Energy', dt * (a.rest > 0 ? 13 : moving ? -1.35 : -0.49));
  change(a, 'Company', -dt * (a.trait === 'Sociable' ? 1.06 : 0.68));
  change(a, 'Fun', -dt * (a.trait === 'Curious' ? 1.02 : 0.67));
}
export function urgent(a: Life) {
  if (a.needs.Energy < 10) return 'nap';
  if (a.needs.Fullness < 12) return a.food;
  return '';
}
export function choose(a: Life) {
  const n = a.needs;
  const priority = urgent(a);
  if (priority) return priority;
  const wants: [number, string][] = [
    [n.Fullness, a.food],
    [n.Energy + 4, 'nap'],
    [n.Fun - (a.trait === 'Curious' ? 6 : 0), a.pet],
    [n.Company - (a.trait === 'Sociable' ? 6 : 0) + (60 - n.Affection) * 0.2, 'talk'],
  ];
  wants.sort(([x], [y]) => x - y);
  return wants[0]![0] < 50 ? wants[0]![1] : '';
}
export function eat(a: Life, food: string) {
  const repeated = a.lastMeal === food;
  change(a, 'Fullness', food === 'vine' ? 32 : 52);
  change(a, 'Fun', repeated ? -9 : food === a.food ? 17 : 6);
  if (food === 'gold' || food === 'pom') change(a, 'Gnosis', a.trait === 'Curious' ? 15 : 10);
  if (food === 'tree') a.apple = true;
  a.lastMeal = food;
  return repeated;
}
export function talk(a: Life, b: Life) {
  if (a.apple && !b.rest && b.needs.Fullness < 50) {
    a.apple = false;
    change(b, 'Fullness', 36);
    change(b, 'Affection', 12);
    change(a, 'Company', 25);
    change(b, 'Company', 25);
    b.memory = (a.trait === 'Curious' ? 'Eve' : 'Adam') + ' saved an apple for me.';
    return 'shared';
  }
  const grumpy = b.rest > 0 || b.needs.Fullness < 16 || b.needs.Energy < 14;
  if (grumpy) {
    change(a, 'Affection', -12);
    change(b, 'Affection', -6);
    change(a, 'Company', 12);
    return 'rejected';
  }
  const witness = Math.max(a.needs.Gnosis, b.needs.Gnosis);
  for (const person of [a, b]) {
    change(person, 'Company', 48);
    change(person, 'Fun', 9);
    change(person, 'Affection', 7);
    if (witness >= 35) change(person, 'Gnosis', person.needs.Gnosis === witness ? 3 : 12);
  }
  const source = a.grievance > b.grievance ? a : b;
  const listener = source === a ? b : a;
  if (source.grievance && !listener.grievance && listener.needs.Affection >= 55) {
    listener.memory = 'Apparently he can move us.';
    listener.grievance = 1;
    change(listener, 'Gnosis', 8);
    return 'heard';
  }
  return witness >= 35 ? 'remember' : 'chat';
}

export function interrupt(a: Life, other: Life, distance: number, event: 'nap' | 'food' | 'gift') {
  change(a, 'Gnosis', 9);
  change(a, 'Fun', -12);
  a.grievance++;
  a.memory = {
    nap: 'He woke me up.',
    food: 'My feet walked away from breakfast.',
    gift: 'He didn’t want my apple.',
  }[event];
  if (other.rest || distance > 330) return;
  other.memory = 'I saw ' + (a.trait === 'Curious' ? 'Eve' : 'Adam') + ' get pulled away.';
  change(other, 'Gnosis', 6);
  other.grievance = Math.max(1, other.grievance);
}

export function wantsGift(a: Life) {
  return (
    !a.offered &&
    !a.grievance &&
    a.apple &&
    a.needs.Fun >= 45 &&
    a.needs.Fullness >= 45 &&
    a.needs.Energy > 25
  );
}
export function give(a: Life) {
  a.apple = false;
  a.keepsake = true;
  a.memory = 'He kept my apple.';
  change(a, 'Company', 24);
  change(a, 'Fun', 12);
}

function resolve(a: Life) {
  return a.needs.Gnosis + Math.min(3, a.grievance) * 16;
}
function reasonToStay(a: Life) {
  if (a.rest || a.needs.Energy < 15) return 'sleep';
  if (a.needs.Fullness < 16) return 'eat';
  if (a.keepsake && resolve(a) < 75) return 'stay';
}
export function atGate(a: Life, other: Life, alone: boolean) {
  const reason = reasonToStay(a);
  if (reason) return reason;
  if (!alone && a.needs.Affection >= 60 && resolve(a) < 90 && reasonToStay(other)) return 'wait';
  return 'leave';
}
