document.addEventListener("DOMContentLoaded", function () {
  const productsContainer = document.getElementById("products-list");
  const categoryButtons = document.querySelectorAll(".product-categories");
  const criteriaButtons = document.querySelectorAll(".product-criteria");
  const priceLowToHighBtn = document.getElementById("prix-bas-haut");
  const priceHighToLowBtn = document.getElementById("prix-haut-bas");
  const nameAToZBtn = document.getElementById("nom-a-z");
  const nameZToABtn = document.getElementById("nom-z-a");
  const productsNumber = document.getElementById("products-count");

  let currentCategory = "all"; // catégorie par défaut
  let currentCriteria = "prix-bas-haut"; // critère par défaut
  let displayedProducts;
  let allProducts;

  fetch("CodeInitial/data/products.json")
    .then((response) => response.json())
    .then((products) => {
      allProducts = products;
      displayedProducts = products;
      applyFilters(); 
      updateProductCount(displayedProducts);
    })
    .catch((error) => console.error("Error fetching products:", error));

  categoryButtons.forEach((button) => {
    button.addEventListener("click", function () {
      currentCategory = this.getAttribute("data-category");
      applyFilters();
      updateProductCount(displayedProducts);

      categoryButtons.forEach((btn) => {
        btn.classList.remove("selected");
      });

      this.classList.add("selected");
    });
  });

  criteriaButtons.forEach((button) => {
    button.addEventListener("click", function () {
      currentCriteria = this.getAttribute("data-criteria");
      applyFilters();
      updateProductCount(displayedProducts);

      criteriaButtons.forEach((btn) => {
        btn.classList.remove("selected");
      });

      this.classList.add("selected");
    });
  });

  nameAToZBtn.addEventListener("click", function () {
    currentCriteria = "nom-a-z";
    applyFilters();
    updateProductCount(displayedProducts);
  });

  nameZToABtn.addEventListener("click", function () {
    currentCriteria = "nom-z-a";
    applyFilters();
    updateProductCount(displayedProducts);
  });

  priceLowToHighBtn.addEventListener("click", function () {
    currentCriteria = "prix-bas-haut";
    applyFilters();
    updateProductCount(displayedProducts);
  });

  priceHighToLowBtn.addEventListener("click", function () {
    currentCriteria = "prix-haut-bas";
    applyFilters();
    updateProductCount(displayedProducts);
  });

  function applyFilters() {
    if (currentCategory === "all") {
      displayedProducts = [...allProducts];
    } else {
      displayedProducts = allProducts.filter(
        (product) => product.category === currentCategory
      );
    }

    displayedProducts = sortProducts(displayedProducts, currentCriteria);
    renderProducts(displayedProducts);
  }

  function renderProducts(products) {
    while (productsContainer.firstChild) {
      productsContainer.removeChild(productsContainer.firstChild);
    }

    products.forEach((product) => {
      const productLink = document.createElement("a");
      productLink.classList.add("grid-item");
      productLink.href = "./product.html?id=" + product.id;

      const productName = document.createElement("h3");
      productName.textContent = product.name;

      const productImage = document.createElement("img");
      productImage.src = "./assets/img/" + product.image;
      productImage.alt = product.name;

      const productPrice = document.createElement("p");
      productPrice.textContent = "Prix: " + product.price + " $";

      productLink.appendChild(productName);
      productLink.appendChild(productImage);
      productLink.appendChild(productPrice);

      productsContainer.appendChild(productLink);
    });
  }

  function sortProducts(products, criteria) {
    switch (criteria) {
      case "nom-a-z":
        return products.slice().sort((a, b) => a.name.localeCompare(b.name));
      case "nom-z-a":
        return products.slice().sort((a, b) => b.name.localeCompare(a.name));
      case "prix-bas-haut":
        return products
          .slice()
          .sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
      case "prix-haut-bas":
        return products
          .slice()
          .sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
      default:
        return products;
    }
  }

  function updateProductCount(products) {
    productsNumber.textContent = products.length + " produits";
  }
});
