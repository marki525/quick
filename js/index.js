// ============================================================================
// 1. GROUP MEMBERS TEMPLATE ("Other" box on the home page)
//    Replace the placeholder names and roles below with your actual members!
// ============================================================================
const groupMembers = [
  { name: "Member 1 Cruz", role: "Leader / Developer" },
  { name: "Member 2 Goliman", role: "Assistant Developer" },
  { name: "Member 3 Amparado", role: "Research" },
  { name: "Member 4 Flores", role: "PPT Manager" },
  { name: "Member 5 Amida", role: "PPT" },
  {name: "Member 6 Laroya", role:"PPT"},
  {name: "Member 7 Eustaquio", role:"PPT"}
];

// ============================================================================
// 2. PRODUCT DATA WITH REAL SHOP PRODUCT PHOTOS
//    Each product uses a real product photo (image) and keeps a local fallback
//    file (fallback) inside the IMG/ folder in case you open it offline.
// ============================================================================
const shopProducts = {
  jollibee: [
    {
      name: "Chickenjoy",
      price: 98,
      image: "IMG/jollibee-chickenjoy.png",
      fallback: "chickenJoy.jpg"
    },
    {
      name: "Jolly Spaghetti",
      price: 72,
      image: "IMG/jollibee-jolly-spaghetti.png",
      fallback: "jollySpaghetti.jfif"
    },
    {
      name: "Burger Steak",
      price: 70,
      image: "IMG/jollibee-burger-steak.png",
      fallback: "Messenger_creation_0E92F497-328D-4D8B-8586-529C6F4DF676.jpeg"
    },
    {
      name: "Burger Steak with Rice",
      price: 90,
      image: "IMG/jollibee-burger-steak-with-rice.png",
      fallback: "Messenger_creation_10BA21C4-C9C4-4E36-8E93-8CAA0A2FE152.jpeg"
    },
    {
      name: "Chicken Nuggets",
      price: 106,
      image: "IMG/jollibee-chicken-nuggets.png",
      fallback: "Messenger_creation_153DE93A-09CA-4B07-8B2D-6A2E0DCF9F02.jpeg"
    },
    {
      name: "Yumburger",
      price: 51,
      image: "IMG/jollibee-yumburger.png",
      fallback: "Messenger_creation_45892409-AEEA-41EF-96ED-F6C9EB4DC007.jpeg"
    },
    {
      name: "Peach Mango Pie",
      price: 45,
      image: "IMG/jollibee-peach-mango-pie.png",
      fallback: "Messenger_creation_632458FB-7FB9-476D-8259-D8DC770E73DB.jpeg"
    },
    {
      name: "Coke Float",
      price: 80,
      image: "IMG/jollibee-coke-float.png",
      fallback: "Messenger_creation_851D4B2B-60B8-4530-A7B1-686F55E40931.jpeg"
    },
    {
      name: "Chocolate Sundae",
      price: 54,
      image: "IMG/jollibee-chocolate-sundae.png",
      fallback: "Messenger_creation_A7E905AC-C151-4CA5-A0AA-A9108CB4B7B0.jpeg"
    },
    {
      name: "Palabok Fiesta",
      price: 159,
      image: "IMG/jollibee-palabok-fiesta.png",
      fallback: "Messenger_creation_C843B5E8-51BF-4940-9056-D70C6EE5E543.jpeg"
    }
  ],
  macdo: [
    {
      name: "McChicken",
      price: 145,
      image: "IMG/macdo-mcchicken.png",
      fallback: "macdo-mcchicken.svg"
    },
    {
      name: "Big Mac",
      price: 189,
      image: "IMG/macdo-big-mac.png",
      fallback: "macdo-big-mac.svg"
    },
    {
      name: "Cheeseburger",
      price: 79,
      image: "IMG/macdo-cheeseburger.png",
      fallback: "macdo-cheeseburger.svg"
    },
    {
      name: "Chicken McDo with Rice",
      price: 99,
      image: "IMG/macdo-chicken-mcdo-with-rice.png",
      fallback: "macdo-chicken-mcdo-with-rice.svg"
    },
    {
      name: "McSpaghetti",
      price: 75,
      image: "IMG/macdo-mcspaghetti.png",
      fallback: "macdo-mcspaghetti.svg"
    },
    {
      name: "McCrispy Chicken Fillet",
      price: 99,
      image: "IMG/macdo-mccrispy-chicken-fillet.png",
      fallback: "macdo-mccrispy-chicken-fillet.svg"
    },
    {
      name: "French Fries",
      price: 65,
      image: "IMG/macdo-french-fries.png",
      fallback: "macdo-french-fries.svg"
    },
    {
      name: "Apple Pie",
      price: 45,
      image: "IMG/macdo-apple-pie.png",
      fallback: "macdo-apple-pie.svg"
    },
    {
      name: "McFlurry",
      price: 59,
      image: "IMG/macdo-mcflurry.png",
      fallback: "macdo-mcflurry.svg"
    },
    {
      name: "Iced Coffee",
      price: 69,
      image: "IMG/macdo-iced-coffee.png",
      fallback: "macdo-iced-coffee.svg"
    }
  ],
  manginasal: [
    {
      name: "Pecho Solo",
      price: 149,
      image: "IMG/manginasal-pecho-solo.png",
      fallback: "manginasal-pecho-solo.svg"
    },
    {
      name: "Paa Solo",
      price: 139,
      image: "IMG/manginasal-paa-solo.png",
      fallback: "manginasal-paa-solo.svg"
    },
    {
      name: "Pork BBQ",
      price: 99,
      image: "IMG/manginasal-pork-bbq.png",
      fallback: "manginasal-pork-bbq.svg"
    },
    {
      name: "Pork Sisig",
      price: 129,
      image: "IMG/manginasal-pork-sisig.png",
      fallback: "manginasal-pork-sisig.svg"
    },
    {
      name: "Grilled Liempo",
      price: 159,
      image: "IMG/manginasal-grilled-liempo.png",
      fallback: "manginasal-grilled-liempo.svg"
    },
    {
      name: "Chicken Inasal Family Size",
      price: 299,
      image: "IMG/manginasal-chicken-inasal-family-size.png",
      fallback: "manginasal-chicken-inasal-family-size.svg"
    },
    {
      name: "Palabok",
      price: 89,
      image: "IMG/manginasal-palabok.png",
      fallback: "manginasal-palabok.svg"
    },
    {
      name: "Pancit",
      price: 99,
      image: "IMG/manginasal-pancit.png",
      fallback: "manginasal-pancit.svg"
    },
    {
      name: "Halo-Halo",
      price: 79,
      image: "IMG/manginasal-halo-halo.png",
      fallback: "manginasal-halo-halo.svg"
    },
    {
      name: "Iced Tea",
      price: 39,
      image: "IMG/manginasal-iced-tea.png",
      fallback: "manginasal-iced-tea.svg"
    }
  ],
  kfc: [
    {
      name: "Original Recipe Chicken",
      price: 99,
      image: "IMG/kfc-original-recipe-chicken.png",
      fallback: "kfc-original-recipe-chicken.svg"
    },
    {
      name: "Hot & Crispy Chicken",
      price: 105,
      image: "IMG/kfc-hot-crispy-chicken.png",
      fallback: "kfc-hot-crispy-chicken.svg"
    },
    {
      name: "Zinger Burger",
      price: 149,
      image: "IMG/kfc-zinger-burger.png",
      fallback: "kfc-zinger-burger.svg"
    },
    {
      name: "Famous Bowl",
      price: 99,
      image: "IMG/kfc-famous-bowl.png",
      fallback: "kfc-famous-bowl.svg"
    },
    {
      name: "Chicken Sandwich",
      price: 129,
      image: "IMG/kfc-chicken-sandwich.png",
      fallback: "kfc-chicken-sandwich.svg"
    },
    {
      name: "Chicken Shots",
      price: 79,
      image: "IMG/kfc-chicken-shots.png",
      fallback: "kfc-chicken-shots.svg"
    },
    {
      name: "Fries",
      price: 59,
      image: "IMG/kfc-fries.png",
      fallback: "kfc-fries.svg"
    },
    {
      name: "Coleslaw",
      price: 49,
      image: "IMG/kfc-coleslaw.png",
      fallback: "kfc-coleslaw.svg"
    },
    {
      name: "Chocolate Sundae",
      price: 45,
      image: "IMG/kfc-chocolate-sundae.png",
      fallback: "kfc-chocolate-sundae.svg"
    },
    {
      name: "Iced Tea",
      price: 45,
      image: "IMG/kfc-iced-tea.png",
      fallback: "kfc-iced-tea.svg"
    }
  ],
  kuyaj: [
    {
      name: "Crispy Pata",
      price: 699,
      image: "IMG/kuyaj-crispy-pata.jpg",
      fallback: "kuyaj-crispy-pata.svg"
    },
    {
      name: "Kare-Kare",
      price: 299,
      image: "IMG/kuyaj-kare-kare.jpg",
      fallback: "kuyaj-kare-kare.svg"
    },
    {
      name: "Sinigang na Baboy",
      price: 249,
      image: "IMG/kuyaj-sinigang-na-baboy.jpg",
      fallback: "kuyaj-sinigang-na-baboy.svg"
    },
    {
      name: "Lechon Kawali",
      price: 259,
      image: "IMG/kuyaj-lechon-kawali.jpg",
      fallback: "kuyaj-lechon-kawali.svg"
    },
    {
      name: "Pancit Canton",
      price: 199,
      image: "IMG/kuyaj-pancit-canton.jpg",
      fallback: "kuyaj-pancit-canton.svg"
    },
    {
      name: "Garlic Rice",
      price: 55,
      image: "IMG/kuyaj-garlic-rice.jpg",
      fallback: "kuyaj-garlic-rice.svg"
    },
    {
      name: "Crispy Shrimp",
      price: 259,
      image: "IMG/kuyaj-crispy-shrimp.jpg",
      fallback: "kuyaj-crispy-shrimp.svg"
    },
    {
      name: "Halo-Halo",
      price: 99,
      image: "IMG/kuyaj-halo-halo.jpg",
      fallback: "kuyaj-halo-halo.svg"
    },
    {
      name: "Buko Pandan",
      price: 89,
      image: "IMG/kuyaj-buko-pandan.jpg",
      fallback: "kuyaj-buko-pandan.svg"
    },
    {
      name: "Calamansi Juice",
      price: 65,
      image: "IMG/kuyaj-calamansi-juice.jpg",
      fallback: "kuyaj-calamansi-juice.svg"
    }
  ],
  greenwich: [
    {
      name: "Overload Hawaiian Pizza",
      price: 199,
      image: "IMG/greenwich-overload-hawaiian-pizza.png",
      fallback: "greenwich-overload-hawaiian-pizza.svg"
    },
    {
      name: "All-In Overload Pizza",
      price: 219,
      image: "IMG/greenwich-all-in-overload-pizza.png",
      fallback: "greenwich-all-in-overload-pizza.svg"
    },
    {
      name: "Beef and Mushroom Pizza",
      price: 199,
      image: "IMG/greenwich-beef-and-mushroom-pizza.png",
      fallback: "greenwich-beef-and-mushroom-pizza.svg"
    },
    {
      name: "Lasagna Supreme",
      price: 119,
      image: "IMG/greenwich-lasagna-supreme.png",
      fallback: "greenwich-lasagna-supreme.svg"
    },
    {
      name: "Carbonara",
      price: 129,
      image: "IMG/greenwich-carbonara.png",
      fallback: "greenwich-carbonara.svg"
    },
    {
      name: "Creamy Spinach Pizza",
      price: 199,
      image: "IMG/greenwich-creamy-spinach-pizza.png",
      fallback: "greenwich-creamy-spinach-pizza.svg"
    },
    {
      name: "Garlic Bread",
      price: 59,
      image: "IMG/greenwich-garlic-bread.png",
      fallback: "greenwich-garlic-bread.svg"
    },
    {
      name: "Chicken Wings",
      price: 149,
      image: "IMG/greenwich-chicken-wings.png",
      fallback: "greenwich-chicken-wings.svg"
    },
    {
      name: "Potato Waves",
      price: 69,
      image: "IMG/greenwich-potato-waves.png",
      fallback: "greenwich-potato-waves.svg"
    },
    {
      name: "Iced Tea",
      price: 45,
      image: "IMG/greenwich-iced-tea.png",
      fallback: "greenwich-iced-tea.svg"
    }
  ],
  starbucks: [
    {
      name: "Caffè Latte",
      price: 170,
      image: "IMG/starbucks-caff-latte.jpg",
      fallback: "starbucks-caff-latte.svg"
    },
    {
      name: "Caramel Macchiato",
      price: 190,
      image: "IMG/starbucks-caramel-macchiato.jpg",
      fallback: "starbucks-caramel-macchiato.svg"
    },
    {
      name: "Java Chip Frappuccino",
      price: 200,
      image: "IMG/starbucks-java-chip-frappuccino.jpg",
      fallback: "starbucks-java-chip-frappuccino.svg"
    },
    {
      name: "Mocha Frappuccino",
      price: 195,
      image: "IMG/starbucks-mocha-frappuccino.jpg",
      fallback: "starbucks-mocha-frappuccino.svg"
    },
    {
      name: "Iced Americano",
      price: 150,
      image: "IMG/starbucks-iced-americano.jpg",
      fallback: "starbucks-iced-americano.svg"
    },
    {
      name: "Cold Brew",
      price: 175,
      image: "IMG/starbucks-cold-brew.jpg",
      fallback: "starbucks-cold-brew.svg"
    },
    {
      name: "Chocolate Cream Chip",
      price: 200,
      image: "IMG/starbucks-chocolate-cream-chip.jpg",
      fallback: "starbucks-chocolate-cream-chip.svg"
    },
    {
      name: "Blueberry Muffin",
      price: 105,
      image: "IMG/starbucks-blueberry-muffin.jpg",
      fallback: "starbucks-blueberry-muffin.svg"
    },
    {
      name: "Chocolate Chip Cookie",
      price: 95,
      image: "IMG/starbucks-chocolate-chip-cookie.jpg",
      fallback: "starbucks-chocolate-chip-cookie.svg"
    },
    {
      name: "Classic Tuna Sandwich",
      price: 165,
      image: "IMG/starbucks-classic-tuna-sandwich.jpg",
      fallback: "starbucks-classic-tuna-sandwich.svg"
    }
  ],
  other: []
};

// Save the shop names used in the shop list and page heading.
const shopNames = {
  jollibee: "Jollibee",
  macdo: "McDonald's",
  manginasal: "Mang Inasal",
  kfc: "KFC",
  kuyaj: "Kuya J Restaurant",
  greenwich: "Greenwich",
  starbucks: "Starbucks",
  other: "Other — Group Members"
};

// Get the main page elements once so the functions can reuse them.
const homePage = document.getElementById("menu1");
const shopPage = document.getElementById("shopPage");
const cartPage = document.getElementById("cart");
const headerTitle = document.getElementById("headerTitle");
const shopDescription = document.getElementById("shopDescription");
const productGrid = document.getElementById("productGrid");
const membersTemplateSection = document.getElementById("membersTemplateSection");
const emptyShopMessage = document.getElementById("emptyShopMessage");
const cartItems = document.getElementById("cartItems");
const totalAmount = document.getElementById("totalAmount");
const cartCount = document.getElementById("cartCount");

// This array stores every selected product from every shop.
let addedToCart = [];
let currentShop = "";
let previousPage = "home";

// Helper to resolve image path (supports both external URLs and local IMG/ filenames).
function resolveImagePath(imgValue) {
  if (!imgValue) return "IMG/product-placeholder.svg";
  if (imgValue.startsWith("http://") || imgValue.startsWith("https://") || imgValue.startsWith("IMG/")) {
    return imgValue;
  }
  return `IMG/${imgValue}`;
}

// Render the Group Members template when the "Other" box is clicked.
function renderMembersTemplate() {
  membersTemplateSection.innerHTML = "";

  const headerCard = document.createElement("div");
  headerCard.className = "membersHeaderCard";
  headerCard.innerHTML = `
    <h2>Group Members</h2>
   `;

  const grid = document.createElement("div");
  grid.className = "membersGrid";

  groupMembers.forEach((member, index) => {
    const card = document.createElement("article");
    card.className = "memberCard";

    const badge = document.createElement("span");
    badge.className = "memberBadge";
    badge.textContent = `Member ${index + 1}`;

    const nameEl = document.createElement("h3");
    nameEl.textContent = member.name;

    const roleEl = document.createElement("p");
    roleEl.textContent = member.role || "Member";

    card.append(badge, nameEl, roleEl);
    grid.appendChild(card);
  });

  membersTemplateSection.append(headerCard, grid);
}

// Display one shop's products by creating their product cards.
function openShopMenu(shopId) {
  currentShop = shopId;
  homePage.hidden = true;
  cartPage.hidden = true;
  shopPage.hidden = false;
  headerTitle.textContent = shopNames[shopId];
  productGrid.innerHTML = "";

  if (shopId === "other") {
    shopDescription.textContent = "Project team members.";
    productGrid.hidden = true;
    emptyShopMessage.hidden = true;
    membersTemplateSection.hidden = false;
    renderMembersTemplate();
    return;
  }

  shopDescription.textContent = "Choose a product and add it to your cart.";
  membersTemplateSection.hidden = true;

  const products = shopProducts[shopId] || [];
  emptyShopMessage.hidden = products.length !== 0;
  productGrid.hidden = products.length === 0;

  // Create a card and Add button for each product in this shop.
  products.forEach((product, index) => {
    const card = document.createElement("article");
    card.className = "box";

    const image = document.createElement("img");
    image.src = resolveImagePath(product.image);
    image.alt = product.name;
    image.loading = "lazy";
    image.onerror = function () {
      if (product.fallback && !this.dataset.triedFallback) {
        this.dataset.triedFallback = "true";
        this.src = resolveImagePath(product.fallback);
      } else {
        this.src = "IMG/product-placeholder.svg";
      }
    };

    const info = document.createElement("div");
    info.className = "info";
    const name = document.createElement("h3");
    name.textContent = product.name;

    const priceRow = document.createElement("div");
    priceRow.className = "priceBtn";
    const price = document.createElement("h6");
    price.textContent = `₱${product.price.toFixed(2)}`;

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.textContent = "Add";
    addButton.addEventListener("click", () => addProductToCart(shopId, index));

    priceRow.append(price, addButton);
    info.append(name, priceRow);
    card.append(image, info);
    productGrid.appendChild(card);
  });
}

// Return to the list of shops.
function showHomePage() {
  homePage.hidden = false;
  shopPage.hidden = true;
  cartPage.hidden = true;
  headerTitle.textContent = "Quick Bite Shop";
  currentShop = "";
}

// Add a product from any shop to the shared cart.
function addProductToCart(shopId, productIndex) {
  const product = shopProducts[shopId][productIndex];
  if (!product) return;

  // Include the shop ID so products with the same name stay separate.
  const productKey = `${shopId}-${product.name}`;
  const existingProduct = addedToCart.find(item => item.key === productKey);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    addedToCart.push({
      key: productKey,
      shop: shopNames[shopId],
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  updateCart();
}

// Rebuild the cart display and calculate the total from the cart array.
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  let count = 0;

  if (addedToCart.length === 0) {
    cartItems.innerHTML = '<p class="emptyCartMessage">Your cart is empty.</p>';
  }

  addedToCart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    count += item.quantity;

    const row = document.createElement("div");
    row.className = "item itemsInCart";

    const info = document.createElement("div");
    info.className = "itemInfo";
    const shop = document.createElement("small");
    shop.className = "cartShopName";
    shop.textContent = item.shop;
    const name = document.createElement("h3");
    name.textContent = item.name;
    const price = document.createElement("p");
    price.textContent = `₱${item.price.toFixed(2)} each`;
    const subtotalText = document.createElement("p");
    subtotalText.textContent = `Subtotal: ₱${subtotal.toFixed(2)}`;
    info.append(shop, name, price, subtotalText);

    const controls = document.createElement("div");
    controls.className = "cartQuantityControls";
    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", `Remove one ${item.name}`);
    minus.addEventListener("click", () => changeQuantity(index, -1));
    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;
    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", `Add one ${item.name}`);
    plus.addEventListener("click", () => changeQuantity(index, 1));
    controls.append(minus, quantity, plus);

    row.append(info, controls);
    cartItems.appendChild(row);
  });

  totalAmount.textContent = total.toFixed(2);
  cartCount.textContent = count;
}

// Increase or decrease one cart item's quantity. Remove it at zero.
function changeQuantity(index, amount) {
  const item = addedToCart[index];
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) addedToCart.splice(index, 1);
  updateCart();
}

// Open the cart and remember which page the Back button should return to.
function openCart() {
  previousPage = shopPage.hidden ? "home" : "shop";
  homePage.hidden = true;
  shopPage.hidden = true;
  cartPage.hidden = false;
  headerTitle.textContent = "Shopping Cart";
  hideCheckoutPopup();
}

// Return from the cart to the page the user was viewing.
function closeCart() {
  cartPage.hidden = true;
  if (previousPage === "shop" && currentShop) {
    shopPage.hidden = false;
    headerTitle.textContent = shopNames[currentShop];
  } else {
    homePage.hidden = false;
    headerTitle.textContent = "Quick Bite Shop";
  }
}

// Show the small checkout summary below the Checkout button.
function showCheckoutPopup() {
  if (addedToCart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  document.getElementById("checkoutTotal").textContent = totalAmount.textContent;
  document.getElementById("checkoutPopup").hidden = false;
}

// Hide the checkout summary without changing the cart.
function hideCheckoutPopup() {
  document.getElementById("checkoutPopup").hidden = true;
}

// Demo confirmation: clear the cart. This does not process real payments.
function confirmCheckout() {
  if (addedToCart.length === 0) return;
  alert("Order confirmed! Thank you for shopping.");
  addedToCart = [];
  updateCart();
  hideCheckoutPopup();
}

// Connect each shop card to its matching product menu.
document.querySelectorAll(".shopListing").forEach(card => {
  card.addEventListener("click", () => openShopMenu(card.dataset.shop));
});

// Connect page navigation, cart, and checkout buttons.
document.getElementById("homeLink").addEventListener("click", event => {
  event.preventDefault();
  showHomePage();
});
document.getElementById("shopsLink").addEventListener("click", event => {
  event.preventDefault();
  showHomePage();
  document.getElementById("shops").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("backToShops").addEventListener("click", showHomePage);
document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("backFromCart").addEventListener("click", closeCart);
document.getElementById("checkoutBtn").addEventListener("click", showCheckoutPopup);
document.getElementById("cancelOrder").addEventListener("click", hideCheckoutPopup);
document.getElementById("confirmOrder").addEventListener("click", confirmCheckout);

// Show or hide the shop search field.
document.getElementById("searchIcon").addEventListener("click", () => {
  const searchContainer = document.getElementById("searchBarContainer");
  searchContainer.classList.toggle("visible");
  if (searchContainer.classList.contains("visible")) {
    document.getElementById("searchBar").focus();
  }
});

// Filter shop cards by the text entered in the search field.
document.getElementById("searchBar").addEventListener("input", event => {
  const searchText = event.target.value.toLowerCase().trim();
  document.querySelectorAll(".shopListing").forEach(card => {
    card.hidden = !card.textContent.toLowerCase().includes(searchText);
  });
});

// Draw the initial empty cart and show zero items in the cart badge.
updateCart();
