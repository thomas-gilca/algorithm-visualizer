import { buildBST } from '../algorithms/trees/tree.js';
import { randomDistinct } from '../utils/random.js';

let size = 10;
let tree = null;

export function mountTreeInput(container, run) {
  tree ??= buildBST(randomDistinct(size));
  container.innerHTML = `
    <label class="field" for="nodes"><span>Nodes <output id="nodesOut">${size}</output></span>
      <input type="range" id="nodes" min="3" max="20" value="${size}">
    </label>
    <button class="btn" id="random" type="button">Random tree</button>`;
  const $ = (selector) => container.querySelector(selector);

  function newTree() {
    tree = buildBST(randomDistinct(size));
    run({ root: tree });
  }

  $('#nodes').addEventListener('input', () => {
    size = Number($('#nodes').value);
    $('#nodesOut').textContent = size;
    newTree();
  });
  $('#random').addEventListener('click', newTree);

  run({ root: tree });
}