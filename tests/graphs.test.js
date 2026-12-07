import { describe, it, expect } from 'vitest';
import { GRAPHS } from '../src/data/graphs.js';
import { bfs } from '../src/algorithms/graphs/bfs.js';
import { dfs } from '../src/algorithms/graphs/dfs.js';

const lastStep = (steps) => [...steps].at(-1);

describe('graphs', () => {
  it('BFS gives the fewest edges from A', () => {
    const last = lastStep(bfs({ graph: GRAPHS.city, start: 'A' }));
    expect(last.labels).toEqual({ A: 0, B: 1, C: 1, D: 2, E: 2, F: 2, G: 3 });
  });

  it('DFS reaches only its own island', () => {
    const last = lastStep(dfs({ graph: GRAPHS.islands, start: 'A' }));
    expect(Object.keys(last.labels).sort()).toEqual(['A', 'B', 'C', 'D']);
  });
});