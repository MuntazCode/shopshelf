// The shape every product must have
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  inStock: boolean;
}

// Product[] means "a list of products"
const products: Product[] = [
  { id: 1, name: "Wireless Mouse", price: 599, category: "Electronics", inStock: true},
  { id: 2, name: "Notebook", price: 120, category: "Stationery", inStock: true },
  { id: 3, name: "Water Bottle", price: 349, category: "Home", inStock: false },
];

// Finds an element by id, and complains clearly if it's missing
function getElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`No element with id="${id}" in index.html`);
  }
  return element as T;
}

const searchInput = getElement<HTMLInputElement>("search");
const cartLabel = getElement<HTMLSpanElement>("cart-count");
const productGrid = getElement<HTMLDivElement>("product-grid");
const noResults = getElement<HTMLParagraphElement>("no-results");

let cartCount: number = 0;

// void means "this function returns nothing"
function renderProducts(items: Product[]): void {
  productGrid.innerHTML = ""; // clear the old cards
  noResults.hidden = items.length > 0;

  if (items.length === 0) {
    productGrid.textContent = "No products found.";
    return;
  }

  for (const product of items) {
    const card = document.createElement("article");
    card.className = "product-card";

    const title = document.createElement("h2");
    title.textContent = product.name;

    const details = document.createElement("p");
    details.textContent = `₹${product.price} · ${product.category}`;

    const button = document.createElement("button");
    if (!product.inStock) {
      button.disabled = true;
      button.textContent = "Out of stock";
    }
    else
    {
    button.textContent = "Add to cart";
    button.addEventListener("click", () => {
      cartCount++;
      cartLabel.textContent = String(cartCount);
    });
  }
    card.append(title, details, button);
    productGrid.append(card);
  
  }
}

// Runs every time you type in the search box
searchInput.addEventListener("input", () => {
  const term = searchInput.value.trim().toLowerCase();
  const matches = products.filter((p) => p.name.toLowerCase().includes(term));
  renderProducts(matches);
});

renderProducts(products); // show everything at the start