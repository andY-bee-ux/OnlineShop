$(document).ready(function () {
  function getLastFullName() {
    // Récupère la liste des noms complets depuis le local storage ou initialise un tableau vide si non présent.
    var nomsComplets = JSON.parse(localStorage.getItem("nom complet") || "[]");
    console.log(nomsComplets);

    // Le client dont le nom sera affiché sera le dernier client ayant fait une commande.
    let nomClient =
      nomsComplets.length > 0
        ? nomsComplets[nomsComplets.length - 1]
        : "Pas de commandes";

    var count = 0;

    // Ce code calcule le nombre de fois que le client a fait une commande, en comptant le nombre d'occurrences de son nom dans le local storage.
    for (var i = 0; i < nomsComplets.length; i++) {
      if (nomsComplets[i] === nomClient) {
        count++;
      }
    }

    // Formatte le compte avec des zéros non significatifs(les zéros qui précèdent le numéro de la commande).
    count = count.toString().padStart(5, "0");

    // Affiche le nom du client et le numéro de confirmation.
    $("#name").text(nomClient);
    $("#confirmation-number").text(count);
  }

  function clearCart() {
    // Initialise la variable 'cart' du local storage avec un tableau vide.
    localStorage.setItem("cart", JSON.stringify([]));
  }

  getLastFullName(); // Appelle la fonction pour obtenir et afficher les informations du dernier client.
  clearCart();       // Réinitialise le panier.
  updateCartCount();
});
