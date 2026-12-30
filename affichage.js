function obtenirDemandesFiltrees(demandes, choix) {
  return demandes.filter(function(demande) {
    if (choix === "Toutes") return true;
    return demande.categorie === choix;
  });
}

function creerCarteDemande(demande, surTraiter) {
  const article = document.createElement("article");
  article.className = "carte";

  const strong = document.createElement("strong");
  strong.textContent = demande.nom;
  article.appendChild(strong);

  article.appendChild(
    document.createTextNode(" — " + demande.categorie)
  );

  const description = document.createElement("p");
  description.textContent = demande.description;
  article.appendChild(description);

  const informations = document.createElement("p");
  informations.className = "petit";
  informations.textContent = "Priorité : " + demande.priorite +
    " | Statut : " + demande.statut +
    " | Contact : " + demande.mail;

  article.appendChild(informations);

  const bouton = document.createElement("button");
  bouton.textContent = "Marquer comme traitée";

  bouton.addEventListener("click", function() {
    surTraiter(demande.id);
  });

  article.appendChild(bouton);

  return article;
}

export function afficherDemandes(demandes, choix, conteneur, surTraiter) {
  conteneur.textContent = "";

  const liste = obtenirDemandesFiltrees(demandes, choix);

  if (liste.length === 0) {
    conteneur.textContent = "Aucune demande dans cette catégorie.";
    return;
  }

  liste.forEach(function(demande) {
    const carte = creerCarteDemande(demande, surTraiter);
    conteneur.appendChild(carte);
  });
}