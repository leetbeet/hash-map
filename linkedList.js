class Node {
  constructor() {
    this.value = null;
    this.nextNode = null;
  }
}

export class LinkedList {
  constructor() {
    this._head = null;
    this._tail = null;
    this._size = 0;
  }

  append(value) {
    const newNode = new Node();
    newNode.value = value;

    if (!this._head) {
      this._head = newNode;
      this._tail = newNode;
    } else {
      this._tail.nextNode = newNode;
      this._tail = newNode;
    }

    this._size++;
  }

  prepend(value) {
    const newNode = new Node();
    newNode.value = value;

    if (!this._head) {
      this._head = newNode;
      this._tail = newNode;
    } else {
      newNode.nextNode = this._head;
      this._head = newNode;
    }

    this._size++;
  }

  get size() {
    return this._size;
  }

  get head() {
    return this._head;
  }

  get tail() {
    return this._tail;
  }

  at(index) {
    if (index < 0 || index >= this._size)
      throw new Error("Index out of bounds");
    let currentNode = this._head;
    for (let i = 0; i < index; i++) {
      currentNode = currentNode.nextNode;
    }
    return currentNode;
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

  contains(value) {
    let currentNode = this._head;
    while (currentNode) {
      if (currentNode.value === value) return true;
      currentNode = currentNode.nextNode;
    }
    return false;
  }

  find(value) {
    let currentNode = this._head;
    for (let i = 0; i < this._size; i++) {
      if (currentNode.value === value) return i;
      currentNode = currentNode.nextNode;
    }
    return null;
  }

  toString() {
    let output = "";
    let currentNode = this._head;
    while (currentNode) {
      output += `( ${currentNode.value} ) -> `;
      currentNode = currentNode.nextNode;
    }
    output += "null";
    return output;
  }

  insertAt(value, index) {
    if (index < 0 || index > this._size) throw new Error("Index out of bounds");

    const newNode = new Node();
    newNode.value = value;

    if (index === 0) {
      newNode.nextNode = this._head;
      this._head = newNode;
      if (this._size === 0) this._tail = newNode;
    } else {
      let currentNode = this._head;
      for (let i = 0; i < index - 1; i++) {
        currentNode = currentNode.nextNode;
      }
      newNode.nextNode = currentNode.nextNode;
      currentNode.nextNode = newNode;
      if (index === this._size) this._tail = newNode;
    }

    this._size++;
  }

  removeAt(index) {
    if (index < 0 || index >= this._size)
      throw new Error("Index out of bounds");

    if (index === 0) {
      if (this._size === 1) {
        this._head = null;
        this._tail = null;
      } else {
        this._head = this._head.nextNode;
      }
    } else if (index === this._size - 1) {
      this.pop();
      return;
    } else {
      let currentNode = this._head;
      for (let i = 0; i < index - 1; i++) {
        currentNode = currentNode.nextNode;
      }
      currentNode.nextNode = currentNode.nextNode.nextNode;
    }

    this._size--;
  }
}
