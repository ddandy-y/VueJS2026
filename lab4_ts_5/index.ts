class TreeNode<T> {
  value: T;
  left: TreeNode<T> | null = null;
  right: TreeNode<T> | null = null;

  constructor(value: T) {
    this.value = value;
  }
}

class BinarySearchTree<T> {
  private root: TreeNode<T> | null = null;

  constructor(private compare: (a: T, b: T) => number) {}

  insert(value: T): void {
    const newNode = new TreeNode(value);
    if (!this.root) {
      this.root = newNode;
      return;
    }
    this._insertNode(this.root, newNode);
  }

  private _insertNode(current: TreeNode<T>, newNode: TreeNode<T>): void {
    const cmp = this.compare(newNode.value, current.value);
    if (cmp < 0) {
      if (!current.left) current.left = newNode;
      else this._insertNode(current.left, newNode);
    } else if (cmp > 0) {
      if (!current.right) current.right = newNode;
      else this._insertNode(current.right, newNode);
    }
  }

  search(value: T): TreeNode<T> | null {
    return this._searchNode(this.root, value);
  }

  private _searchNode(node: TreeNode<T> | null, value: T): TreeNode<T> | null {
    if (!node) return null;
    const cmp = this.compare(value, node.value);
    if (cmp === 0) return node;
    if (cmp < 0) return this._searchNode(node.left, value);
    return this._searchNode(node.right, value);
  }

  delete(value: T): void {
    this.root = this._deleteNode(this.root, value);
  }

  private _deleteNode(node: TreeNode<T> | null, value: T): TreeNode<T> | null {
    if (!node) return null;
    const cmp = this.compare(value, node.value);
    if (cmp < 0) {
      node.left = this._deleteNode(node.left, value);
    } else if (cmp > 0) {
      node.right = this._deleteNode(node.right, value);
    } else {
      if (!node.left && !node.right) return null;
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      const minRight = this._findMin(node.right);
      node.value = minRight.value;
      node.right = this._deleteNode(node.right, minRight.value);
    }
    return node;
  }

  private _findMin(node: TreeNode<T>): TreeNode<T> {
    while (node.left) node = node.left;
    return node;
  }

  update(oldValue: T, newValue: T): void {
    if (this.search(oldValue)) {
      this.delete(oldValue);
      this.insert(newValue);
    }
  }


  height(): number {
    return this._height(this.root);
  }

  private _height(node: TreeNode<T> | null): number {
    if (!node) return 0;
    return 1 + Math.max(this._height(node.left), this._height(node.right));
  }
}