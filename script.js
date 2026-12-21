console.log("Welcome to TTD CANTEEN!");
let explore_button = document.getElementById("explore-button");
explore_button.addEventListener("click",function(){
    alert("Welcome, Explore the Traditional Food Items!");
});

let count = 0;
let total = 0;
function addToCart(foodItemName, price) {
    
    count = count + 1;
    total = total + price;
    document.getElementById("cart-items").innerHTML +=
        "<p>" + foodItemName + " - ₹" + price + "</p>";
    document.getElementById("cart-count").innerHTML =
        "No of Items in the Cart: " + count;
    document.getElementById("cart-total").innerHTML =
        "Total price: ₹" + total;
        checkCart();
}

function checkCart() {
    if (count == 0) {
        document.getElementById("cart-items").innerHTML =
            "Your cart is now Empty!";
    }
}