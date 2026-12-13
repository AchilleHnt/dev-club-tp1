# README — Défi de refactorisation : CampusHelp

## 1. Objectif du défi

Ce projet est un exercice pratique de **refactorisation JavaScript vanilla**. Le code fourni fonctionne, mais il accumule plusieurs « code smells » (mauvaises pratiques) que vous devez identifier et corriger progressivement.

**Règle absolue : ne pas ajouter de framework.** Pas de React, Vue, Angular, jQuery, etc. Vous travaillez uniquement avec les outils natifs du navigateur (HTML, CSS, JavaScript).

Travail en binôme ou trio. Chaque étape doit être testée avant de passer à la suivante.

---

## 2. Instructions de rendu

1. **Récupérez le code du dépôt** fourni par l'enseignant (clone ou téléchargement).
2. **Travaillez directement sur votre propre dépôt** (fork ou nouveau repo). Toutes les modifications de refactorisation doivent être faites dans ce dépôt.
3. **Créez, à la racine de votre dépôt**, un fichier Markdown nommé selon le format : `nom_de_famille-prenom.md` (exemple : `dossou-koffi.md`).
4. Dans ce fichier, indiquez :
   - **Le lien de votre dépôt** (URL du repo contenant le code refactorisé).
   - **Une petite explication** de la méthode que vous avez suivie : les étapes réalisées, les problèmes identifiés, les choix de refactorisation, et éventuellement les difficultés rencontrées.


> ⚠️ Le fichier `.md` de rendu ne doit pas contenir le code source, seulement le lien vers votre dépôt et votre explication. Il doit se trouver **à la racine du dépôt**, au même niveau que le fichier HTML principal.

---

## 3. Diagnostic : les problèmes du code actuel

Avant de refactoriser, lisez le code et identifiez collectivement ces problèmes :

| Problème | Où | Pourquoi c'est un problème |
|---|---|---|
| **Noms de variables peu explicites** | `trucs`, `prochain`, `dessiner`, `changer` | Un lecteur externe ne comprend pas le rôle de ces variables/fonctions sans lire tout le code. |
| **Fonction `dessiner()` trop longue** | Lignes ~70–90 | Elle fait trois choses : filtrer, vider le DOM, créer les cartes. Violation du principe de responsabilité unique. |
| **`innerHTML` avec concaténation** | Dans `dessiner()` | Risque de faille XSS si les données utilisateur sont malveillantes. De plus, le code HTML est difficile à maintenir. |
| **`onclick` inline** | Bouton « Marquer comme traitée » | Mélange HTML et JavaScript. Rend le débogage et la maintenance difficiles. Préférez `addEventListener`. |
| **Aucune modularisation** | Tout dans un seul `<script>` | Le code devient difficile à faire évoluer. Les modules ES (`import`/`export`) permettent de séparer les responsabilités. |
| **Validation limitée** | Formulaire | Seule la présence des champs est vérifiée. Pas de validation du format email côté JS (le navigateur fait déjà une partie, mais la logique métier peut être renforcée). |
| **`prochain` géré manuellement** | Variable globale | Risque d'erreur si plusieurs demandes sont ajoutées rapidement. On peut calculer l'ID à partir du tableau existant. |

---

## 4. Méthode de refactorisation recommandée

Procédez par **petites étapes**, en testant après chaque modification. Ne réécrivez pas tout d'un coup.

### Étape 1 — Renommer pour clarifier

Renommez les variables et fonctions pour qu'elles décrivent leur rôle :

- `trucs` → `demandes`
- `prochain` → `prochainId` (ou supprimez-la, voir étape 5)
- `dessiner()` → `afficherDemandes()`
- `changer(id)` → `marquerCommeTraitee(id)`
- `sortie` → `conteneurResultats`

**Test :** le code doit fonctionner exactement comme avant.

---

### Étape 2 — Sécuriser le rendu DOM

Remplacez `innerHTML` par la création programmatique d'éléments (`document.createElement`) et `textContent`. Cela évite les injections XSS et rend le code plus lisible.

Exemple de transformation :

```javascript
// AVANT (dangereux)
article.innerHTML = "<strong>" + t.nom + "</strong>...";

// APRÈS (sûr)
const strong = document.createElement("strong");
strong.textContent = demande.nom;
article.appendChild(strong);
```

**Test :** vérifiez que l'affichage est identique et que les accents/espaces sont préservés.

---

### Étape 3 — Remplacer `onclick` par `addEventListener`

Le bouton « Marquer comme traitée » ne doit plus utiliser d'attribut `onclick` dans le HTML généré. Attachez l'événement via `addEventListener` après avoir créé le bouton.

```javascript
const bouton = document.createElement("button");
bouton.textContent = "Marquer comme traitée";
bouton.addEventListener("click", () => marquerCommeTraitee(demande.id));
```

**Test :** cliquez sur plusieurs boutons et vérifiez que le statut change correctement.

---

### Étape 4 — Découper `dessiner()` en fonctions plus petites

Séparez la logique :

- `obtenirDemandesFiltrees()` : retourne le tableau filtré.
- `creerCarteDemande(demande)` : retourne un élément `<article>` complet.
- `afficherDemandes()` : orchestre le tout (vide le conteneur, boucle, ajoute les cartes ou le message vide).

**Test :** le filtre doit toujours fonctionner, le message « Aucune demande » doit apparaître correctement.

---

### Étape 5 — Simplifier la gestion des ID

Supprimez la variable globale `prochain`. Calculez le nouvel ID à partir du tableau existant :

```javascript
const nouvelId = demandes.length > 0 
  ? Math.max(...demandes.map(d => d.id)) + 1 
  : 1;
```

**Test :** ajoutez plusieurs demandes et vérifiez que les IDs sont uniques.

---

### Étape 6 — Modulariser (option avancée, si le temps le permet)

Séparez le code en fichiers `.js` distincts avec `export` et `import`. Par exemple :

- `donnees.js` : données initiales et tableau `demandes`.
- `affichage.js` : fonctions d'affichage et de création de cartes.
- `validation.js` : fonctions de validation du formulaire.
- `main.js` : point d'entrée qui attache les écouteurs et initialise.

Dans le HTML, utilisez `<script type="module" src="main.js"></script>`.

**Test :** rechargez la page, vérifiez que tout fonctionne sans erreur dans la console.

---

## 5. Ressource vidéo recommandée

**freeCodeCamp — JavaScript Clean Code Course : Detect Code Smells and Refactor**

Cette formation gratuite (en anglais) couvre exactement les compétences nécessaires pour ce défi : identification des code smells, refactorisation pas à pas, principes du clean code, et démonstration d'outils comme ESLint et Prettier.

- **Lien :** recherchez « freeCodeCamp JavaScript Clean Code Course » sur YouTube.
- **Pourquoi elle est pertinente :** elle traite les mauvaises pratiques que vous rencontrez ici (fonctions trop longues, noms flous, mélange de responsabilités) avec des exemples concrets en JavaScript vanilla.

---

## 6. Critères de réussite

Votre refactorisation est réussie si :

1. **Toutes les fonctionnalités d'origine fonctionnent** : ajout, filtrage, marquage comme traitée.
2. **Aucune variable globale inutile** ne subsiste (ou elles sont justifiées).
3. **`innerHTML` n'est plus utilisé** pour injecter des données utilisateur.
4. **Aucun `onclick` inline** ne reste dans le code généré.
5. **Les fonctions font une seule chose** et portent un nom qui le dit.
6. **Le code est lisible par un autre étudiant** sans explication orale.

---

## 7. Conseil final

Refactoriser ne signifie pas « tout réécrire ». C'est un processus d'**amélioration continue par petites touches**. Après chaque étape, demandez-vous : « Ce code serait-il plus facile à comprendre et à modifier pour quelqu'un qui le découvre ? » Si la réponse est non, continuez.

Bon défi.