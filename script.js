const fetchBtn = document.querySelector("#fetchBtn");
const productContainer = document.querySelector("#productContainer");

fetchBtn.addEventListener("click", async () => {

  productContainer.innerHTML = "<h2>Loading products...</h2>";

  try {
    const response = await fetch("https://fakestoreapi.com/products");

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const products = await response.json();

    productContainer.innerHTML = "";

    products.forEach((product) => {

      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}">

        <span class="category">
          ${product.category}
        </span>

        <h3>${product.title}</h3>

        <p class="price">
          $${product.price}
        </p>

        <p class="rating">
          ⭐ ${product.rating.rate} (${product.rating.count})
        </p>
      `;

      productContainer.appendChild(card);
    });

  } catch (error) {
    productContainer.innerHTML = `
      <h2>Something went wrong.</h2>
      <p>${error.message}</p>
    `;
  }
});

