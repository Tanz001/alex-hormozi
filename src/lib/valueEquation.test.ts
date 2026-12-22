import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateValueEquation, LEVER_TIPS } from './valueEquation.ts';

test('max value equation returns 100 and irresistible verdict', () => {
  const result = calculateValueEquation({
    dream: 10,
    likelihood: 10,
    time: 1,
    effort: 1,
  });
  assert.equal(result.score, 100);
  assert.equal(result.rawScore, 100);
  assert.equal(result.tier, 'irresistible');
  assert.equal(result.verdict, 'Irresistible. People feel silly saying no.');
});

test('min value equation returns 0 and commodity verdict', () => {
  const result = calculateValueEquation({
    dream: 1,
    likelihood: 1,
    time: 10,
    effort: 10,
  });
  assert.equal(result.score, 0);
  assert.equal(result.tier, 'commodity');
  assert.equal(result.verdict, "Commodity. You're competing on price.");
});

test('mid-range score between 25 and 60 returns decent verdict', () => {
  const result = calculateValueEquation({
    dream: 9,
    likelihood: 8,
    time: 2,
    effort: 1,
  });
  // (9*8)/(2*1) = 36
  assert.equal(result.score, 36);
  assert.equal(result.tier, 'decent');
  assert.equal(result.verdict, 'Decent. One lever is holding you back.');
});

test('exact boundary 25 is decent and 60 is decent, 61 is irresistible', () => {
  const at25 = calculateValueEquation({ dream: 10, likelihood: 5, time: 2, effort: 1 });
  assert.equal(at25.score, 25);
  assert.equal(at25.tier, 'decent');

  const at24 = calculateValueEquation({ dream: 8, likelihood: 6, time: 2, effort: 1 });
  assert.equal(at24.score, 24);
  assert.equal(at24.tier, 'commodity');

  const at60 = calculateValueEquation({ dream: 10, likelihood: 6, time: 1, effort: 1 });
  assert.equal(at60.score, 60);
  assert.equal(at60.tier, 'decent');

  const at61 = calculateValueEquation({ dream: 9, likelihood: 7, time: 1, effort: 1 });
  assert.equal(at61.score, 63);
  assert.equal(at61.tier, 'irresistible');
});

test('weakest lever picks the biggest drag and attaches the matching tip', () => {
  const slowResult = calculateValueEquation({ dream: 9, likelihood: 9, time: 9, effort: 2 });
  assert.equal(slowResult.weakestLever, 'time');
  assert.equal(slowResult.tip, LEVER_TIPS.time);

  const highEffort = calculateValueEquation({ dream: 9, likelihood: 9, time: 2, effort: 8 });
  assert.equal(highEffort.weakestLever, 'effort');
  assert.equal(highEffort.tip, LEVER_TIPS.effort);

  const lowProof = calculateValueEquation({ dream: 9, likelihood: 2, time: 2, effort: 2 });
  assert.equal(lowProof.weakestLever, 'likelihood');
  assert.equal(lowProof.tip, LEVER_TIPS.likelihood);

  const weakDream = calculateValueEquation({ dream: 1, likelihood: 9, time: 2, effort: 2 });
  assert.equal(weakDream.weakestLever, 'dream');
  assert.equal(weakDream.tip, LEVER_TIPS.dream);
});

test('clamps out-of-range inputs safely', () => {
  const clamped = calculateValueEquation({
    dream: 99,
    likelihood: -5,
    time: 0,
    effort: 50,
  });
  assert.ok(clamped.score >= 0 && clamped.score <= 100);
  assert.ok(clamped.numeratorScale >= 0.78 && clamped.numeratorScale <= 1.24);
  assert.ok(clamped.denominatorScale >= 0.78 && clamped.denominatorScale <= 1.24);
});
