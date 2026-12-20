import * as affichage from "./affichage.js";
import * as donnees from "./donnees.js";
import * as validation from "./validation.js";

donnees.filtre.addEventListener("change", affichage.afficherDemandes);

affichage.afficherDemandes();