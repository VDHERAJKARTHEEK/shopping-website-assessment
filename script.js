function addToCart() {
    const name = document.getElementById("productName").innerText;
    const price = document.getElementById("productPrice").innerText;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name, price });

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
}

function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let list = document.getElementById("cartItems");

    if (!list) return;

    list.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item.name + " - " + item.price;
        list.appendChild(li);
    });
}

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let pin = document.getElementById("pin").value;

    if (name === "") {
        alert("Enter Name");
        return false;
    }

    if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)) {
        alert("Invalid Email");
        return false;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Invalid Phone");
        return false;
    }

    if (!/^[0-9]{6}$/.test(pin)) {
        alert("Invalid PIN");
        return false;
    }

    alert("Order Placed Successfully!");
    return true;
}

window.onload = function () {

    // Load product details
    const params = new URLSearchParams(window.location.search);

    if (document.getElementById("productName")) {
        document.getElementById("productName").innerText = params.get("name");
        document.getElementById("productPrice").innerText = "₹" + params.get("price");
        document.getElementById("productImg").src = params.get("img");
    }

    // Load cart
    loadCart();
};