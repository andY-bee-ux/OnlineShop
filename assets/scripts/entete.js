function updateCartCount() {
  $(".count").css("display", "");
  let cart = JSON.parse(localStorage.getItem("cart"));

  //  Trier le cart par ordre alphabetique A a Z
  cart.sort((a, b) => a.name.localeCompare(b.name));

  // Mettre à jour le panier dans le local storage avec le nouveau cart triée.
  localStorage.setItem("cart", JSON.stringify(cart));

  let totalCount = 0;

  //Ce bloc de code calcule le nombre total d'éléments contenus dans le panier.
  cart.forEach((item) => {
    totalCount += item.quantity;
  });

  //Ce bloc de code modifie la valeur du badge indiquant le nombre d'items dans le panier.
  jQuery(".count").html(totalCount);

  //Ce bloc de code rend le badge visible s'il y a au moins un produit et invisible si non.
  if (totalCount === 0) {
    console.log("cart is empty");
    jQuery(".count").hide();
  } else {
    jQuery(".count").show();
  }
}

//Ce bloc de code initialise le local storage.
document.addEventListener("DOMContentLoaded", function () {
  function initializeCart() {
    if (!localStorage.getItem("cart")) {
      localStorage.setItem("cart", JSON.stringify([]));
    }
  }

  initializeCart();
  updateCartCount();

  //Ce bloc de code vérifie s'il y a des changements dans le local storage, et modifie le compteur d'items si oui.
  window.addEventListener("storage", function () {
    console.log("Local storage change");
    updateCartCount();
  });
});
