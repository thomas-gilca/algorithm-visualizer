
export function* heapOperation({ heap, op, value }) {
  const a = [...heap];
  let comparisons = 0;
  let swaps = 0;

  const snap = (extra) => ({
    array: [...a],
    stats: { Comparisons: comparisons, Swaps: swaps },
    vars: { Size: a.length },
    ...extra,
  });

  function* insert(x) {
    a.push(x);
    let i = a.length - 1;
    yield snap({ line: 0, found: i, msg: `Put ${x} at the end, index ${i}` });
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      comparisons++;
      yield snap({ line: 1, compare: [i, parent], msg: `Compare ${a[i]} with its parent ${a[parent]}` });
      if (a[parent] <= a[i]) {
        yield snap({ line: 1, found: i, msg: `${a[parent]} ≤ ${a[i]}: the heap is valid again` });
        return;
      }
      [a[i], a[parent]] = [a[parent], a[i]];
      swaps++;
      yield snap({ line: 2, swap: [i, parent], msg: `The parent was bigger: swap, ${a[parent]} moves up` });
      i = parent;
    }
    yield snap({ line: 1, found: 0, msg: `${x} reached the root: it is the new minimum` });
  }

  function* extractMin() {
    if (a.length === 0) {
      yield snap({ line: 3, msg: 'The heap is empty' });
      return;
    }
    const min = a[0];
    yield snap({ line: 3, found: 0, msg: `The minimum is at the root: ${min}` });
    const last = a.pop();
    if (a.length === 0) {
      yield snap({ line: 3, msg: `Removed ${min}. The heap is now empty` });
      return;
    }
    a[0] = last;
    yield snap({ line: 4, key: 0, msg: `Removed ${min}. Move the last element, ${last}, to the root` });

    let i = 0;
    while (2 * i + 1 < a.length) {
      const left = 2 * i + 1;
      const right = left + 1;
      let child = left;
      if (right < a.length) {
        comparisons++;
        if (a[right] < a[left]) child = right;
      }
      comparisons++;
      yield snap({ line: 5, compare: [i, child], msg: `The smaller child of ${a[i]} is ${a[child]}` });
      if (a[i] <= a[child]) break;
      [a[i], a[child]] = [a[child], a[i]];
      swaps++;
      yield snap({ line: 6, swap: [i, child], msg: `${a[child]} is bigger than ${a[i]}: swap them` });
      i = child;
    }
    yield snap({ line: 5, found: i, msg: `Done: the heap is valid again` });
  }

  if (op === 'insert') yield* insert(value);
  else if (op === 'extract') yield* extractMin();
  else yield snap({ line: -1, msg: a.length ? 'Insert a value or extract the minimum.' : 'The heap is empty. Insert a value.' });
}

export function buildHeap(values) {
  const a = [];
  for (const v of values) {
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (a[p] <= a[i]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  return a;
}

export default {
  id: 'min-heap',
  name: 'Binary heap (min)',
  category: 'trees',
  input: 'heap',
  renderer: 'heap',
  run: heapOperation,
  code: [
    'insert(x): put x at the end',
    '  while x has a parent bigger than x',
    '    swap x with its parent',
    'extractMin(): the minimum is the root',
    '  move the last element to the root',
    '  while it has a child smaller than it',
    '    swap it with the smaller child',
  ],
  complexity: { Insert: 'O(log n)', 'Extract min': 'O(log n)', 'Read min': 'O(1)', Memory: 'O(n)' },
};