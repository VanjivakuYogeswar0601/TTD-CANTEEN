console.log("Welcome to TTD CANTEEN!");
let explore_button = document.getElementById("explore-button");
explore_button.addEventListener("click",function(){
    alert("Welcome, Explore the Traditional Food Items!");
});

let count = 0;
let total = 0;
function addToCart() {
    alert("Dish is added to Cart!")
    count = count + 1;
    let price = 40;
    total = total + price;

    console.log("Current Count:", count);
    console.log("Current Total:", total);
    
    document.getElementById("cart-count").innerHTML =
        "Food Items selected " + count;
    document.getElementById("cart-total").innerHTML =
        "Total : "+total;
}
