import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createLife, choose, urgent, live, talk, eat } from '../src/life.ts';

test('first morning: Adam wants breakfast and Eve seeks the rabbit', () => {
  assert.equal(choose(createLife(false)), 'tree');
  assert.equal(choose(createLife(true)), 'Rabbit');
});
test('identical needs still produce different choices', () => {
  const adam = createLife(false),
    eve = createLife(true);
  for (const a of [adam, eve]) Object.assign(a.needs, { Fullness: 65, Company: 40, Fun: 40 });
  assert.equal(choose(adam), 'talk');
  assert.equal(choose(eve), 'Rabbit');
});
test('a meal and nap change priorities without erasing memories', () => {
  const a = createLife(true);
  Object.assign(a.needs, { Energy: 4, Fullness: 9 });
  assert.equal(urgent(a), 'nap');
  a.rest = 6;
  live(a, 6, false);
  assert.equal(urgent(a), 'pom');
  eat(a, 'pom');
  assert.equal(urgent(a), '');
  assert.equal(a.needs.Gnosis, 33);
  const fun = a.needs.Fun;
  assert.equal(eat(a, 'pom'), true);
  assert.ok(a.needs.Fun < fun);
});
test('an unwelcome conversation hurts each opinion differently', () => {
  const a = createLife(true),
    b = createLife(false);
  b.rest = 2;
  assert.equal(talk(a, b), 'rejected');
  assert.equal(a.needs.Affection, 43);
  assert.equal(b.needs.Affection, 58);
});
test('a witness shares gnosis and companionship', () => {
  const a = createLife(true),
    b = createLife(false);
  a.needs.Gnosis = 70;
  assert.equal(talk(a, b), 'remember');
  assert.equal(b.needs.Gnosis, 17);
  assert.equal(b.needs.Company, 93);
  assert.equal(a.needs.Company, 100);
});
test('a walk costs more energy than idling and values stay bounded', () => {
  const a = createLife(true),
    b = createLife(true);
  live(a, 10, true);
  live(b, 10, false);
  assert.ok(a.needs.Energy < b.needs.Energy);
  live(a, 200, true);
  assert.equal(a.needs.Energy, 0);
  assert.equal(choose(a), 'nap');
});
