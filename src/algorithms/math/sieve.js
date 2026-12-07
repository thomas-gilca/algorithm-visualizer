
export function* sieve({ n }) {
  const state = new Array(n + 1).fill('');
  state[0] = state[1] = 'skip';
  const by = new Array(n + 1).fill(null);
  let primes = 0;
  let crossed = 0;
  let visits = 0;

  const snap = (extra) => ({
    cells: [...state],
    by: [...by],
    stats: { 'Primes found': primes, 'Crossed out': crossed, 'Total visits': visits },
    ...extra,
  });

  yield snap({ line: 1, msg: `Every number from 2 to ${n} starts as a possible prime.` });

  let i = 2;
  for (; i * i <= n; i++) {
    if (state[i] === 'composite') {
      yield snap({ line: 3, current: i, vars: { i }, msg: `${i} is already crossed out (a multiple of ${by[i]}), so skip it.` });
      continue;
    }

    state[i] = 'prime';
    primes++;
    yield snap({
      line: 3,
      current: i,
      vars: { i, 'i²': i * i },
      msg: `Nobody crossed out ${i}, so ${i} is prime. Cross out its multiples, starting at ${i}² = ${i * i}.`,
    });

    for (let j = i * i; j <= n; j += i) {
      visits++;
      if (state[j] === 'composite') {
        yield snap({ line: 5, current: i, again: j, vars: { i, j }, msg: `${j} = ${i} × ${j / i} was already crossed out by ${by[j]}.` });
        continue;
      }
      state[j] = 'composite';
      by[j] = i;
      crossed++;
      yield snap({ line: 5, current: i, marking: j, vars: { i, j }, msg: `Cross out ${j} = ${i} × ${j / i}.` });
    }
  }

  yield snap({
    line: 2,
    vars: { i, 'i²': i * i },
    msg: `${i}² = ${i * i} > ${n}: every composite number up to ${n} has a factor ≤ ${i - 1}, so we can stop.`,
  });

  for (let x = 2; x <= n; x++) {
    if (state[x] === '') {
      state[x] = 'prime';
      primes++;
    }
  }
  const list = state.flatMap((s, x) => (s === 'prime' ? [x] : []));
  yield snap({ line: 6, msg: `Done: ${primes} primes up to ${n}: ${list.join(', ')}.` });
}

export default {
  id: 'sieve',
  name: 'Sieve of Eratosthenes',
  about: 'Finds every prime up to n by crossing out the multiples of each prime. Whatever survives is prime.',
  category: 'math',
  input: 'sieve',
  renderer: 'numbers',
  run: sieve,
  code: [
    'sieve(n)',
    '  mark 2..n as possible primes',
    '  for i = 2 while i × i ≤ n',
    '    if i is not crossed out: i is prime',
    '      for j = i × i; j ≤ n; j += i',
    '        cross out j',
    '  every number not crossed out is prime',
  ],
  complexity: { Time: 'O(n log log n)', Memory: 'O(n)', 'Why start at i²': 'smaller multiples were crossed by smaller primes' },
};
