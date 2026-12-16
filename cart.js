 
function getCart() {
    var cart = localStorage.getItem("floreCart");

    if (cart == null) {
        return [];
    }

    return JSON.parse(cart);
}

 
function saveCart(cart) {
    localStorage.setItem("floreCart", JSON.stringify(cart));
    updateBasket();
}

 
function addToCart(button, name, price, img, note) {
    var cart = getCart();
    var found = false;
    note = note || "";

    
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name == name && (cart[i].note || "") == note) {
            cart[i].qty++;
            found = true;
            break;
        }
    }

     
    if (!found) {
        cart.push({
            name: name,
            price: price,
            img: img,
            note: note,
            qty: 1
        });
    }

    saveCart(cart);

     
    var oldText = button.textContent;
    button.textContent = "Добавлено ✓";

    setTimeout(function () {
        button.textContent = oldText;
    }, 1000);
}

 
function goodsTotal() {
    var cart = getCart();
    var total = 0;

    for (var i = 0; i < cart.length; i++) {
        total += cart[i].price * cart[i].qty;
    }

    return total;
}

 
function money(number) {
    return number.toLocaleString("ru-RU") + " ₸";
}

 
function updateBasket() {
    var cart = getCart();
    var count = 0;

    for (var i = 0; i < cart.length; i++) {
        count += cart[i].qty;
    }

    var basket = document.getElementById("basket");

    if (basket) {
        basket.textContent = "Корзина (" + count + ")";
    }
}

 
updateBasket();