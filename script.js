function addToCart() {
    const card = event.target.closest(".card");
    const product = {
        name: card.querySelector("h3").innerText,
        price: card.querySelector(".price").innerText,
        image: card.querySelector("img").src
    };
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    document.getElementById("count").innerText = cart.length;
}
function openCart() {
    window.location.href = "cart.html";
}