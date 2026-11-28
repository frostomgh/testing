let button = document.querySelector("#fetchBtn");

let container = document.querySelector("#productContainer");

button.addEventListener("click", function () {

    fetch("https://fakestoreapi.com/products")

        .then(function (response) {
            return response.json();
        })

        .then(function (data) {

            data.forEach(function (product) {

                let card = `
                    <div class="card">
                        <img src="${product.image}">                 
                        <h1 class="productname">${product.title} </h1>
                        <p class="category">${product.category}</p>               
                        <p class="price">$${product.price}</p>
                        <p class="rating">⭐ ${product.rating.rate}</p>
                    </div>
                `;

                container.innerHTML += card;

            });

        });

});