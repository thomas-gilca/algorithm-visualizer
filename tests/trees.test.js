import { describe, it, expect } from 'vitest';
import { bstOperation } from '../src/algorithms/trees/bst.js';
import { buildBST, inorderValues } from '../src/algorithms/trees/tree.js';
import { randomInt } from '../src/utils/random.js';

const lastStep = (steps) => [...steps].at(-1);
const ascending = (array) => [...array].sort((x, y) => x - y);

describe('binary search tree', () => {
  it('stays a valid BST after 300 random inserts and deletes', () => {
    let root = null;
    const values = new Set();
    for (let t = 0; t < 300; t++) {
      const value = randomInt(1, 40);
      const op = Math.random() < 0.6 ? 'insert' : 'delete';
      root = lastStep(bstOperation({ root, op, value })).root;
      if (op === 'insert') values.add(value);
      else values.delete(value);
      expect(inorderValues(root)).toEqual(ascending([...values]));
    }
  });

  it('search does not change the tree', () => {
    const root = buildBST([50, 30, 70, 20, 40]);
    const after = lastStep(bstOperation({ root, op: 'search', value: 40 })).root;
    expect(inorderValues(after)).toEqual([20, 30, 40, 50, 70]);
  });
});