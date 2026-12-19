/* ============================================================
   1. EDIT THIS PART: your business details and products
   ============================================================ */

const CONFIG = {
  brandName: "Zabeth's Scents",
  // Your friend's WhatsApp number: country code + number, digits only.
  // Namibia example: "264811234567" (no +, no spaces, no leading 0).
  whatsappNumber: "264813461784",
  currency: "N$",
};

// category must be one of: "him", "her", "unisex", "mists"
// image: path to a photo in an images/ folder, e.g. "images/oud-vanilla.jpg".
// Leave it as "" to show a bottle placeholder until you have the photo.
// The products below are SAMPLES. Replace them with the real range.
const PRODUCTS = [
  {
    id: "oud-vanilla",
    name: "Oud Vanilla",
    category: "unisex",
    notes: ["Oud", "Vanilla", "Amber"],
    image: "",
    sizes: [
      { label: "50ml", price: 280 },
      { label: "100ml", price: 450 },
    ],
  },
  {
    id: "cedar-noir",
    name: "Cedar Noir",
    category: "him",
    notes: ["Cedar", "Black pepper", "Leather"],
    image: "",
    sizes: [
      { label: "50ml", price: 300 },
      { label: "100ml", price: 480 },
    ],
  },
  {
    id: "sea-salt-citrus",
    name: "Sea Salt & Citrus",
    category: "him",
    notes: ["Bergamot", "Sea salt", "Driftwood"],
    image: "",
    sizes: [
      { label: "50ml", price: 270 },
      { label: "100ml", price: 430 },
    ],
  },
  {
    id: "rose-musk",
    name: "Rose Musk",
    category: "her",
    notes: ["Rose", "White musk", "Peony"],
    image: "",
    sizes: [
      { label: "50ml", price: 260 },
      { label: "100ml", price: 420 },
    ],
  },
  {
    id: "jasmine-velvet",
    name: "Jasmine Velvet",
    category: "her",
    notes: ["Jasmine", "Plum", "Sandalwood"],
    image: "",
    sizes: [
      { label: "50ml", price: 290 },
      { label: "100ml", price: 460 },
    ],
  },
  {
    id: "vanilla-cloud-mist",
    name: "Vanilla Cloud Body Mist",
    category: "mists",
    notes: ["Vanilla", "Coconut", "Soft musk"],
    image: "",
    sizes: [{ label: "250ml", price: 120 }],
  },
  {
    id: "amber-body-oil",
    name: "Amber Body Oil",
    category: "mists",
    notes: ["Amber", "Sandalwood", "Warm spice"],
    image: "",
    sizes: [{ label: "30ml", price: 90 }],
  },
];

/* ============================================================
   2. SHOP CODE: you do not need to change anything below
   ============================================================ */

const CATEGORY_LABELS = {
  him: "For Him",
  her: "For Her",
  unisex: "Unisex",
  mists: "Body Mists & Oils",
};

const BOTTLE_SVG =
  '<svg viewBox="0 0 64 96" fill="none" stroke="currentColor" stroke-width="2.5" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<rect x="26" y="4" width="12" height="10" rx="2"/>' +
  '<rect x="22" y="14" width="20" height="8" rx="1"/>' +
  '<path d="M16 34a8 8 0 0 1 8-8h16a8 8 0 0 1 8 8v46a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8z"/>' +
  '<path d="M24 44h16M24 52h10"/></svg>';

const grid = document.getElementById("grid");
const countEl = document.getElementById("result-count");
const filterButtons = document.querySelectorAll(".filter");

const whatsappDigits = CONFIG.whatsappNumber.replace(/\D/g, "");

if (!whatsappDigits) {
  console.warn("Set CONFIG.whatsappNumber in script.js so orders reach your WhatsApp.");
}

function formatPrice(amount) {
  return CONFIG.currency + amount.toLocaleString("en-ZA").replace(/\u00a0/g, " ");
}

function buildWhatsAppLink(product, size) {
  const message =
    "Hi! I'd like to order the " + size.label + " " + product.name +
    " (" + formatPrice(size.price) + ").";
  return "https://wa.me/" + whatsappDigits + "?text=" + encodeURIComponent(message);
}

function makeMedia(product) {
  const media = document.createElement("div");
  media.className = "card-media";

  function showPlaceholder() {
    media.innerHTML = BOTTLE_SVG;
  }

  if (product.image) {
    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name + " perfume bottle";
    img.loading = "lazy";
    img.addEventListener("error", function () {
      media.textContent = "";
      showPlaceholder();
    });
    media.appendChild(img);
  } else {
    showPlaceholder();
  }
  return media;
}

function makeCard(product) {
  const card = document.createElement("article");
  card.className = "card";
  card.appendChild(makeMedia(product));

  const body = document.createElement("div");
  body.className = "card-body";

  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = CATEGORY_LABELS[product.category] || "";

  const title = document.createElement("h3");
  title.textContent = product.name;

  const notes = document.createElement("p");
  notes.className = "notes";
  notes.textContent = product.notes.join(" · ");

  const price = document.createElement("p");
  price.className = "price";

  const order = document.createElement("a");
  order.className = "btn btn-wa";
  order.target = "_blank";
  order.rel = "noopener";
  order.textContent = "Order on WhatsApp";

  let selected = product.sizes[0];

  function update() {
    price.textContent = formatPrice(selected.price);
    order.href = buildWhatsAppLink(product, selected);
    order.setAttribute(
      "aria-label",
      "Order " + selected.label + " " + product.name + " on WhatsApp"
    );
  }

  body.appendChild(tag);
  body.appendChild(title);
  body.appendChild(notes);

  const sizeRow = document.createElement("div");
  sizeRow.className = "size-row";

  if (product.sizes.length > 1) {
    const selectId = "size-" + product.id;
    const label = document.createElement("label");
    label.htmlFor = selectId;
    label.textContent = "Size";

    const select = document.createElement("select");
    select.id = selectId;
    product.sizes.forEach(function (size, index) {
      const option = document.createElement("option");
      option.value = String(index);
      option.textContent = size.label;
      select.appendChild(option);
    });
    select.addEventListener("change", function () {
      selected = product.sizes[Number(select.value)];
      update();
    });

    sizeRow.appendChild(label);
    sizeRow.appendChild(select);
  } else {
    const only = document.createElement("span");
    only.className = "size-label";
    only.textContent = "Size: " + selected.label;
    sizeRow.appendChild(only);
  }

  body.appendChild(sizeRow);
  body.appendChild(price);
  body.appendChild(order);
  card.appendChild(body);

  update();
  return card;
}

function render(category) {
  const list =
    category === "all"
      ? PRODUCTS
      : PRODUCTS.filter(function (p) { return p.category === category; });

  grid.textContent = "";
  list.forEach(function (product) {
    grid.appendChild(makeCard(product));
  });

  countEl.textContent = list.length === 1 ? "1 product" : list.length + " products";
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b === button));
    });
    render(button.dataset.filter);
  });
});

/* Brand name and footer WhatsApp link */
document.title = CONFIG.brandName + " | Perfumes";
document.getElementById("brand-name").textContent = CONFIG.brandName;
document.getElementById("footer-brand").textContent = CONFIG.brandName;

const footerWa = document.getElementById("footer-wa");
footerWa.href = "https://wa.me/" + whatsappDigits;
footerWa.textContent = whatsappDigits ? "WhatsApp +" + whatsappDigits : "WhatsApp";

render("all");
