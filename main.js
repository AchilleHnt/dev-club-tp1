import { afficherDemandes } from "./affichage.js";
import { demandes, marquerCommeTraitee } from "./donnees.js";
import { validerDemande } from "./validation.js";

const formulaire = document.getElementById("f");
const retour = document.getElementById("retour");

formulaire.addEventListener("submit", function(e) {
      e.preventDefault();
      let nom = document.getElementById("n").value.trim();
      let mail = document.getElementById("m").value.trim();
      let categorie = document.getElementById("c").value;
      let priorite = document.getElementById("p").value;
      let description = document.getElementById("d").value.trim();

      if (!validerDemande(nom, mail, description)) {
        retour.textContent = "Tous les champs sont obligatoires.";
        retour.className = "erreur";
        return;
      }

      const nouvelId = demandes.length > 0 
      ? Math.max(...demandes.map(d => d.id)) + 1 
       : 1;

      demandes.push({
        id: nouvelId,
        nom: nom,
        mail: mail,
        categorie: categorie,
        priorite: priorite,
        description: description,
        statut: "En attente"
      });
      formulaire.reset();
      retour.textContent = "La demande a été enregistrée.";
      retour.className = "";
      afficherDemandes();
});
afficherDemandes();