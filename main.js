
// CODE À REFACTORISER.
import { demandes } from "./donnees.js";
import { afficherDemandes as rendreDemandes } from "./affichage.js";
import { validerDemande } from "./validation.js";
let formulaire = document.getElementById("f");
let conteneurResultats = document.getElementById("resultats");
let filtre = document.getElementById("filtre");
let retour = document.getElementById("retour");

function afficherDemandes() {
    rendreDemandes(
        demandes,
        filtre.value,
        conteneurResultats,
        marquerCommeTraitee
    );
}

function marquerCommeTraitee(id) {
    let trouve = demandes.find(function (t) { return t.id === id; });
    if (trouve) trouve.statut = "Traitée";
    afficherDemandes();
}


formulaire.addEventListener("submit", function (e) {
    e.preventDefault();
    let nom = document.getElementById("n").value.trim();
    let mail = document.getElementById("m").value.trim();
    let categorie = document.getElementById("c").value;
    let priorite = document.getElementById("p").value;
    let description = document.getElementById("d").value.trim();

    const erreur = validerDemande(nom, mail, description);

    if (erreur) {
        retour.textContent = erreur;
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

filtre.addEventListener("change", afficherDemandes);

afficherDemandes();