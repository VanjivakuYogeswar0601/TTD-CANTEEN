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


let quantity = 1;
let selectedPrice = 0;

function showOptions(foodItemName, price) {
    alert("Button clicked!");
    document.getElementById("food-options").style.display = "block";

    document.getElementById("food-name").innerHTML =
        foodItemName;

    selectedPrice = price;
    quantity = 1;

    document.getElementById("quantity-input").value = 1;

    document.getElementById("updated-price").innerHTML =
        "Total Price: ₹" + selectedPrice;
}

function selectQuantity() {
    quantity = Number(document.getElementById("quantity-input").value);

    document.getElementById("selected-quantity").innerHTML =
        "Selected Quantity: " + quantity;

    document.getElementById("updated-price").innerHTML =
        "Total Price: ₹" + (selectedPrice * quantity);
}

function closeDialog(){
    document.getElementById("food-options").style.display="none";
}