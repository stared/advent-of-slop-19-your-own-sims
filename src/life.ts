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
    rest: 0,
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
  a.lastMeal = food;
  return repeated;
}
export function talk(a: Life, b: Life) {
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
  return witness >= 35 ? 'remember' : 'chat';
}
