
// =====================================
// 1. VEGETABLE PRODUCT DATA
// =====================================

const vegetables = [

    {
        name: "Tomato",
        price: 30,
        image: "images/Tomato.jpeg"
    },

    {
        name: "Potato",
        price: 25,
        image: "images/Potato.jpeg"
    },

    {
        name: "Onion",
        price: 40,
        image: "images/Onion.jpeg"
    },

    {
        name: "Carrot",
        price: 50,
        image: "images/Carrot.jpg"
    },

    {
        name: "Mushroom",
        price: 40,
        image: "images/Mushroom.jpg"
    },

    {
        name: "Cucumber",
        price: 60,
        image: "images/Cucumber.jpg"
    }

];


// =====================================
// 2. LOAD SAVED SHOPPING CART
// =====================================

function loadCart() {

    try {

        const savedCart = localStorage.getItem("cart");

        if (!savedCart) {
            return [];
        }

        const parsedCart = JSON.parse(savedCart);

        if (!Array.isArray(parsedCart)) {
            return [];
        }

        return parsedCart.filter(function(item) {

            return (
                typeof item.name === "string" &&
                Number.isFinite(item.price) &&
                Number.isFinite(item.quantity) &&
                item.price > 0 &&
                item.quantity > 0 &&
                Number.isInteger(item.quantity * 10)
            );

        });

    } catch (error) {

        console.error("Unable to load cart:", error);

        return [];

    }

}


let cart = loadCart();


// =====================================
// 3. GET HTML ELEMENTS
// =====================================

const productList =
    document.getElementById("productList");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartTotal =
    document.getElementById("cartTotal");

const checkoutForm =
    document.getElementById("checkoutForm");


// =====================================
// 4. SAVE CART IN LOCAL STORAGE
// =====================================

function saveCart() {

    try {

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

    } catch (error) {

        console.error("Unable to save cart:", error);

        alert("Unable to save cart in this browser.");

    }

}


// =====================================
// 5. GENERATE PRODUCT CARDS
// =====================================

vegetables.forEach(function(item) {

    const card = document.createElement("div");

    card.className = "product-card";


    // Product image
    const image = document.createElement("img");

    image.src = item.image;

    image.alt = item.name;

    image.loading = "lazy";


    // Product name
    const productName = document.createElement("h3");

    productName.textContent = item.name;


    // Product price
    const productPrice = document.createElement("p");

    productPrice.className = "product-price";

    productPrice.textContent =
        "₹" + item.price + "/kg";


    // Quantity input
    const quantityInput = document.createElement("input");

    quantityInput.type = "number";

    quantityInput.className = "quantity-input";

    quantityInput.min = "0.1";

    quantityInput.step = "0.1";

    quantityInput.value = "1";

    quantityInput.setAttribute("aria-label",
        "Quantity in kg for " + item.name);


    // Add to Cart button
    const button = document.createElement("button");

    button.textContent = "Add to Cart";

    button.className = "add-button";


    // Button click event
    button.addEventListener("click", function() {

        const quantity = Number(quantityInput.value);

        if (
            !Number.isFinite(quantity) ||
            quantity <= 0 ||
            Math.abs(quantity * 10 - Math.round(quantity * 10)) > 0.000001
        ) {

            alert("Please enter a valid quantity in kg (increments of 0.1).");

            quantityInput.focus();

            return;

        }

        addToCart(item, quantity);

        quantityInput.value = "1";

    });


    // Add elements to card
    card.appendChild(image);

    card.appendChild(productName);

    card.appendChild(productPrice);

    card.appendChild(quantityInput);

    card.appendChild(button);


    // Add card to product container
    productList.appendChild(card);

});


// =====================================
// 6. ADD PRODUCT TO CART
// =====================================

function addToCart(item, quantity) {

    const existingItem = cart.find(function(cartItem) {

        return cartItem.name === item.name;

    });


    if (existingItem) {

        existingItem.quantity += quantity;

    } else {

        cart.push({

            name: item.name,

            price: item.price,

            quantity: quantity

        });

    }

    updateCart();

}


// =====================================
// 7. UPDATE SHOPPING CART
// =====================================

function updateCart() {

    // Clear previous cart display
    cartItems.replaceChildren();


    let total = 0;

    let totalQuantity = 0;


    if (cart.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-cart";

        emptyMessage.textContent =
            "Your shopping cart is empty.";

        cartItems.appendChild(emptyMessage);

    }


    cart.forEach(function(item, index) {

        const subtotal =
            item.price * item.quantity;

        total += subtotal;

        totalQuantity += item.quantity;


        // Cart item container
        const product = document.createElement("div");

        product.className = "cart-item";


        // Product information
        const info = document.createElement("div");

        info.className = "cart-item-info";


        const name = document.createElement("strong");

        name.textContent = item.name;


        const details = document.createElement("p");

        details.textContent =
            "₹" + item.price + "/kg × " +
            item.quantity.toFixed(1) + " kg";


        const subtotalText = document.createElement("p");

        subtotalText.textContent =
            "Subtotal: ₹" + subtotal.toFixed(2);


        info.appendChild(name);

        info.appendChild(details);

        info.appendChild(subtotalText);


        // Cart controls
        const controls = document.createElement("div");

        controls.className = "cart-controls";


        // Decrease quantity button
        const minusButton = document.createElement("button");

        minusButton.textContent = "-";

        minusButton.setAttribute("aria-label",
            "Decrease " + item.name + " quantity");

        minusButton.addEventListener("click", function() {

            changeQuantity(index, -0.1);

        });


        // Increase quantity button
        const plusButton = document.createElement("button");

        plusButton.textContent = "+";

        plusButton.setAttribute("aria-label",
            "Increase " + item.name + " quantity");

        plusButton.addEventListener("click", function() {

            changeQuantity(index, 0.1);

        });


        // Remove button
        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.className = "remove-button";

        removeButton.addEventListener("click", function() {

            removeItem(index);

        });


        controls.appendChild(minusButton);

        controls.appendChild(plusButton);

        controls.appendChild(removeButton);


        product.appendChild(info);

        product.appendChild(controls);


        cartItems.appendChild(product);

    });


    // Update cart summary
    cartCount.textContent =
        totalQuantity.toFixed(1);

    cartTotal.textContent =
        total.toFixed(2);


    // Save changes
    saveCart();

}


// =====================================
// 8. CHANGE PRODUCT QUANTITY
// =====================================

function changeQuantity(index, change) {

    if (!cart[index]) {
        return;
    }

    const newQuantity =
        Math.round((cart[index].quantity + change) * 10) / 10;


    if (newQuantity <= 0) {

        removeItem(index);

        return;

    }


    cart[index].quantity = newQuantity;

    updateCart();

}


// =====================================
// 9. REMOVE PRODUCT FROM CART
// =====================================

function removeItem(index) {

    if (index < 0 || index >= cart.length) {
        return;
    }

    cart.splice(index, 1);

    updateCart();

}


// =====================================
// 10. WHATSAPP CHECKOUT
// =====================================

checkoutForm.addEventListener("submit", function(event) {

    // Prevent normal form submission
    event.preventDefault();


    // Get customer details
    const customerName =
        document.getElementById("customerName")
        .value.trim();


    const customerPhone =
        document.getElementById("customerPhone")
        .value.trim();


    const customerAddress =
        document.getElementById("customerAddress")
        .value.trim();


    // Validate customer details
    if (
        customerName === "" ||
        customerPhone === "" ||
        customerAddress === ""
    ) {

        alert("Please enter all customer details.");

        return;

    }


    // Check empty cart
    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

        return;

    }


    // Calculate total
    let total = 0;


    // Prepare WhatsApp message
    let message = "NEW VEGETABLE ORDER\n\n";


    message += "Customer: " + customerName + "\n";

    message += "Mobile: " + customerPhone + "\n";

    message += "Address: " + customerAddress + "\n\n";

    message += "ORDER DETAILS:\n";


    cart.forEach(function(item) {

        const subtotal =
            item.price * item.quantity;

        total += subtotal;


        message +=
            item.name + " - " +
            item.quantity.toFixed(1) + " kg × ₹" +
            item.price + " = ₹" +
            subtotal.toFixed(2) + "\n";

    });


    message += "\nTotal Amount: ₹" + total.toFixed(2);


    // Store business WhatsApp number
    const phoneNumber = "919890176877";


    // Encode message
    const whatsappURL =
        "https://wa.me/" +
        phoneNumber +
        "?text=" +
        encodeURIComponent(message);


    // Open WhatsApp
    window.open(whatsappURL, "_blank");

});


// =====================================
// 11. INITIALIZE WEBSITE
// =====================================

// Display previously saved cart
updateCart();
