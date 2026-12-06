import { describe, it, expect } from 'vitest';
import { bstOperation } from '../src/algorithms/trees/bst.js';
import { buildBST, inorderValues } from '../src/algorithms/trees/tree.js';
import { inorder, preorder, levelorder } from '../src/algorithms/trees/traversals.js';
import { heapOperation, buildHeap } from '../src/algorithms/trees/heap.js';
import { randomDistinct, randomInt } from '../src/utils/random.js';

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

describe('traversals', () => {
  const root = buildBST([50, 30, 70, 20, 40, 60, 80]);

  it('inorder of a BST is sorted', () => {
    expect(lastStep(inorder.run({ root })).vars.Output).toBe('20, 30, 40, 50, 60, 70, 80');
  });

  it('preorder starts with the root', () => {
    expect(lastStep(preorder.run({ root })).vars.Output).toBe('50, 30, 20, 40, 70, 60, 80');
  });

  it('level order goes level by level', () => {
    expect(lastStep(levelorder.run({ root })).vars.Output).toBe('50, 30, 70, 20, 40, 60, 80');
  });
});

describe('min-heap', () => {
  it('extracting everything gives the values in ascending order', () => {
    const values = randomDistinct(15);
    let heap = buildHeap(values);
    const out = [];
    while (heap.length > 0) {
      out.push(heap[0]);
      heap = lastStep(heapOperation({ heap, op: 'extract' })).array;
    }
    expect(out).toEqual(ascending(values));
  });

  it('insert keeps every parent smaller than its children', () => {
    let heap = [];
    for (const v of randomDistinct(20)) {
      heap = lastStep(heapOperation({ heap, op: 'insert', value: v })).array;
      for (let i = 1; i < heap.length; i++) {
        expect(heap[Math.floor((i - 1) / 2)]).toBeLessThanOrEqual(heap[i]);
      }
    }
  });
});