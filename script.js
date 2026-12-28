console.log("Welcome to TTD CANTEEN!");
let explore_button = document.getElementById("explore-button");
explore_button.addEventListener("click",function(){
    alert("Welcome, Explore the Traditional Food Items!");
});

let count = 0;
let total = 0;
function addToCart(foodItemName, price, selectedQuantity) {
    count = count + selectedQuantity;
    total = total + price;
    document.getElementById("cart-items").innerHTML +=
        "<p>" + foodItemName + " x " + selectedQuantity +
        " - ₹" + price + "</p>";
    document.getElementById("cart-count").innerHTML =
        "No of Items in the Cart: " + count;
    document.getElementById("cart-total").innerHTML =
        "Total Price: ₹" + total;
}
function checkCart() {
    if (count == 0) {
        document.getElementById("cart-items").innerHTML =
            "Your cart is now Empty!";
    }
}


let quantity = 1;
let selectedPrice = 0;
let selectedFoodName = "";

// function showOptions(foodItemName, price) {
//     alert("Button clicked!");
//     document.getElementById("food-options").style.display = "block";

//     document.getElementById("food-name").innerHTML =
//         foodItemName;

//     selectedPrice = price;
//     quantity = 1;

//     document.getElementById("quantity-input").value = 1;

//     document.getElementById("updated-price").innerHTML =
//         "Total Price: ₹" + selectedPrice;
// }
function showOptions(foodItemName, price) {
    document.getElementById("food-options").style.display = "block";
    selectedFoodName = foodItemName;

    document.getElementById("food-name").innerHTML =foodItemName;
    selectedPrice = price;
    quantity = 1;
    document.getElementById("quantity-input").value = 1;
    document.getElementById("selected-quantity").innerHTML =
        "Selected Quantity: 1";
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
function confirmFood() {
    let answer = confirm("Do you want to add this item to your cart?");
    if (answer == true) {
        let finalPrice = selectedPrice * quantity;
        addToCart(selectedFoodName, finalPrice, quantity);
        document.getElementById("food-options").style.display = "none";
        alert("Food item added successfully!");
    }
}

function closeDialog(){
    document.getElementById("food-options").style.display="none";
}
function placeOrder() {
    if (count == 0) {
        alert("Your cart is empty! Please add food items.");
    }
    else {
        let answer = confirm("Do you want to place your order?");
        if (answer == true) {
            alert("Your order has been placed successfully!");
            count = 0;
            total = 0;
            document.getElementById("cart-items").innerHTML =
                "Your cart is now Empty!";

            document.getElementById("cart-count").innerHTML =
                "No of Items in the Cart: 0";

            document.getElementById("cart-total").innerHTML =
                "Total Price: ₹0";
        }
    }
}



var welcome = document.getElementById("welcome")
var typewriter= new Typewriter(welcome,{
    loop:false,
    delay:80,
    cursor:""
});
typewriter
.typeString("Welcome")
.pauseFor(1500)
.start();


tsParticles.load({
    id: "particles",
    options: {
        particles: {
            number: { value: 50 },
            move: { enable: true, speed: 2 },
            size: { value: 3 },
            color: { value: "#6b6a60" }
        }
    }
});