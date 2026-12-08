const shelves = [
  {
    id: "household",
    label: "Home care",
    glyph: "⌂",
    items: ["Dishwashing liquid", "Detergent powder", "Detergent bar", "Floor cleaner", "Toilet cleaner", "Garbage bags", "Scrubbers", "Tissues", "Aluminium foil", "Cling film"]
  },
  {
    id: "personal",
    label: "Personal care",
    glyph: "✳",
    items: ["Bathing soap", "Shampoo", "Conditioner", "Toothpaste", "Toothbrush", "Handwash", "Face wash", "Hair oil", "Sanitary pads", "Toilet paper"]
  },
  {
    id: "baking",
    label: "Baking",
    glyph: "✣",
    items: ["Baking powder", "Baking soda", "Yeast", "Vanilla essence", "Cocoa powder", "Chocolate chips", "Custard powder", "Cake premix"]
  },
  {
    id: "dry-fruits",
    label: "Dry fruits & nuts",
    glyph: "◉",
    items: ["Almonds", "Cashews", "Raisins", "Walnuts", "Pistachios", "Dates", "Figs", "Peanuts", "Pumpkin seeds"]
  },
  {
    id: "sauces",
    label: "Sauces & spreads",
    glyph: "❋",
    items: ["Tomato ketchup", "Mayonnaise", "Green chutney", "Pickles", "Mustard sauce", "Chilli sauce", "Pasta sauce", "Peanut butter"]
  },
  {
    id: "breakfast",
    label: "Bread & breakfast",
    glyph: "◌",
    items: ["Bread", "Toast", "Honey", "Chocolate spread"]
  }
];

const products = shelves.flatMap((shelf) =>
  shelf.items.map((name) => ({ name, category: shelf.id, label: shelf.label, glyph: shelf.glyph }))
);
const grid = document.querySelector("#product-grid");
const search = document.querySelector("#product-search");
const resultNote = document.querySelector("#results-note");
const emptyState = document.querySelector("#empty-state");
const categoryButtons = [...document.querySelectorAll(".category-chip")];
let activeCategory = "all";

function renderProducts() {
  const query = search.value.trim().toLocaleLowerCase();
  const visible = products.filter((product) => {
    const categoryMatches = activeCategory === "all" || product.category === activeCategory;
    return categoryMatches && product.name.toLocaleLowerCase().includes(query);
  });

  grid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-card-top">
        <span class="product-glyph" aria-hidden="true">${product.glyph}</span>
        <span class="product-category">${product.label}</span>
      </div>
      <h3>${product.name}</h3>
      <p class="product-shelf">Available to browse in-store</p>
    </article>
  `).join("");
  resultNote.textContent = query || activeCategory !== "all"
    ? `${visible.length} ${visible.length === 1 ? "item" : "items"} shown`
    : `${products.length} everyday essentials across ${shelves.length} shelves`;
  emptyState.hidden = visible.length > 0;
  grid.hidden = visible.length === 0;
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    categoryButtons.forEach((chip) => {
      const active = chip === button;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    renderProducts();
  });
});

search.addEventListener("input", renderProducts);
document.querySelector(".reset-search").addEventListener("click", () => {
  search.value = "";
  activeCategory = "all";
  categoryButtons.forEach((chip) => {
    const active = chip.dataset.category === "all";
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
  renderProducts();
  search.focus();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
  if (event.key === "Escape" && document.activeElement === search) {
    search.value = "";
    renderProducts();
    search.blur();
  }
});

renderProducts();
