let cartCount = 0;

const buttons = document.querySelectorAll(".add-cart");

const cart = document.getElementById("cart-count");

/* ADD TO CART */

buttons.forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        cart.innerText = cartCount;

        alert("Product Added To Cart");

    });

});

/* SEARCH FILTER */

const search = document.querySelector(".search");

search.addEventListener("keyup", () => {

    let filter = search.value.toLowerCase();

    let cards = document.querySelectorAll(".product-card");

    cards.forEach(card => {

        let title =
        card.querySelector("h3").innerText.toLowerCase();

        if(title.includes(filter)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });

});