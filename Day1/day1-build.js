// day1-build.js

function sortByPrice(products, order = "asc") {
  const result = products;

  if (order === "asc") {
    result.sort((a, b) => a.price - b.price);
    return result;
  } else {
    result.sort((a, b) => b.price - a.price);
    return result;
  }
}

function filterByCategory(products, category) {
  let result = products;
  result = result.filter((result) => result.category === category);
  return result;
}

function findCheapestProduct(products) {
  let result = products[0];
  products.forEach((product) => {
    product.price < result.price ? (result = product) : result;
  });
  return result;
}

// Tests
const products = [
  { id: 1, name: "T-shirt", category: "clothing", price: 299 },
  { id: 2, name: "Sneakers", category: "footwear", price: 2499 },
  { id: 3, name: "Jeans", category: "clothing", price: 999 },
  { id: 4, name: "Cap", category: "accessories", price: 199 },
];

const asc = sortByPrice(products, "asc");
console.assert(
  asc[0].id === 4 && asc[asc.length - 1].id === 2,
  "sortByPrice asc failed"
);

const desc = sortByPrice(products, "desc");
console.assert(
  desc[0].id === 2 && desc[desc.length - 1].id === 4,
  "sortByPrice desc failed"
);

const clothing = filterByCategory(products, "clothing");
console.assert(
  clothing.length === 2 && clothing[0].category === "clothing",
  "filterByCategory failed"
);

const cheapest = findCheapestProduct(products);
console.assert(cheapest.id === 4, "findCheapestProduct failed");

console.log("Build-challenge tests passed (if no assertion failed).");
