import assert from 'node:assert';
import {
  getHiLoTag,
  computeTrueCount,
  calculatePlayerAdvantage,
  calculateKellyBetSize,
  calculateSchlesingerScore,
  createShoe
} from '../src/index.ts';

console.log('[Test Suite] Running card-counting-simulator validation...');

// Test 1: Hi-Lo Tagging
assert.strictEqual(getHiLoTag('2'), 1);
assert.strictEqual(getHiLoTag('6'), 1);
assert.strictEqual(getHiLoTag('8'), 0);
assert.strictEqual(getHiLoTag('K'), -1);
assert.strictEqual(getHiLoTag('A'), -1);

// Test 2: True Count Conversion
const tc1 = computeTrueCount(8, 2.0);
assert.strictEqual(tc1, 4.0, 'RC +8 with 2.0 decks remaining must yield TC +4');

const tc2 = computeTrueCount(-6, 3.0);
assert.strictEqual(tc2, -2.0, 'RC -6 with 3.0 decks remaining must yield TC -2');

// Test 3: Player Advantage Drift
const edge1 = calculatePlayerAdvantage(1.0, -0.50);
assert.strictEqual(edge1, 0.0, 'TC +1 with -0.50% base must be neutral breakeven');

const edge3 = calculatePlayerAdvantage(3.0, -0.50);
assert.strictEqual(edge3, 1.0, 'TC +3 with -0.50% base must yield +1.00% player advantage');

// Test 4: Kelly Sizing
const kelly = calculateKellyBetSize(10000, 1.0, 15);
assert.strictEqual(kelly.halfKellyBet > 15, true, 'Positive edge must elevate Half-Kelly sizing above table minimum');
assert.strictEqual(kelly.quarterKellyBet <= kelly.halfKellyBet, true);

// Test 5: SCORE Benchmarking
assert.strictEqual(calculateSchlesingerScore(3.0), 75.8, 'TC +3: 1,000,000 * 0.01^2 / 1.32');
assert.strictEqual(calculateSchlesingerScore(1.0), 0, 'No edge must yield zero SCORE');
// Simulated 6-deck S17 DAS game, 75% dealt, 1-12 spread: +1.232 units per 100 rounds, variance 14.43 per round
assert.strictEqual(calculateSchlesingerScore(0, 1.232, Math.sqrt(14.43 * 100)), 10.52);
assert.strictEqual(calculateSchlesingerScore(4.0, -5, 100), 0, 'A losing game must yield zero SCORE');

// Test 6: Shoe Creation
const shoe = createShoe(6);
assert.strictEqual(shoe.length, 312, '6 decks must total 312 cards');

console.log('✓ All 6 card-counting simulation test suites passed.');
