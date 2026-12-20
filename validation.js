import { demandes, compteur, formulaire, retour } from "./donnees.js";
import { afficherDemandes } from "./affichage.js";

formulaire.addEventListener("submit", function (e) {
  e.preventDefault();
  let nom = document.getElementById("n").value.trim();
  let mail = document.getElementById("m").value.trim();
  let categorie = document.getElementById("c").value;
  let priorite = document.getElementById("p").value;
  let description = document.getElementById("d").value.trim();

  if (!nom || !mail || !description) {
    retour.textContent = "Tous les champs sont obligatoires.";
    retour.className = "erreur";
    return;
  }

  demandes.push({
    id: compteur.nouvelId,
    nom: nom,
    mail: mail,
    categorie: categorie,
    priorite: priorite,
    description: description,
    statut: "En attente"
  });
  compteur.nouvelId = compteur.nouvelId + 1;
  formulaire.reset();
  retour.textContent = "La demande a été enregistrée.";
  retour.className = "";
  afficherDemandes();
});