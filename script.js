// PROFILE CLICK
document.getElementById("profile").addEventListener("click", function () {
    alert("Profile feature coming soon!");
});

// WISHLIST CLICK
document.getElementById("wishlist").addEventListener("click", function () {
    alert("Wishlist feature coming soon!");
});

// BAG CLICK
document.getElementById("bag").addEventListener("click", function () {
    alert("Bag feature coming soon!");
});

// SEARCH INPUT
document.getElementById("searchInput").addEventListener("keyup", function () {
    console.log("Searching for:", this.value);
});

// PRODUCT CARD CLICK
let cards = document.querySelectorAll(".product-card");

cards.forEach(function (card) {
    card.addEventListener("click", function () {
        alert("Product details page coming soon!");
    });
});

document.querySelectorAll(".wishlist").forEach(function (icon) {
    icon.addEventListener("click", function (e) {
        e.stopPropagation();
        alert("Added to Wishlist!");
    });
});
