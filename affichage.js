import { demandes, conteneurResultats, filtre } from "./donnees.js";


export function obtenirDemandesFiltrees() {
  let choix = filtre.value;
  let liste = demandes.filter(function (t) {
    if (choix === "Toutes") return true;
    return t.categorie === choix;
  });
  return liste;
}

export function marquerCommeTraitee(id) {
  let trouve = demandes.find(function (t) {return t.id === id;});
  if (trouve) trouve.statut = "Traitée";
  afficherDemandes();
}

export function creerCarteDemande(t) {
  let article = document.createElement("article");
  article.className = "carte";

  const strong = document.createElement("strong");
  strong.textContent = t.nom;

  const p = document.createElement("p");
  p.textContent = t.description;

  const petit = document.createElement("p");
  petit.className = "petit"
  petit.textContent = "Priorité : " + t.priorite + " | Statut : " + t.statut + " | Contact : " + t.mail

  const button = document.createElement("button");
  button.textContent = "Marquer comme traitée";
  button.addEventListener("click", () => marquerCommeTraitee(t.id));

  article.append(strong, " — ", t.categorie);
  article.appendChild(p);
  article.appendChild(petit);
  article.appendChild(button);
  return article;
}

export function afficherDemandes() {
  conteneurResultats.innerHTML = "";
  let liste = obtenirDemandesFiltrees();
  if (liste.length === 0) {
    conteneurResultats.textContent = "Aucune demande dans cette catégorie.";
  };
  liste.forEach(function (t) {
    conteneurResultats.appendChild(creerCarteDemande(t));
  });
}
