import { adjacency, edgeKey } from './graph.js';

export function* bfs({ graph, start }) {
  const adj = adjacency(graph);
  const dist = { [start]: 0 };
  const queue = [start];
  const nodeStates = { [start]: 'frontier' }; 
  const edgeStates = {}; 

  const snap = (extra) => ({
    graph,
    nodeStates: { ...nodeStates },
    edgeStates: { ...edgeStates },
    labels: { ...dist }, 
    vars: { Queue: queue.join(', ') || '(empty)' },
    stats: { Discovered: Object.keys(dist).length },
    ...extra,
  });

  yield snap({ line: 1, msg: `Start at ${start}: distance 0, put it in the queue` });

  while (queue.length > 0) {
    const u = queue.shift();
    nodeStates[u] = 'current';
    yield snap({ line: 3, msg: `Take ${u} from the front of the queue` });

    for (const { to: v } of adj.get(u)) {
      const key = edgeKey(graph, u, v);
      if (v in dist) {
        const before = edgeStates[key];
        edgeStates[key] = 'active';
        yield snap({ line: 5, msg: `${v} already has a distance, skip it` });
        if (before) edgeStates[key] = before;
        else delete edgeStates[key];
        continue;
      }
      dist[v] = dist[u] + 1;
      nodeStates[v] = 'frontier';
      edgeStates[key] = 'tree';
      queue.push(v);
      yield snap({ line: 5, msg: `${v} is new: distance ${dist[u]} + 1 = ${dist[v]}, add it to the queue` });
    }

    nodeStates[u] = 'done';
    yield snap({ line: 6, msg: `${u} is finished` });
  }

  yield snap({ line: -1, msg: `Done. The numbers are the fewest edges from ${start}; green edges form the BFS tree.` });
}

export default {
  id: 'bfs',
  name: 'Breadth-first search',
  category: 'graphs',
  input: 'graph',
  renderer: 'graph',
  run: bfs,
  code: [
    'BFS(G, start)',
    '  dist[start] = 0;  queue = [start]',
    '  while queue is not empty',
    '    u = queue.pop_front()',
    '    for each neighbour v of u',
    '      if v has no dist: dist[v] = dist[u] + 1, push v',
    '    u is finished',
  ],
  complexity: { Time: 'O(V + E)', Memory: 'O(V)', 'Shortest path': 'in edges, not weights' },
};