$(document).ready(function () {
  var cart = JSON.parse(localStorage.getItem("cart") || "[]");

  // Affiche un message indiquant que le panier est vide.
  function displayEmptyCart() {
    $(".panier-achats").html("<p>Aucun produit dans le panier.</p>");
  }

  // Met à jour le panier dans le localStorage.
  function updateCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  // Calcule et retourne le prix total des produits dans le panier.
  function updateTotalPrice() {
    let totalPrice = 0;
    $(".total-amount:not(:contains('Prix'))").each(function () {
      var priceText = $(this).text();
      var price = parseFloat(priceText);
      totalPrice += price;
    });
    return totalPrice;
  }

  // Met à jour l'affichage du panier sur la page, incluant le total et les options de commande.
  function updatePage() {
    var totalPrice = updateTotalPrice();
    console.log(totalPrice);
    $(".total-row").remove();
    $(".commander-row").remove();
    $(".panier-achats").append(
      '<div class="row total-row"><p>Total: <b>' +
        totalPrice.toFixed(2) +
        " $</b></p></div>"
    );
    $(".panier-achats").append(
      '<div class="commander-row">' +
        '<button class="btn remove-all-items-button">Vider le panier</button>' +
        '<a href="./order.html" class="btn">' +
        'Commander <i class="fas fa-chevron-right"></i><i class="fas fa-chevron-right"></i>' +
        "</a>" +
        "</div>"
    );
  }

  // Gère l'événement de clic sur le bouton de suppression d'un article.
  $(document).on("click", ".remove-item-btn", function () {
    var index = $(this).closest(".row").index() - 1;
    var confirmation = confirm("Voulez-vous supprimer le produit du panier ?");
    if (confirmation) {
      cart.splice(index, 1);
      updateCart();
      $(this).closest(".row").remove();
      if (cart.length === 0) {
        displayEmptyCart();
      } else {
        updateTotalPrice();
        updatePage();
      }
    }
    updateCartCount();
  });

  // Gère l'événement de clic sur le bouton de suppression de tous les articles.
  $(document).on("click", ".remove-all-items-button", function () {
    var confirmation = confirm(
      "Voulez-vous supprimer tous les produits du panier ?"
    );
    if (confirmation) {
      cart = [];
      updateCart();
      updateCartCount();
      displayEmptyCart();
    }
  });

  // Désactive le bouton de diminution de la quantité si elle est inférieure ou égale à 1.
  $(document).on("mouseenter", ".remove-quantity-button", function () {
    var quantityElement = $(this).next();
    var quantity = parseInt(quantityElement.text());
    $(this).prop("disabled", quantity <= 1);
  });

  // Gère l'événement de clic sur le bouton de diminution de la quantité.
  $(document).on("click", ".remove-quantity-button", function () {
    var quantityElement = $(this).siblings("span");
    var quantity = parseInt(quantityElement.text());
    if (quantity > 1) {
      quantity--;
      quantityElement.text(quantity);
      if (quantity === 1) {
        $(this).prop("disabled", true);
      }
      var index = $(this).closest(".row").index() - 1;
      cart[index].quantity = quantity;
      updateCart();
      var price = parseFloat($(this).closest(".row").find(".price").text());
      $(this)
        .closest(".row")
        .find(".total-amount")
        .text((price * quantity).toFixed(2) + " $");
      updateTotalPrice();
      updatePage();
      updateCartCount();
    }
  });

  // Gère l'événement de clic sur le bouton d'augmentation de la quantité.
  $(document).on("click", ".add-quantity-button", function () {
    var quantityElement = $(this).siblings("span");
    var quantity = parseInt(quantityElement.text());
    quantity++;
    quantityElement.text(quantity);
    var index = $(this).closest(".row").index() - 1;
    cart[index].quantity = quantity;
    updateCart();
    var price = parseFloat($(this).closest(".row").find(".price").text());
    $(this)
      .closest(".row")
      .find(".total-amount")
      .text((price * quantity).toFixed(2) + " $");
    updateTotalPrice();
    updatePage();
    updateCartCount();
    $(this).siblings(".remove-quantity-button").prop("disabled", false);
  });

  // Initialise le panier lors du chargement de la page.
  if (cart.length === 0) {
    displayEmptyCart();
  } else {
    cart.forEach(function (item) {
      var row = '<div class="row">';
      row +=
        '<div class="premiere-colonne"><i class="fas fa-times remove-item-btn"></i></div>';
      row +=
        '<a class="nom-produit-col" href="./product.html?id=' +
        item.id +
        '">' +
        item.name +
        "</a>";
      row += '<p class="price">' + item.prix + " $</p>";
      row += '<div class="quantite-col">';
      row +=
        '<button class="quantity-btn remove-quantity-button"' +
        (item.quantity <= 1 ? " disabled" : "") +
        '><i class="fas fa-minus"></i></button>';
      row += "<span>" + item.quantity + "</span>";
      row +=
        '<button class="quantity-btn add-quantity-button"><i class="fas fa-plus"></i></button>';
      row += "</div>";
      row +=
        '<p class="total-amount">' +
        parseFloat(item.prix * item.quantity).toFixed(2) +
        " $</p>";
      row += "</div>";
      $(".panier-achats").append(row);
    });

    updateCart();
    updateTotalPrice();
    updatePage();
    updateCartCount();
  }
});
