
export const numbersLegend = [
  { label: 'Current prime i', color: 'var(--key)' },
  { label: 'Crossing out now', color: 'var(--swap)' },
  { label: 'Already crossed out (repeated work)', color: 'var(--compare)' },
  { label: 'Prime', color: 'var(--done)' },
];

export function createNumbersRenderer(stage) {
  let boxes = [];

  function build({ n }) {
    stage.className = n > 120 ? 'stage numbers wide' : 'stage numbers';
    stage.style.setProperty('--cols', n > 120 ? 20 : 10);
    stage.replaceChildren();
    boxes = [null];
    for (let x = 1; x <= n; x++) {
      const box = document.createElement('div');
      box.className = 'sieve-cell';
      box.innerHTML = `<span class="cell-n">${x}</span><span class="cell-by"></span>`;
      stage.append(box);
      boxes.push(box);
    }
  }

  function render(step) {
    for (let x = 1; x < boxes.length; x++) {
      const box = boxes[x];
      let state = step.cells[x];
      if (x === step.current) state = 'current';
      if (x === step.marking) state = 'marking';
      if (x === step.again) state = 'again';
      box.dataset.state = state;
      box.lastChild.textContent = step.by[x] ? `÷${step.by[x]}` : '';
    }
    stage.setAttribute('aria-label', step.msg ?? '');
  }

  return { build, render, legend: numbersLegend };
}
