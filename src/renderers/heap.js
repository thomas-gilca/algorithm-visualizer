import { treeSvg, nodeState } from './tree.js';

export const heapLegend = [
  { label: 'Comparing', color: 'var(--compare)' },
  { label: 'Swapping', color: 'var(--swap)' },
  { label: 'Moved to the root', color: 'var(--key)' },
  { label: 'New or final position', color: 'var(--done)' },
];

function arrayToTree(a, i = 0) {
  if (i >= a.length) return null;
  return { id: i, value: a[i], left: arrayToTree(a, 2 * i + 1), right: arrayToTree(a, 2 * i + 2) };
}

export function createHeapRenderer(stage) {
  return {
    legend: heapLegend,
    build() {
      stage.className = 'stage heap';
    },
    render(step) {
      const slots = step.array
        .map((v, i) => `<div class="slot" data-state="${nodeState(step, i)}"><span class="sv">${v}</span><span class="si">${i}</span></div>`)
        .join('');
      stage.innerHTML = `
        <div class="heap-tree">${treeSvg(arrayToTree(step.array), step)}</div>
        <div class="heap-array">${slots}</div>`;
    },
  };
}