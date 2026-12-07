import { products } from "./products.js";
// Hämta products från filen products.js. ./ betyder "i samma mapp".

import { renderProducts, updateCartCount, renderCart } from "./ui.js";
// Hämta tre funktioner från ui.js.

import { addToCart, removeFromCart, getCart, getCartCount, getCartTotal } from "./cart.js";
// Hämta fem funktioner från cart.js.

const searchInput = document.querySelector("#search");
// Hitta sökrutan i HTML och spara den i variabeln searchInput.

searchInput.addEventListener("input", function () {
  // addEventListener = "lyssna efter något".
  // "input" = händelsen "användaren skriver i rutan".
  // function () { ... } = koden som körs varje gång det händer.

  const searchText = searchInput.value.toLowerCase();
  // .value = texten som står i rutan just nu.
  // .toLowerCase() = gör om till små bokstäver, så "MUS" och "mus" blir lika.

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchText)
  );
  // .filter går igenom alla produkter och behåller bara de där testet blir true.
  // Testet: gör produktens namn till små bokstäver och kolla om det
  // innehåller det du skrev (.includes). Resultatet är en ny, kortare lista.

  renderProducts(filteredProducts);
  // Rita om sidan med den filtrerade listan.
});

renderProducts(products);
// Den här raden ligger utanför eventet och körs en gång när sidan laddas.
// Den visar alla produkter från början.

const productsContainer = document.querySelector("#products");
// Hitta rutan som innehåller alla produktkort.

productsContainer.addEventListener("click", function (event) {
  // Lyssna på klick i hela produktrutan (event delegation).

  if (!event.target.classList.contains("add-button")) {
    return;
  }
  // Om du inte klickade på en "Lägg i varukorg"-knapp, avsluta.

  const id = Number(event.target.dataset.id);
  // Läs data-id från knappen och gör om texten till ett tal.

  const product = products.find(p => p.id === id);
  // Hitta produkten med rätt id.

  addToCart(product);
  // Lägg produkten i korgen.

  updateCartCount(getCartCount());
  // Uppdatera siffran på varukorgsknappen.

  renderCart(getCart(), getCartTotal());
  // Rita om korgens innehåll och totalsumma.
});

const cartItemsContainer = document.querySelector("#cart-items");
// Hitta rutan där korgens rader ligger.

cartItemsContainer.addEventListener("click", function (event) {
  // Lyssna på klick i korgen.

  if (!event.target.classList.contains("remove-button")) {
    return;
  }
  // Om du inte klickade på en "Ta bort"-knapp, avsluta.

  const id = Number(event.target.dataset.id);
  // Läs vilken rad det gällde.

  removeFromCart(id);
  // Ta bort raden ur korgen.

  updateCartCount(getCartCount());
  renderCart(getCart(), getCartTotal());
  // Uppdatera knappen och korgen.
});

updateCartCount(getCartCount());
// NY RAD: körs en gång när sidan laddas. Visar rätt siffra på knappen efter F5.

renderCart(getCart(), getCartTotal());
// Körs en gång när sidan laddas. Ritar den sparade korgen.