/* Formulaire de contact statique : ouverture d'un message mailto */
var formulaireContact = document.getElementById("formulaire-contact");
var statutContact = document.getElementById("statut-contact");

if (formulaireContact) {
  formulaireContact.addEventListener("submit", function (evenement) {
    evenement.preventDefault();

    var nom = document.getElementById("nom").value.trim();
    var email = document.getElementById("email").value.trim();
    var sujet = document.getElementById("sujet").value.trim();
    var message = document.getElementById("message").value.trim();

    var corps = "Bonjour Taha,\n\n" + message +
      "\n\n---\nDe : " + nom + "\nAdresse e-mail : " + email;

    var lienMailto = "mailto:tahabensalah4@gmail.com" +
      "?subject=" + encodeURIComponent(sujet) +
      "&body=" + encodeURIComponent(corps);

    statutContact.textContent = "Votre messagerie va s'ouvrir avec le message prérempli. Pensez à cliquer sur « Envoyer » dans votre messagerie.";
    statutContact.hidden = false;

    window.location.href = lienMailto;
  });
}
