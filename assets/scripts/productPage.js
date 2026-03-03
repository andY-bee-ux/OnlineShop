document.addEventListener("DOMContentLoaded", function () {
  const productName = document.getElementById("product-name");
  const productDescription = document.getElementById("product-desc");
  const productFeatures = document.getElementById("product-features");
  const productPrice = document.getElementById("product-price");
  const productImage = document.getElementById("product-image");
  const productPage = document.getElementById("product-page");
  const addToCartButton = document.getElementById("add-to-cart-btn");
  const quantityInput = document.getElementById("quantity-input");
  const formulaireAjouter = document.querySelector("#add-to-cart-form");
  let currentProduct = {};

  function getCurrentId() {
    const searchParams = new URLSearchParams(window.location.search);
    return searchParams.get("id");
  }

  function fetchProductById(id) {
    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function () {
      if (this.readyState == 4 && this.status == 200) {
        const products = JSON.parse(this.responseText);
        const product = products.find((product) => product.id === id);
        if (product) {
          currentProduct = product;
          productName.textContent = product.name;
          productDescription.textContent = product.description;
          productDescription.innerHTML = product.description.replace(
            /<a href='(.*?)' target='_blank'>(.*?)<\/a>/g,
            "<a href='$1' target='_blank'>$2</a>"
          );
          productPrice.textContent = "Prix:" + product.price + " $";
          productImage.style.display = "";
          productImage.src = "./assets/img/" + product.image;
          productImage.alt = product.name;

          productFeatures.innerHTML = "";
          product.features.forEach((feature) => {
            const listItem = document.createElement("li");
            listItem.textContent = feature;
            productFeatures.appendChild(listItem);
          });
        } else {
          productPage.innerHTML = "";
          const pageTitle = document.createElement("h3");
          pageTitle.textContent = "Page non trouvée!";
          productPage.appendChild(pageTitle);
          console.log("Product not found");
        }
      }
    };

    xhttp.open("GET", "CodeInitial/data/products.json", true);
    xhttp.send();
  }

  function addToCart(productId, quantityValue, prixValue, productName) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItem = cart.find((item) => item.id === productId);

    if (existingItem) {
      existingItem.quantity += quantityValue;
    } else {
      cart.push({
        id: productId,
        quantity: quantityValue,
        prix: prixValue,
        name: productName,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function showDialog() {
    const dialogBox = document.getElementById("dialog");
    dialogBox.classList.add("show");
    dialogBox.classList.remove("hidden");

    setTimeout(() => {
      dialogBox.classList.add("hidden");
      dialogBox.classList.remove("show");
    }, 5000);
  }

  addToCartButton.addEventListener("click", function (event) {
    event.preventDefault();
    const currentId = getCurrentId();
    const quantity = parseInt(quantityInput.value);
    const prixValue = parseFloat(currentProduct.price); 
    const productNameText = productName.textContent;

    addToCart(currentId, quantity, prixValue, productNameText);
    updateCartCount();
    showDialog();

    setTimeout(function () {
      formulaireAjouter.submit();
    }, 5000);
  });

  const currentId = getCurrentId();
  fetchProductById(parseInt(currentId));
});
