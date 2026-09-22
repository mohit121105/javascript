const cart = [];

function addItem() {

    const name = document.getElementById("name").value;
    const price = Number(document.getElementById("price").value);
    const qty = Number(document.getElementById("qty").value);

    if (name === "" || price <= 0 || qty <= 0) {
        alert("Enter valid details");
        return;
    }

    cart.push({
        name: name,
        price: price,
        quantity: qty
    });

    displayCart();

    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("qty").value = "";
}

function displayCart() {

    const body = document.getElementById("cartBody");

    body.innerHTML = "";

    cart.forEach((item, index) => {

        body.innerHTML += `
        <tr>
            <td>${item.name}</td>
            <td>₹${item.price}</td>
            <td>${item.quantity}</td>
            <td>₹${item.price * item.quantity}</td>
            <td>
                <button onclick="removeItem(${index})">Remove</button>
            </td>
        </tr>
        `;
    });

}

function calculateCart() {

    const totals = cart.map(item => item.price * item.quantity);

    const subtotal = totals.reduce((sum, value) => sum + value, 0);

    let discount = 0;

    if (subtotal >= 5000)
        discount = subtotal * 0.20;

    else if (subtotal >= 3000)
        discount = subtotal * 0.10;

    const finalAmount = subtotal - discount;

    document.getElementById("subtotal").innerHTML = "₹" + subtotal.toFixed(2);
    document.getElementById("discount").innerHTML = "₹" + discount.toFixed(2);
    document.getElementById("final").innerHTML = "₹" + finalAmount.toFixed(2);

    if (cart.length > 0) {

        const prices = cart.map(item => item.price);

        const min = Math.min(...prices);
        const max = Math.max(...prices);

        const minItem = cart.find(item => item.price === min);
        const maxItem = cart.find(item => item.price === max);

        document.getElementById("minItem").innerHTML =
            minItem.name + " (₹" + minItem.price + ")";

        document.getElementById("maxItem").innerHTML =
            maxItem.name + " (₹" + maxItem.price + ")";
    }
}

function showExpensiveItems() {

    const items = cart.filter(item => item.price > 1000);

    if (items.length === 0) {
        alert("No items above ₹1000");
        return;
    }

    let text = "";

    items.forEach(item => {

        text += item.name + " - ₹" + item.price + "\n";

    });

    alert(text);
}

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();

    calculateCart();
}

function removeLastItem() {

    if (cart.length === 0) return;

    cart.pop();

    displayCart();

    calculateCart();
}

function removeFirstItem() {

    if (cart.length === 0) return;

    cart.shift();

    displayCart();

    calculateCart();
}

function addFirstItem() {

    cart.unshift({

        name: "Sample Item",

        price: 500,

        quantity: 1

    });

    displayCart();

    calculateCart();
}

function copyCart() {

    const copiedCart = cart.slice();

    alert("Copied Cart Size : " + copiedCart.length);

}

function clearCart() {

    cart.length = 0;

    displayCart();

    calculateCart();

    document.getElementById("minItem").innerHTML = "-";
    document.getElementById("maxItem").innerHTML = "-";
}