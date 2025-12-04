// day1-mini.js

// Option A: add to Array.prototype
Array.prototype.myMap = function (callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++)
    if (i in this) result.push(callback.call(thisArg, this[i], i, this));
  return result;
};

Array.prototype.myFilter = function (callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++)
    for (i in this)
      if (callback.call(thisArg, this[i], i, this)) result.push(this[i]);
  return result;
};

Array.prototype.myReduce = function (callback, initialValue) {
  let i = 0;
  let accumulator;

  if (arguments.length > 1) {
    accumulator = initialValue;
  } else {
    while (i < this.length && !(i in this)) i++;
    if (i >= this.length) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    accumulator = this[i];
    i++;
  }

  for (; i < this.length; i++)
    if (i in this) accumulator = callback(accumulator, this[i], i, this);

  return accumulator;
};

// Tests
const arr = [1, 2, 3, 4];

const mapped = arr.myMap((x) => x * 2);
console.assert(
  JSON.stringify(mapped) === JSON.stringify([2, 4, 6, 8]),
  "myMap failed"
);

const filtered = arr.myFilter((x) => x % 2 === 0);
console.assert(
  JSON.stringify(filtered) === JSON.stringify([2, 4]),
  "myFilter failed"
);

const reduced = arr.myReduce((acc, x) => acc + x, 0);
console.assert(reduced === 10, "myReduce with initial value failed");

const reduced2 = arr.myReduce((acc, x) => acc + x);
console.assert(reduced2 === 10, "myReduce without initial value failed");

console.log("Mini-challenge tests passed (if no assertion failed).");
