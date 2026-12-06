import { buildHeap } from '../algorithms/trees/heap.js';
import { randomDistinct } from '../utils/random.js';

let heap = null; 

export function mountHeapInput(container, run) {
  heap ??= buildHeap(randomDistinct(7));
  container.innerHTML = `
    <form class="custom" id="insertForm">
      <label class="field" for="value">Value
        <input class="text num" id="value" type="number" min="1" max="99" required>
      </label>
      <button class="btn" type="submit">Insert</button>
    </form>
    <button class="btn" id="extract" type="button">Extract min</button>
    <button class="btn" id="random" type="button">Random heap</button>`;
  const $ = (selector) => container.querySelector(selector);

  function apply(op, value) {
    const steps = run({ heap, op, value });
    heap = steps.at(-1).array;
  }

  $('#insertForm').addEventListener('submit', (e) => {
    e.preventDefault();
    apply('insert', Number($('#value').value));
  });
  $('#extract').addEventListener('click', () => apply('extract'));
  $('#random').addEventListener('click', () => {
    heap = buildHeap(randomDistinct(7));
    apply('show');
  });

  apply('show');
}