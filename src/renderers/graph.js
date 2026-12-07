import { edgeKey } from '../algorithms/graphs/graph.js';

const R = 18;

export const graphLegend = [
  { label: 'Current node or edge', color: 'var(--compare)' },
  { label: 'Discovered, waiting', color: 'var(--key)' },
  { label: 'Finished, or edge in the tree', color: 'var(--done)' },
  { label: 'Final path', color: 'var(--swap)' },
];

const NODE_CLASS = { current: 'compare', frontier: 'key', done: 'done' };

function edgeSvg(graph, step, [u, v, w], pos) {
  const a = pos.get(u);
  const b = pos.get(v);
  const len = Math.hypot(b.x - a.x, b.y - a.y);
  const ux = (b.x - a.x) / len;
  const uy = (b.y - a.y) / len;
  const end = R + (graph.directed ? 3 : 0);
  const x1 = a.x + ux * R;
  const y1 = a.y + uy * R;
  const x2 = b.x - ux * end;
  const y2 = b.y - uy * end;
  const state = step.edgeStates?.[edgeKey(graph, u, v)] ?? '';
  const arrow = graph.directed ? ' marker-end="url(#arrow)"' : '';
  const label = w === undefined ? '' : `<text class="w" x="${(a.x + b.x) / 2}" y="${(a.y + b.y) / 2}" dy="-5">${w}</text>`;
  return `<g class="edge" data-state="${state}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${arrow}/>${label}</g>`;
}

function nodeSvg(step, n) {
  const state = NODE_CLASS[step.nodeStates?.[n.id]] ?? '';
  const label = step.labels?.[n.id];
  const above = label === undefined || label === '' ? '' : `<text class="label" y="${-R - 7}">${label}</text>`;
  return `<g class="node" data-node="${n.id}" data-state="${state}" transform="translate(${n.x} ${n.y})">
  <circle r="${R}"/><text class="v" dy="0.35em">${n.id}</text>${above}</g>`;
}

export function createGraphRenderer(stage) {
  return {
    legend: graphLegend,
    build() {
      stage.className = 'stage graph';
    },
    render(step) {
      const { graph } = step;
      const pos = new Map(graph.nodes.map((n) => [n.id, n]));
      const edges = graph.edges.map((e) => edgeSvg(graph, step, e, pos)).join('');
      const nodes = graph.nodes.map((n) => nodeSvg(step, n)).join('');
      stage.innerHTML = `
        <svg class="graph-svg" viewBox="0 0 600 360">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path class="arrowhead" d="M0 0L10 5L0 10z"/>
            </marker>
          </defs>
          ${edges}${nodes}
        </svg>`;
    },
  };
}