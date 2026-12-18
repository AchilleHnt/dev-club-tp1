import { demandes, marquerCommeTraitee } from "./donnees.js";

const conteneurResultats = document.getElementById("resultats");
const filtre = document.getElementById("filtre");
function creerCarteDemande(demande) {
        let article = document.createElement("article");
        article.className = "carte";
        const strong = document.createElement("strong");
        strong.textContent = demande.nom;
        article.appendChild(strong);
        const statut = document.createElement("p");
        statut.textContent = demande.statut;
        article.appendChild(statut);

        const bouton = document.createElement("button");
        bouton.type = "button";
        bouton.textContent = "Marquer comme traitée";
        bouton.addEventListener("click", () => {
            marquerCommeTraitee(demande.id);
            afficherDemandes();
        });
        article.appendChild(bouton);

    return article;
    }

    function obtenirDemandesFiltrees() {
      let choix = filtre.value;

      return demandes.filter(function(demande) {
          if (choix === "Toutes") return true;
          return demande.categorie === choix;
        });
    }

    export function afficherDemandes() {
      conteneurResultats.replaceChildren();

      let liste = obtenirDemandesFiltrees();

      if (liste.length === 0) {
          conteneurResultats.textContent = "Aucune demande dans cette catégorie.";
          return;
      }

      liste.forEach(function(demande) {
        const carte = creerCarteDemande(demande);
        conteneurResultats.appendChild(carte);
      });
    }
filtre.addEventListener("change", afficherDemandes);