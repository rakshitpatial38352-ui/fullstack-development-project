
const cartButtons = document.querySelectorAll(".buy-btn");

// Add click event to every button

cartButtons.forEach(function (button) {

    button.addEventListener(

        "click",

        function () {

            alert(
                "Product added to cart successfully!"
            );

        }

    );

});


const searchInput =
    document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener(

        "keyup",

        function () {

            const value =
                searchInput.value.toLowerCase();

            const cards =
                document.querySelectorAll(".card");

            cards.forEach(function (card) {

                const title =
                    card.querySelector("h2")
                        .textContent
                        .toLowerCase();

                if (title.includes(value)) {

                    card.style.display = "block";

                } else {

                    card.style.display = "none";

                }

            });

        }

    );

}



window.addEventListener(

    "load",

    function () {

        console.log(

            "Smart Product Catalog Loaded Successfully"

        );

    }

);
