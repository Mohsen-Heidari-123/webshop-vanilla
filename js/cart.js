// Hämta sparad korg från webbläsaren
function loadCart() {
    const saved = localStorage.getItem("cart");
    // Hämtar texten som sparats under namnet "cart". Finns inget blir det null.

    return saved ? JSON.parse(saved) : [];
    // Finns det något: gör om texten till en array med JSON.parse.
    // Annars: börja med en tom array.
}

// Spara korgen i webbläsaren
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    // localStorage kan bara spara text, så JSON.stringify gör om arrayen till text.
}

// Korgen börjar med det som är sparat, eller en tom lista om inget finns.
// let = kan ändras senare (behövs i removeFromCart).
let cart = loadCart();

// Lägg till en produkt i korgen
export function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    // Finns produkten redan i korgen? .find ger produkten, eller undefined om den saknas.

    if (existing) {
        existing.quantity += 1;
        // Ja: öka antalet med 1.
    } else {
        cart.push({ ...product, quantity: 1 });
        // Nej: lägg till en kopia av produkten med quantity: 1.
        // ...product kopierar name, price, image, id.
    }

    saveCart();
    // Spara den nya korgen i webbläsaren.

    console.log(cart);
}

// Ta bort en produkt ur korgen
export function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    // .filter behåller alla rader utom den med id:t vi vill ta bort.

    saveCart();
    // Spara även när något tas bort.
}

// Hämta hela korgen
export function getCart() {
    return cart;
}

// Hur många saker ligger i korgen?
export function getCartCount() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
    // Räknar ihop alla antal, inte bara antal rader.
}

// Totalsumman
export function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    // Pris gånger antal för varje rad.
}