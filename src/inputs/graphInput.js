import { GRAPHS } from '../data/graphs.js';

let graphId = 'city';
let start = 'A';
let target = null;

export function mountGraphInput(container, run, entry, stage) {
  const allowed = entry.graphs ?? Object.keys(GRAPHS);
  if (!allowed.includes(graphId)) graphId = allowed[0];

  const graphOptions = allowed
    .map((id) => `<option value="${id}"${id === graphId ? ' selected' : ''}>${GRAPHS[id].name}</option>`)
    .join('');
  container.innerHTML = `
    <label class="field" for="graph">Graph <select id="graph">${graphOptions}</select></label>
    ${entry.usesStart === false ? '' : '<label class="field" for="start">Start <select id="start"></select></label>'}
    ${entry.usesTarget ? '<label class="field" for="target">Target <select id="target"></select></label>' : ''}`;
  const $ = (selector) => container.querySelector(selector);

  function fillNodeSelects() {
    const ids = GRAPHS[graphId].nodes.map((n) => n.id);
    if (!ids.includes(start)) start = ids[0];
    if (!ids.includes(target)) target = ids.at(-1);
    const options = (selected) => ids.map((id) => `<option${id === selected ? ' selected' : ''}>${id}</option>`).join('');
    if ($('#start')) $('#start').innerHTML = options(start);
    if ($('#target')) $('#target').innerHTML = options(target);
  }

  function go() {
    run({ graph: GRAPHS[graphId], start, target: entry.usesTarget ? target : null });
  }

  $('#graph').addEventListener('change', () => {
    graphId = $('#graph').value;
    fillNodeSelects();
    go();
  });
  $('#start')?.addEventListener('change', () => {
    start = $('#start').value;
    go();
  });
  $('#target')?.addEventListener('change', () => {
    target = $('#target').value;
    go();
  });
  if (stage) {
    stage.onclick = entry.usesStart === false ? null : (e) => {
      const node = e.target.closest('[data-node]');
      if (!node) return;
      start = node.dataset.node;
      fillNodeSelects();
      go();
    };
  }

  fillNodeSelects();
  go();
}