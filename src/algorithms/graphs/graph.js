export function adjacency(graph) {
  const adj = new Map(graph.nodes.map((n) => [n.id, []]));
  for (const [u, v, w = 1] of graph.edges) {
    adj.get(u).push({ to: v, w });
    if (!graph.directed) adj.get(v).push({ to: u, w });
  }
  for (const list of adj.values()) list.sort((p, q) => p.to.localeCompare(q.to));
  return adj;
}

export function edgeKey(graph, u, v) {
  return graph.directed || u < v ? `${u}-${v}` : `${v}-${u}`;
}

export const showDist = (d) => (d === Infinity ? '∞' : String(d));