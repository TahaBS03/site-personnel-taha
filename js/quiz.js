/* Correction du quiz : 12 réponses attendues, dans l'ordre des questions */
var formulaireQuiz = document.getElementById("formulaire-quiz");
var messageQuiz = document.getElementById("message-quiz");
var resultatQuiz = document.getElementById("resultat-quiz");
var scoreQuiz = document.getElementById("score-quiz");
var correctionQuiz = document.getElementById("correction-quiz");

var bonnesReponses = [
  "a", "b", "c", "a", "b", "a",
  "c", "a", "c", "b", "c", "a"
];

if (formulaireQuiz) {
  formulaireQuiz.addEventListener("submit", function (evenement) {
    evenement.preventDefault();

    var questions = document.querySelectorAll(".quiz-question");
    var reponsesManquantes = [];
    var score = 0;

    /* Vérifier que chaque question a une réponse cochée */
    for (var i = 0; i < questions.length; i++) {
      var numero = i + 1;
      var cochee = formulaireQuiz.querySelector('input[name="q' + numero + '"]:checked');
      if (!cochee) {
        reponsesManquantes.push(numero);
      } else if (cochee.value === bonnesReponses[i]) {
        score++;
      }
    }

    resultatQuiz.hidden = true;
    if (reponsesManquantes.length > 0) {
      messageQuiz.textContent = "Merci de répondre aux question(s) : " + reponsesManquantes.join(", ") + ".";
      messageQuiz.hidden = false;
      return;
    }

    messageQuiz.hidden = true;
    scoreQuiz.textContent = "Votre score : " + score + " / " + questions.length;
    correctionQuiz.textContent = "";

    /* Afficher la correction de chaque question */
    for (var j = 0; j < questions.length; j++) {
      var question = questions[j];
      var index = j + 1;
      var choisie = formulaireQuiz.querySelector('input[name="q' + index + '"]:checked');
      var juste = choisie.value === bonnesReponses[j];

      var bloc = document.createElement("div");
      bloc.className = "correction " + (juste ? "juste" : "fausse");

      var titre = document.createElement("p");
      titre.textContent = (juste ? "✓ Bonne réponse — " : "✗ Réponse incorrecte — ") +
        question.querySelector("legend").textContent;
      bloc.appendChild(titre);

      var bonneLabel = question.querySelector('input[value="' + bonnesReponses[j] + '"]').parentElement;
      var explication = document.createElement("p");
      explication.textContent = "Bonne réponse : " + bonneLabel.textContent.trim();
      bloc.appendChild(explication);

      correctionQuiz.appendChild(bloc);
    }

    resultatQuiz.hidden = false;
    resultatQuiz.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}
