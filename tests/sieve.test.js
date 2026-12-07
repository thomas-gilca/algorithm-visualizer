import { describe, it, expect } from 'vitest';
import { sieve } from '../src/algorithms/math/sieve.js';


const isPrime = (x) => {
  if (x < 2) return false;
  for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
  return true;
};

describe('sieve', () => {
  it('finds exactly the primes up to n', () => {
    for (const n of [10, 30, 97, 100, 300]) {
      const steps = [...sieve({ n })];
      const last = steps.at(-1);
      for (let x = 2; x <= n; x++) {
        expect(last.cells[x] === 'prime').toBe(isPrime(x));
      }
    }
  });

  it('finds 25 primes up to 100', () => {
    const last = [...sieve({ n: 100 })].at(-1);
    expect(last.stats['Primes found']).toBe(25);
  });

  it('crosses out each composite number exactly once', () => {
    const last = [...sieve({ n: 100 })].at(-1);
    expect(last.stats['Crossed out']).toBe(100 - 1 - 25);
  });
});
