// 1. Data: an array of objects
const products = [
  { id: 1, name: "Notebook", price: 120, category: "Stationery" },
  { id: 2, name: "Backpack", price: 899, category: "Bags" },
  { id: 3, name: "Water Bottle", price: 350, category: "Home" },
  { id: 4, name: "Desk Lamp", price: 749, category: "Home" },
  { id: 5, name: "Headphones", price: 1499, category: "Electronics" },
  { id: 6, name: "Pen Set", price: 90, category: "Stationery" },
];

// 2. State: a value that changes while the app runs
let cartCount = 0;

// 3. Grab elements from the page
const grid = document.getElementById("product-grid");
const searchInput = document.getElementById("search");
const cartCountEl = document.getElementById("cart-count");
const noResults = document.getElementById("no-results");

// 4. Build one product card
function createCard(product) {
  const card = document.createElement("article");

  const title = document.createElement("h3");
  title.textContent = product.name;

  const price = document.createElement("p");
  price.textContent = `Price: ${product.price}`;

  const button = document.createElement("button");
  button.textContent = "Add to cart";
  button.addEventListener("click", () => addToCart(product));

  card.append(title, price, button);
  return card;
}

// 5. Draw a list of products on the page
function renderProducts(list) {
  grid.replaceChildren(...list.map(createCard));
  noResults.hidden = list.length > 0;
}

// 6. Cart behaviour
function addToCart(product) {
  cartCount += 1;
  cartCountEl.textContent = `Cart: ${cartCount}`;
  console.log("Added:", product.name);
}

// 7. Search behaviour
searchInput.addEventListener("input", () => {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(term)
  );
  renderProducts(filtered);
});

// 8. First draw when the page loads
renderProducts(products);