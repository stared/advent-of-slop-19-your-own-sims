import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  atGate,
  give,
  wantsGift,
  interrupt,
  createLife,
  choose,
  urgent,
  live,
  talk,
  eat,
} from '../src/life.ts';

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

test('only an awake, nearby person sees a breakfast interrupted', () => {
  for (const [distance, rest, seen] of [
    [250, 0, true],
    [250, 2, false],
    [800, 0, false],
  ]) {
    const a = createLife(false),
      b = createLife(true);
    b.rest = rest;
    interrupt(a, b, distance, 'food');
    assert.match(a.memory, /breakfast/);
    assert.equal(b.memory.includes('saw Adam'), seen);
    assert.equal(b.needs.Gnosis, seen ? 24 : 18);
    b.rest = 0;
    if (!seen) {
      assert.equal(talk(a, b), 'heard');
      assert.match(b.memory, /Apparently/);
      assert.notEqual(talk(a, b), 'heard');
    }
  }
});
test('low trust prevents an unwitnessed story spreading', () => {
  const a = createLife(false),
    b = createLife(true);
  b.needs.Affection = 18;
  interrupt(a, b, 500, 'nap');
  assert.equal(talk(a, b), 'chat');
  assert.equal(b.memory, '');
});
test('an apple can feed a hungry companion once, even when too hungry to chat', () => {
  const a = createLife(false),
    b = createLife(true);
  eat(a, 'tree');
  b.needs.Fullness = 8;
  assert.equal(talk(a, b), 'shared');
  assert.equal(b.needs.Fullness, 44);
  assert.equal(b.needs.Affection, 67);
  assert.equal(wantsGift(a), false);
  assert.equal(talk(a, b), 'chat');
});
test('a gift can create a reason to stay, interruption has the opposite effect', () => {
  const friend = createLife(false),
    giver = createLife(true),
    interrupted = createLife(true);
  for (const a of [giver, interrupted]) {
    eat(a, 'tree');
    a.needs.Fun = 70;
    assert.ok(wantsGift(a));
  }
  give(giver);
  interrupt(interrupted, friend, 800, 'gift');
  assert.equal(atGate(giver, friend, false), 'stay');
  assert.equal(atGate(friend, giver, false), 'wait');
  assert.equal(atGate(interrupted, friend, false), 'leave');
  assert.equal(wantsGift(interrupted), false);
  giver.needs.Gnosis = 75;
  assert.equal(atGate(giver, friend, false), 'leave');
});
test('same open gate, different choices with a sleeping friend or an urgent need', () => {
  const a = createLife(false),
    b = createLife(true);
  b.rest = 4;
  a.needs.Gnosis = 80;
  assert.equal(atGate(a, b, false), 'wait');
  assert.equal(atGate(b, a, false), 'sleep');
  assert.equal(atGate(a, b, true), 'leave');
  interrupt(a, b, 150, 'food');
  assert.equal(atGate(a, b, false), 'leave');
  a.needs.Fullness = 7;
  assert.equal(atGate(a, b, false), 'eat');
});
