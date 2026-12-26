
// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart in localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}
// Update cart counter
function updateCartCount() {

    const cartCount = document.querySelectorAll(".cart-count");

    const totalItems = cart.reduce((sum, product) => {
        return sum + product.quantity;
    }, 0);

    cartCount.forEach(counter => {
        counter.textContent = totalItems;
    });
}
// Display cart products
function displayCart() {

    const cartItems = document.getElementById("cart-items");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p class='empty-cart'>Your cart is empty.</p>";
    }

    cart.forEach((product, index) => {

        cartItems.innerHTML += `
            <div class="cart-item">

                <img src="${product.image}" alt="${product.name}">

                <div class="cart-item-info">
                    <h3>${product.name}</h3>
                    <p>${product.price} DT</p>

                    <div class="quantity-controls">
                        <button onclick="changeQuantity(${index}, -1)">-</button>

                        <span>${product.quantity}</span>

                        <button onclick="changeQuantity(${index}, 1)">+</button>
                    </div>

                    <button class="remove-btn" onclick="removeProduct(${index})">
                        Remove
                    </button>
                </div>

            </div>
        `;
    });

    updateTotal();
}

// Change product quantity
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    displayCart();
}

// Remove product
function removeProduct(index) {

    cart.splice(index, 1);

    saveCart();
    displayCart();
}

// Calculate total
function updateTotal() {

    const subtotal = cart.reduce((sum, product) => {
        return sum + product.price * product.quantity;
    }, 0);

    const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 7;

    document.getElementById("cart-subtotal").textContent = subtotal + " DT";
    document.getElementById("cart-shipping").textContent = shipping + " DT";
    document.getElementById("cart-total").textContent = subtotal + shipping + " DT";
}
// Add products to cart
const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach(button => {

    button.addEventListener("click", function () {

        const id = this.dataset.id;
        const name = this.dataset.name;
        const price = Number(this.dataset.price);
        const image = this.dataset.image;

        const existingProduct = cart.find(product => product.id === id);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                id: id,
                name: name,
                price: price,
                image: image,
                quantity: 1
            });
        }

        saveCart();

        alert(name + " added to your cart!");

    });

});
// Display cart and counter when page loads
displayCart();
updateCartCount();
