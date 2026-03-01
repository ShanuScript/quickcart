let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to cart
function addToCart(name, price) {

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// Update cart counter
function updateCartCount() {
    let count = document.getElementById("cart-count");

    if (count) {
        let totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
        count.innerText = totalQty;
    }
}

// Display cart items
function displayCart() {

    let cartContainer = document.getElementById("cart-items");
    let total = 0;

    if (!cartContainer) return;

    cartContainer.innerHTML = "";
    

if (cart.length === 0) {
    cartContainer.innerHTML = `
        <div class="empty-cart">
            <h3>Your cart is empty</h3>
            <a href="shop.html" class="btn">Start Shopping</a>
        </div>
    `;
    document.getElementById("total-price").innerText = "";
    return;
}

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

       cartContainer.innerHTML += `
    <div class="cart-item">
        <div>
            <h4>${item.name}</h4>
            <p>$${item.price} × ${item.quantity}</p>
        </div>

        <div>
            <button onclick="increaseQty(${index})">+</button>
            <button onclick="decreaseQty(${index})">-</button>
            
        </div>
    </div>
`;
    });

    document.getElementById("total-price").innerText = "Total: $" + total;

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// Increase quantity
function increaseQty(index) {
    cart[index].quantity++;
    displayCart();
}

// Decrease quantity
function decreaseQty(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }
    displayCart();
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

updateCartCount();