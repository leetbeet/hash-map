class Node {
  constructor() {
    this.data = null;
    this.nextNode = null;
  }
}

export class LinkedList {
  constructor() {
    this._head = null;
    this._tail = null;
    this._size = 0;
  }

  append(data) {
    const newNode = new Node();
    newNode.data = data;

    if (!this._head) {
      this._head = newNode;
      this._tail = newNode;
    } else {
      this._tail.nextNode = newNode;
      this._tail = newNode;
    }

    this._size++;
  }

  get size() {
    return this._size;
  }

  pop() {
    if (!this._head) throw new Error("List is empty");

    if (this._size === 1) {
      this._head = null;
      this._tail = null;
    } else {
      let newTail = this._head;
      for (let i = 0; i < this._size - 2; i++) {
        newTail = newTail.nextNode;
      }
      newTail.nextNode = null;
      this._tail = newTail;
    }

    this._size--;
  }

  contains(key) {
    let currentNode = this._head;
    while (currentNode) {
      if (currentNode.data.key === key) return true;
      currentNode = currentNode.nextNode;
    }
    return false;
  }

  find(key) {
    let currentNode = this._head;
    for (let i = 0; i < this._size; i++) {
      if (currentNode.data.key === key) return currentNode.data.value;
      currentNode = currentNode.nextNode;
    }
    return null;
  }

  remove(key) {
    if (!this._head) return false;

    if (this._head.data.key === key) {
      if (this._head === this._tail) {
        this.pop();
        return true;
      }
      this._head = this._head.nextNode;
      this._size--;
      return true;
    }

    let currentNode = this._head;
    while (currentNode.nextNode) {
      if (currentNode.nextNode.data.key === key) {
        if (currentNode.nextNode === this._tail) this._tail = currentNode;
        currentNode.nextNode = currentNode.nextNode.nextNode;
        this._size--;
        return true;
      }
      currentNode = currentNode.nextNode;
    }

    return false;
  }

  list(arr, type) {
    let currentNode = this._head;
    while (currentNode) {
      if (type === "key") {
        arr.push(currentNode.data.key);
      } else if (type === "value") {
        arr.push(currentNode.data.value);
      } else if (type === "key-value") {
        arr.push([currentNode.data.key, currentNode.data.value]);
      }
      currentNode = currentNode.nextNode;
    }
  }
}
