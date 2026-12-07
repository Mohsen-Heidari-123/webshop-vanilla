const productsContainer = document.querySelector("#products");
// document = hela sidan.
// querySelector("#products") = "hitta elementet med id products". # betyder id.
// Resultatet sparas i variabeln productsContainer, så vi kan ändra det.

export function renderProducts(list) {
// function = en bit kod med ett namn som du kan köra många gånger.
// (list) = funktionen tar emot en lista att jobba med.
// export = andra filer får använda funktionen.

  if (list.length === 0) {
  // om listan är tom...

    productsContainer.innerHTML = "<p>Inga produkter hittades.</p>";
    // innerHTML = det som ligger inuti elementet. Vi byter ut det mot ett meddelande.

    return;
    // Avsluta funktionen här. Koden nedanför körs inte.
  }

  // .map går igenom listan. För varje sak kallar vi den "product".
  // ${...} stoppar in ett värde. ${product.name} blir till exempel "Mus".
  // alt = text som visas om bilden inte laddas, och som skärmläsare läser upp.
  // data-id sparar produktens id på knappen, så vi vet vilken knapp som klickades.
  productsContainer.innerHTML = list
    .map(product => `
      <article class="card">
        <img src="${product.image}" alt="${product.name}">
        <h2>${product.name}</h2>
        <p class="price">${product.price} kr</p>
        <button class="add-button" data-id="${product.id}">Lägg i varukorg</button>
      </article>
    `)
    .join("");
  // map gav en lista med sex HTML-bitar. join("") klistrar ihop dem till en enda text.
}

export function renderCart(cartItems, total) {
  // Tar emot listan med produkter i korgen och totalsumman.
  const cartItemsContainer = document.querySelector("#cart-items");
  // Hitta rutan där raderna ska ligga.

  if (cartItems.length === 0) {
    // Om korgen är tom, visa ett meddelande.
    cartItemsContainer.innerHTML = "<p>Varukorgen är tom.</p>";
  } else {
    // Annars: gör om varje produkt till en rad och klistra ihop dem.
    cartItemsContainer.innerHTML = cartItems
     .map(item => `
  <div class="cart-item">
    <span>${item.name} x ${item.quantity}</span>
    <span>${item.price * item.quantity} kr</span>
    <button class="remove-button" data-id="${item.id}">Ta bort</button>
  </div>
`)
      .join("");
  }

  document.querySelector(".cart-total").textContent = `Totalt: ${total} kr`;
  // Byt hela texten i .cart-total mot "Totalt: ... kr".
}

export function updateCartCount(count) {
  // Byter texten på varukorgsknappen i headern.
  document.querySelector(".cart-button").textContent = `Varukorg (${count})`;
  // .cart-button med punkt hittar elementet med class="cart-button".
}