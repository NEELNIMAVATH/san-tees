// -----------------------------
// SCRIPT.JS - San Tees
// -----------------------------

// Update header with logged-in user
function updateHeaderUser() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const userLink = document.getElementById('user-link');
    if(!userLink) return;

    if(currentUser){
        userLink.innerHTML = `<i class="fas fa-user"></i> ${currentUser.username} <i class="fas fa-caret-down"></i>`;
        userLink.href = "profile.html";

        if(!document.getElementById('logout-btn-header')) {
            const logoutBtn = document.createElement('button');
            logoutBtn.innerText = "Logout";
            logoutBtn.id = 'logout-btn-header';
            logoutBtn.style.marginLeft = "10px";
            logoutBtn.onclick = () => {
                localStorage.removeItem('currentUser');
                window.location.href = "index.html";
            };
            userLink.parentNode.appendChild(logoutBtn);
        }
    } else {
        userLink.innerHTML = `<i class="fas fa-user"></i> Login`;
        userLink.href = "login.html";

        const oldLogout = document.getElementById('logout-btn-header');
        if(oldLogout) oldLogout.remove();
    }
}

// Update cart count dynamically
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let count = cart.reduce((acc, item) => acc + item.quantity, 0);
    const cartCountEl = document.getElementById('cart-count');
    if(cartCountEl) cartCountEl.innerText = count;
}

// Add product to cart
function addToCart(name, price, size = "M") {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.name === name && item.size === size);
    if(existing){
        existing.quantity += 1;
    } else {
        cart.push({name, price, size, quantity: 1});
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(name + " added to cart!");
}

// Signup new user
function signupUser(username, email, password) {
    let users = JSON.parse(localStorage.getItem('users')) || [];
    if(users.find(u => u.email === email)){
        alert("Email already registered!");
        return false;
    }
    users.push({username, email, password});
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify({username, email}));
    window.location.href = "index.html";
}

// Login existing user
function loginUser(email, password) {
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    if(user){
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = "index.html";
    } else {
        alert("Invalid email or password!");
    }
}

// Run on page load
window.addEventListener('load', () => {
    updateHeaderUser();
    updateCartCount();
    // Sample orders for testing
if(!localStorage.getItem('orders')){
    localStorage.setItem('orders', JSON.stringify([
        {id: 1, item: "Blue T-Shirt", status:"Delivered", price:499},
        {id: 2, item: "Red T-Shirt", status:"Shipped", price:599}
    ]));
}

// Show orders when clicking "My Orders"
window.addEventListener('load', () => {
    const ordersCard = document.querySelector('.account-sections .card:nth-child(1)');
    ordersCard.addEventListener('click', () => {
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        let html = "<h2>My Orders</h2><ul>";
        orders.forEach(o => {
            html += `<li>${o.item} - ${o.status} - ₹${o.price}</li>`;
        });
        html += "</ul>";
        document.querySelector('main').innerHTML = html;
    });
});
// Update navbar link based on login status
function updateHeaderUser() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const userLink = document.getElementById('user-link');
    if (currentUser) {
        userLink.innerHTML = `<a href="account.html"><i class="fas fa-user"></i> Account</a>`;
    } else {
        userLink.innerHTML = `<a href="login.html"><i class="fas fa-user"></i> Login</a>`;
    }
}

// Call on every page load
window.addEventListener('load', () => {
    updateHeaderUser();
});



});
