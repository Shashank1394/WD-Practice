// day1-mini.js

// Option A: add to Array.prototype
Array.prototype.myMap = function (callback /*, thisArg */) {
  // implement
};

Array.prototype.myFilter = function (callback /*, thisArg */) {
  // implement
};

Array.prototype.myReduce = function (callback /*, initialValue */) {
  // implement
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
