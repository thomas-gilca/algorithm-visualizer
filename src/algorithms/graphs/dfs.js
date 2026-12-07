import { adjacency, edgeKey } from './graph.js';

export function* dfs({ graph, start }) {
  const adj = adjacency(graph);
  const order = {}; 
  const stack = []; 
  const nodeStates = {};
  const edgeStates = {};
  let counter = 0;

  const snap = (extra) => ({
    graph,
    nodeStates: { ...nodeStates },
    edgeStates: { ...edgeStates },
    labels: { ...order },
    vars: { Stack: stack.join(' → ') || '(empty)' },
    stats: { Visited: counter },
    ...extra,
  });

  function* visit(u) {
    order[u] = ++counter;
    stack.push(u);
    nodeStates[u] = 'current';
    yield snap({ line: 1, msg: `Visit ${u} (number ${order[u]})` });

    for (const { to: v } of adj.get(u)) {
      const key = edgeKey(graph, u, v);
      if (v in order) {
        const before = edgeStates[key];
        edgeStates[key] = 'active';
        yield snap({ line: 3, msg: `${v} is already visited, skip it` });
        if (before) edgeStates[key] = before;
        else delete edgeStates[key];
        continue;
      }
      edgeStates[key] = 'tree';
      nodeStates[u] = 'frontier';
      yield snap({ line: 3, msg: `${v} is not visited: go deeper, from ${u} to ${v}` });
      yield* visit(v);
      nodeStates[u] = 'current';
      yield snap({ line: 2, msg: `Back at ${u}: continue with its next neighbour` });
    }

    stack.pop();
    nodeStates[u] = 'done';
    yield snap({ line: 4, msg: `${u} has no unvisited neighbours left: it is finished` });
  }

  yield* visit(start);
  yield snap({ line: -1, msg: 'Done. The numbers show the order in which DFS reached the nodes.' });
}

export default {
  id: 'dfs',
  name: 'Depth-first search',
  category: 'graphs',
  input: 'graph',
  renderer: 'graph',
  run: dfs,
  code: [
    'DFS(u)',
    '  mark u as visited',
    '  for each neighbour v of u',
    '    if v is not visited: DFS(v)',
    '  u is finished',
  ],
  complexity: { Time: 'O(V + E)', Memory: 'O(V)' },
};