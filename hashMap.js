import { LinkedList } from "./linkedList.js";

class HashMap {
  constructor() {
    this._capacity = 16;
    this._loadFactor = 0.75;
    this._buckets = new Array(16).fill(null).map(() => new LinkedList());
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
    }

    return hashCode % this._capacity;
  }

  set(key, value) {
    const index = this.hash(key);
    this._buckets[index].remove(key);
    this._buckets[index].append({ key, value });

    if (this.length() > this._capacity * this._loadFactor) {
      const currentEntries = this.entries();
      this._capacity *= 2;
      this.clear();
      for (const data of currentEntries) {
        this.set(data[0], data[1]);
      }
    }
  }

  get(key) {
    const index = this.hash(key);
    return this._buckets[index].find(key);
  }

  has(key) {
    const index = this.hash(key);
    return this._buckets[index].contains(key);
  }

  remove(key) {
    const index = this.hash(key);
    return this._buckets[index].remove(key);
  }

  length() {
    let size = 0;
    for (const bucket of this._buckets) {
      size += bucket.size;
    }
    return size;
  }

  clear() {
    this._buckets = new Array(this._capacity)
      .fill(null)
      .map(() => new LinkedList());
  }

  keys() {
    const arrKeys = [];
    for (const bucket of this._buckets) {
      bucket.list(arrKeys, "key");
    }
    return arrKeys;
  }

  values() {
    const arrValues = [];
    for (const bucket of this._buckets) {
      bucket.list(arrValues, "value");
    }
    return arrValues;
  }

  entries() {
    const arrEntries = [];
    for (const bucket of this._buckets) {
      bucket.list(arrEntries, "key-value");
    }
    return arrEntries;
  }
}

const test = new HashMap();
test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

test.set("apple", "green");
test.set("dog", "white");
test.set("kite", "blue");
console.log(test.length());
console.log(test.entries());
console.log(test._capacity);

test.set("moon", "silver");

console.log(test.length());
console.log(test.entries());
console.log(test._capacity);
