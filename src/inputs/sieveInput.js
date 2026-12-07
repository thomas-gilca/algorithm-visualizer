let n = 100;

export function mountSieveInput(container, run) {
  container.innerHTML = `
    <label class="field" for="limit"><span>Up to n = <output id="limitOut">${n}</output></span>
      <input type="range" id="limit" min="10" max="300" step="10" value="${n}">
    </label>`;
  const $ = (selector) => container.querySelector(selector);

  $('#limit').addEventListener('input', () => {
    n = Number($('#limit').value);
    $('#limitOut').textContent = n;
    run({ n });
  });

  run({ n });
}
