
const LINES = {
  pre: { visit: 2, left: 3, right: 4 },
  in: { left: 2, visit: 3, right: 4 },
  post: { left: 2, right: 3, visit: 4 },
};

function depthFirst(order) {
  return function* ({ root }) {
    const lines = LINES[order];
    const output = [];
    const visited = [];

    const snap = (extra) => ({
      root,
      marked: [...visited],
      vars: { Output: output.join(', ') || '(empty)' },
      ...extra,
    });

    function* visit(node) {
      output.push(node.value);
      visited.push(node.id);
      yield snap({ line: lines.visit, found: node.id, msg: `Visit ${node.value}` });
    }

    function* go(node) {
      if (!node) return;
      if (order === 'pre') yield* visit(node);
      if (node.left) yield snap({ line: lines.left, active: node.id, msg: `From ${node.value}, go into the left subtree` });
      yield* go(node.left);
      if (order === 'in') yield* visit(node);
      if (node.right) yield snap({ line: lines.right, active: node.id, msg: `From ${node.value}, go into the right subtree` });
      yield* go(node.right);
      if (order === 'post') yield* visit(node);
    }

    yield snap({ line: 0, msg: root ? 'Start at the root' : 'The tree is empty' });
    yield* go(root);
    if (root) yield snap({ line: -1, msg: `Done: ${output.join(', ')}` });
  };
}

export function* levelOrder({ root }) {
  const output = [];
  const visited = [];
  const queue = root ? [root] : [];

  const snap = (extra) => ({
    root,
    marked: [...visited],
    vars: {
      Queue: queue.map((n) => n.value).join(', ') || '(empty)',
      Output: output.join(', ') || '(empty)',
    },
    ...extra,
  });

  yield snap({ line: 1, msg: root ? 'Put the root in the queue' : 'The tree is empty' });
  while (queue.length > 0) {
    const node = queue.shift();
    output.push(node.value);
    visited.push(node.id);
    yield snap({ line: 3, found: node.id, msg: `Take ${node.value} from the front of the queue and visit it` });
    const kids = [node.left, node.right].filter(Boolean);
    if (kids.length > 0) {
      queue.push(...kids);
      yield snap({ line: 4, active: node.id, msg: `Add its children to the back of the queue: ${kids.map((k) => k.value).join(', ')}` });
    }
  }
  if (root) yield snap({ line: -1, msg: `Done: ${output.join(', ')}` });
}

const shared = { category: 'trees', input: 'tree', renderer: 'tree' };
const dfsComplexity = { Time: 'O(n)', Memory: 'O(h)' };

export const preorder = {
  ...shared,
  id: 'preorder',
  name: 'Preorder traversal',
  run: depthFirst('pre'),
  code: ['preorder(node)', '  if node is empty: return', '  visit(node)', '  preorder(node.left)', '  preorder(node.right)'],
  complexity: dfsComplexity,
};

export const inorder = {
  ...shared,
  id: 'inorder',
  name: 'Inorder traversal',
  run: depthFirst('in'),
  code: ['inorder(node)', '  if node is empty: return', '  inorder(node.left)', '  visit(node)', '  inorder(node.right)'],
  complexity: dfsComplexity,
};

export const postorder = {
  ...shared,
  id: 'postorder',
  name: 'Postorder traversal',
  run: depthFirst('post'),
  code: ['postorder(node)', '  if node is empty: return', '  postorder(node.left)', '  postorder(node.right)', '  visit(node)'],
  complexity: dfsComplexity,
};

export const levelorder = {
  ...shared,
  id: 'level-order',
  name: 'Level-order traversal',
  run: levelOrder,
  code: [
    'levelOrder(root)',
    '  queue = [root]',
    '  while queue is not empty',
    '    node = queue.pop_front();  visit(node)',
    '    push node.left and node.right, if they exist',
  ],
  complexity: { Time: 'O(n)', Memory: 'O(width)' },
};