$(function () {
  //Source : https://stackoverflow.com/questions/16652776/jquery-validation-plugin-phoneus-field-is-breaking-form
  //Publié par Adam Haven,le 20 Mai 2013 à 15:30 sur Stackoverflow.
  //Permet d'ajouter la validation pour le pattern du phoneUS.
  jQuery.validator.addMethod(
    "creditcardexpiry",
    function (value) {
      return /^(0[1-9]|1[0-2])\/(0[0-9]|[1-9][0-9])$/.test(value);
    },
    "La date d’expiration de votre carte de crédit est invalide."
  );

 //Comme la carte de crédit est de type VISA, le numéro doit commencer par 4.
  jQuery.validator.addMethod(
    "creditcard",
    function (value) {
      return /^4\d{15}$/.test(value);
    },
    "Veuillez entrer un numéro de carte de crédit VISA valide."

  );
  jQuery.validator.addMethod(
    "phoneUS",
    function (phone_number, element) {
      phone_number = phone_number.replace(/\s+/g, "");
      return (
        this.optional(element) ||
        (phone_number.length > 9 &&
          phone_number.match(
            /^(1-?)?(\([2-9]\d{2}\)|[2-9]\d{2})-?[2-9]\d{2}-?\d{4}$/
          ))
      );
    },
    "Veuillez entrer un numéro de téléphone canadien valide."
  );
  $("#order-form").validate({
    errorPlacement: function (error, element) {
      error.addClass("error");
      if (element.closest(".form-commande-row").is(":last-child")) {
        error.css("margin-bottom", "0px !important");
      }
      error.insertAfter(element);
    },
    rules: {
      firstname: {
        required: true,
        minlength: 2,
      },
      lastname: {
        required: true,
        minlength: 2,
      },
      email: {
        required: true,
        email: true,
      },
      phone: {
        required: true,
        phoneUS: true,
      },
      creditcard: {
        required: true,
        creditcard: true,
      },
      creditcardexpiry: {
        required: true,
        creditcardexpiry: true,
      },
    },
    messages: {
      firstname: {
        required: "Ce champ est obligatoire.",
        minlength: "Veuillez fournir au moins 2 caractères.",
      },
      lastname: {
        required: "Ce champ est obligatoire.",
        minlength: "Veuillez fournir au moins 2 caractères.",
      },
      email: {
        required: "Ce champ est obligatoire.",
        email: "Veuillez entrer une adresse email valide.",
      },
      phone: {
        required: "Ce champ est obligatoire.",
        phoneUS: "Veuillez entrer un numéro de téléphone canadien valide.",
      },
      creditcard: {
        required: "Ce champ est obligatoire.",
        creditcard: "Veuillez entrer un numéro de carte de crédit valide.",
      },
      creditcardexpiry: {
        required: "Ce champ est obligatoire.",
        pattern: "La date d’expiration de votre carte de crédit est invalide.",
      },
    },

    submitHandler: function (form) {
      form.submit();
    },
  });
});

function recupererNomClient() {
  initializeName();
  saveToLocalStorage();
}

function initializeName() {
  if (!localStorage.getItem("nom complet")) {
    localStorage.setItem("nom complet", JSON.stringify([]));
  }
}
//le nom du client et son prénom sont stockés dans le local storage.
function saveToLocalStorage() {
  var nomValue = document.getElementById("lastname").value;
  var prenomValue = document.getElementById("firstname").value;
  var nomCompletValue = prenomValue + " " + nomValue;

  var nomsComplets = JSON.parse(localStorage.getItem("nom complet"));

  nomsComplets.push(nomCompletValue);

  localStorage.setItem("nom complet", JSON.stringify(nomsComplets));
}
