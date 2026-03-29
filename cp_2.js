function fetchProductsThen() {
  fetch("https://www.course-api.com/javascript-store-products")
    .then(function(response) {
      return response.json();
    })
    .then(function(products) {
      products.forEach(function(product) {
        console.log(product.fields.name);
      });
    })
    .catch(function(error) {
      console.log("Fetch error:", error);
    });
}

async function fetchProductsAsync() {
  try {
    const response = await fetch("https://www.course-api.com/javascript-store-products");
    const products = await response.json();
    displayProducts(products);
  } catch (error) {
    handleError(error);
  }
}

function displayProducts(products) {
  const productContainer = document.getElementById("product-container");
  productContainer.innerHTML = "";

  for (let i = 0; i < 5; i++) {
    const product = products[i];

    const card = document.createElement("div");
    card.classList.add("product-card");

    const image = document.createElement("img");
    image.src = product.fields.image[0].url;
    image.alt = product.fields.name;

    const name = document.createElement("h2");
    name.textContent = product.fields.name;

    const price = document.createElement("p");
    price.textContent = "$" + (product.fields.price / 100).toFixed(2);

    card.appendChild(image);
    card.appendChild(name);
    card.appendChild(price);

    productContainer.appendChild(card);
  }
}

function handleError(error) {
  console.log("An error occurred:", error.message);
}

fetchProductsThen();
fetchProductsAsync();