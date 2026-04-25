"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class TreeNode {
    value;
    left = null;
    right = null;
    constructor(value) {
        this.value = value;
    }
}
class BinarySearchTree {
    compare;
    root = null;
    constructor(compare) {
        this.compare = compare;
    }
    insert(value) {
        const newNode = new TreeNode(value);
        if (!this.root) {
            this.root = newNode;
            return;
        }
        this._insertNode(this.root, newNode);
    }
    _insertNode(current, newNode) {
        const cmp = this.compare(newNode.value, current.value);
        if (cmp < 0) {
            if (!current.left)
                current.left = newNode;
            else
                this._insertNode(current.left, newNode);
        }
        else if (cmp > 0) {
            if (!current.right)
                current.right = newNode;
            else
                this._insertNode(current.right, newNode);
        }
    }
    search(value) {
        return this._searchNode(this.root, value);
    }
    _searchNode(node, value) {
        if (!node)
            return null;
        const cmp = this.compare(value, node.value);
        if (cmp === 0)
            return node;
        if (cmp < 0)
            return this._searchNode(node.left, value);
        return this._searchNode(node.right, value);
    }
    delete(value) {
        this.root = this._deleteNode(this.root, value);
    }
    _deleteNode(node, value) {
        if (!node)
            return null;
        const cmp = this.compare(value, node.value);
        if (cmp < 0) {
            node.left = this._deleteNode(node.left, value);
        }
        else if (cmp > 0) {
            node.right = this._deleteNode(node.right, value);
        }
        else {
            if (!node.left && !node.right)
                return null;
            if (!node.left)
                return node.right;
            if (!node.right)
                return node.left;
            const minRight = this._findMin(node.right);
            node.value = minRight.value;
            node.right = this._deleteNode(node.right, minRight.value);
        }
        return node;
    }
    _findMin(node) {
        while (node.left)
            node = node.left;
        return node;
    }
    update(oldValue, newValue) {
        if (this.search(oldValue)) {
            this.delete(oldValue);
            this.insert(newValue);
        }
    }
    height() {
        return this._height(this.root);
    }
    _height(node) {
        if (!node)
            return 0;
        return 1 + Math.max(this._height(node.left), this._height(node.right));
    }
}
//# sourceMappingURL=index.js.map