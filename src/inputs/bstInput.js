import { buildBST } from '../algorithms/trees/tree.js';
import { randomDistinct } from '../utils/random.js';

let tree = null; // arborele curent, păstrat între operații

export function mountBstInput(container, run) {
  tree ??= buildBST(randomDistinct(10));
  container.innerHTML = `
    <form class="custom" id="opForm">
      <label class="field" for="value">Value
        <input class="text num" id="value" type="number" min="1" max="99" required>
      </label>
      <button class="btn" type="submit" data-op="insert">Insert</button>
      <button class="btn" type="submit" data-op="search">Search</button>
      <button class="btn" type="submit" data-op="delete">Delete</button>
    </form>
    <button class="btn" id="random" type="button">Random tree</button>
    <button class="btn" id="clear" type="button">Clear</button>`;
  const $ = (selector) => container.querySelector(selector);

  function apply(op, value) {
    const steps = run({ root: tree, op, value });
    tree = steps.at(-1).root; // ultimul pas conține arborele de după operație
  }

  $('#opForm').addEventListener('submit', (e) => {
    e.preventDefault();
    apply(e.submitter.dataset.op, Number($('#value').value)); // submitter = butonul apăsat
  });
  $('#random').addEventListener('click', () => {
    tree = buildBST(randomDistinct(10));
    apply('show');
  });
  $('#clear').addEventListener('click', () => {
    tree = null;
    apply('show');
  });

  apply('show');
}