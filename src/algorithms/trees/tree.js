let nextId=1;

export function newNode(value){
    return { id: nextId++, value, left: null, right:null };
}

export function cloneTree(node){
    if(!node) return null;
    return {id: node.id, value: node.value, left:cloneTree(node.left), right: cloneTree(node.right)};
}

export function insertValue(root,value){
    if(!root) return newNode(value);
    if(value<root.value) root.left= insertValue(root.left,value)
    else if(value>root.value) root.right = insertValue(root.right, value);
    return root;
}

export function buildBST(values){
    let root=null;
    for(const v of values) root = insertValue(root,v);
    return root;
}

export function inorderValues(node, out = []){
    if(node){
        inorderValues(node.left,out);
        out.push(node.value);
        inorderValues(node.right, out);
    }
    return out;
}
