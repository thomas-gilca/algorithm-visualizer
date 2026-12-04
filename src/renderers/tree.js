const GAP_X= 44;
const GAP_Y= 64;
const R=17;

export const treeLegend = [
  { label: 'Current node', color: 'var(--compare)' },
  { label: 'Found, inserted or visited now', color: 'var(--done)' },
  { label: 'Successor', color: 'var(--key)' },
  { label: 'Visited before', color: 'var(--partial)' },
];

export function layoutTree(root) {
  const nodes = [];
  const edges = [];
  let col = 0;
  function visit(node, depth) {
    if (!node) return;
    visit(node.left, depth + 1);
    nodes.push({ id: node.id, value: node.value, col: col++, depth });
    visit(node.right, depth + 1);
    if (node.left) edges.push([node.id, node.left.id]);
    if (node.right) edges.push([node.id, node.right.id]);
  }
  visit(root, 0);
  return { nodes, edges };
}

export function nodeState(step, id) {
  if (step.swap?.includes(id)) return 'swap';
  if (step.active === id || step.compare?.includes(id)) return 'compare';
  if (step.found === id) return 'done';
  if (step.key === id) return 'key';
  if (step.marked?.includes(id)) return 'partial';
  return '';
}

export function treeSvg(root, step) {
  const { nodes, edges } = layoutTree(root);
  if (nodes.length === 0) return '<p class="empty">The tree is empty.</p>';

  const pos = new Map(nodes.map((n) => [n.id, { x: (n.col + 0.5) * GAP_X, y: n.depth * GAP_Y + R + 4 }]));
  const width = nodes.length * GAP_X;
  const height = Math.max(...nodes.map((n) => n.depth)) * GAP_Y + 2 * R + 8;

  const lines = edges
    .map(([a, b]) => {
      const p = pos.get(a);
      const q = pos.get(b);
      return `<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}"/>`;
    })
    .join('');
  const circles = nodes
    .map((n) => {
      const p = pos.get(n.id);
      return `<g class="node" data-state="${nodeState(step, n.id)}" transform="translate(${p.x} ${p.y})">
        <circle r="${R}"/><text class="v" dy="0.35em">${n.value}</text></g>`;
    })
    .join('');

  return `<svg class="tree-svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <g class="edges">${lines}</g>${circles}</svg>`;
}

export function createTreeRenderer(stage) {
  return {
    legend: treeLegend,
    build() {
      stage.className = 'stage tree';
    },
    render(step) {
      stage.innerHTML = treeSvg(step.root, step);
    },
  };
}