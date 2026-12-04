import { cloneTree, newNode } from './tree.js';

// O operație pe BST: input = { root, op, value }, op = 'insert' | 'search' | 'delete' | 'show'
export function* bstOperation({ root, op, value }) {
  let tree = cloneTree(root); // nu modificăm arborele primit
  let comparisons = 0;

  const snap = (extra) => ({
    root: cloneTree(tree), // fiecare pas are copia lui
    stats: { Comparisons: comparisons },
    ...extra,
  });

  function* find(x) {
    let parent = null;
    let node = tree;
    while (node) {
      comparisons++;
      if (x === node.value) {
        yield snap({ line: 1, found: node.id, msg: `${x} = ${node.value}: found it` });
        return { node, parent };
      }
      const dir = x < node.value ? 'left' : 'right';
      yield snap({ line: 2, active: node.id, msg: `${x} ${x < node.value ? '<' : '>'} ${node.value}: go ${dir}` });
      parent = node;
      node = node[dir];
    }
    return { node: null, parent };
  }

  function* search(x) {
    yield snap({ line: 0, msg: `Search for ${x}, starting at the root` });
    const { node } = yield* find(x);
    if (!node) yield snap({ line: 2, msg: `Reached an empty spot: ${x} is not in the tree` });
  }

  function* insert(x) {
    yield snap({ line: 3, msg: `Insert ${x}: first search for it` });
    const { node, parent } = yield* find(x);
    if (node) {
      yield snap({ line: 1, found: node.id, msg: `${x} is already in the tree, nothing to insert` });
      return;
    }
    const created = newNode(x);
    if (!parent) tree = created;
    else if (x < parent.value) parent.left = created;
    else parent.right = created;
    yield snap({
      line: 4,
      found: created.id,
      msg: parent
        ? `Empty spot: ${x} becomes the ${x < parent.value ? 'left' : 'right'} child of ${parent.value}`
        : `The tree was empty: ${x} becomes the root`,
    });
  }

  function* remove(x) {
    yield snap({ line: 5, msg: `Delete ${x}: first search for it` });
    const { node, parent } = yield* find(x);
    if (!node) {
      yield snap({ line: 5, msg: `${x} is not in the tree, nothing to delete` });
      return;
    }

    // cazul 3: doi copii -> succesorul (cel mai mic din subarborele drept)
    if (node.left && node.right) {
      let succParent = node;
      let succ = node.right;
      yield snap({ line: 8, found: node.id, key: succ.id, msg: `${x} has two children: find the smallest value in its right subtree` });
      while (succ.left) {
        succParent = succ;
        succ = succ.left;
        yield snap({ line: 9, found: node.id, key: succ.id, msg: `Go left to ${succ.value}` });
      }
      node.value = succ.value;
      yield snap({ line: 9, found: node.id, key: succ.id, msg: `The successor is ${succ.value}: copy it up, then remove the old ${succ.value} node` });
      // succesorul nu are copil stâng, deci îl scoatem ca în cazul cu un copil
      if (succParent.left === succ) succParent.left = succ.right;
      else succParent.right = succ.right;
      yield snap({ line: 9, found: node.id, msg: `Done: ${x} is gone and the tree is still a BST` });
      return;
    }

    // cazurile 1 și 2: frunză sau un singur copil
    const child = node.left ?? node.right;
    if (!parent) tree = child;
    else if (parent.left === node) parent.left = child;
    else parent.right = child;
    yield snap(
      child
        ? { line: 7, found: child.id, msg: `${x} had one child: ${child.value} takes its place` }
        : { line: 6, msg: `${x} was a leaf: just remove it` },
    );
  }

  if (op === 'insert') yield* insert(value);
  else if (op === 'search') yield* search(value);
  else if (op === 'delete') yield* remove(value);
  else yield snap({ line: -1, msg: tree ? 'Insert, search or delete a value to see the steps.' : 'The tree is empty. Insert a value.' });
}

export default {
  id: 'bst',
  name: 'Binary Search Tree',
  category: 'trees',
  input: 'bst',
  renderer: 'tree',
  run: bstOperation,
  code: [
    'search(x): start at the root',
    '  if x = node.value: found',
    '  if x < node.value: go left, else go right',
    'insert(x): search for x',
    '  at the empty spot, create a node with x',
    'delete(x): search for x, then',
    '  leaf: remove it',
    '  one child: the child takes its place',
    '  two children: find the successor',
    '    (leftmost in the right subtree), copy it, remove it',
  ],
  complexity: { Search: 'O(h)', Insert: 'O(h)', Delete: 'O(h)', 'h, balanced': 'O(log n)', 'h, worst': 'O(n)' },
};