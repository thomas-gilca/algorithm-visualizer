
let nextId = 1;
const newNode = (value) => ({ id: nextId++, value, left: null, right: null });

function insert(node, x) {
  if (!node) return newNode(x);
  if (x < node.value) node.left = insert(node.left, x);
  else if (x > node.value) node.right = insert(node.right, x);
  return node;
}

function contains(node, x) {
  while (node) {
    if (x === node.value) return true;
    node = x < node.value ? node.left : node.right;
  }
  return false;
}

function inorder(node, out = []) {
  if (node) {
    inorder(node.left, out);
    out.push(node.value);
    inorder(node.right, out);
  }
  return out;
}

function height(node) {
  return node ? 1 + Math.max(height(node.left), height(node.right)) : 0;
}

function remove(node, x) {
  if (!node) return null;
  if (x < node.value) node.left = remove(node.left, x);
  else if (x > node.value) node.right = remove(node.right, x);
  else {
    if (!node.left) return node.right; 
    if (!node.right) return node.left; 
    let succ = node.right; 
    while (succ.left) succ = succ.left;
    node.value = succ.value;
    node.right = remove(node.right, succ.value);
  }
  return node;
}

let root = null;
for (const v of [50, 30, 70, 20, 40, 60, 80]) root = insert(root, v);
console.log(inorder(root)); 
console.log(contains(root, 60), contains(root, 65));
console.log(height(root));

root = remove(root, 50);
console.log(inorder(root));
console.log(root.value); 

let line = null;
for (const v of [1, 2, 3, 4, 5, 6, 7]) line = insert(line, v);
console.log(height(line));