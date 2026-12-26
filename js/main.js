/* Menu de navigation sur petit écran : ouverture / fermeture */
var boutonMenu = document.querySelector(".bouton-menu");
var menu = document.getElementById("menu-principal");

if (boutonMenu && menu) {
  boutonMenu.addEventListener("click", function () {
    var estOuvert = menu.classList.toggle("ouvert");
    boutonMenu.setAttribute("aria-expanded", estOuvert ? "true" : "false");
    boutonMenu.textContent = estOuvert ? "Fermer le menu" : "Menu";
  });

  /* Refermer le menu après un clic sur un lien */
  var liens = menu.querySelectorAll("a");
  for (var i = 0; i < liens.length; i++) {
    liens[i].addEventListener("click", function () {
      menu.classList.remove("ouvert");
      boutonMenu.setAttribute("aria-expanded", "false");
      boutonMenu.textContent = "Menu";
    });
  }
}
