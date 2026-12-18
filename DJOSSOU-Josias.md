# Compte rendu – Refactorisation de CampusHelp

## 1. Lien du dépôt GitHub

[https://github.com/Josiashdj/dev-club-tp1.git](https://github.com/Josiashdj/dev-club-tp1.git)

## 2. Méthode suivie

J'ai procédé à la refactorisation progressivement, en suivant les différentes étapes proposées dans le sujet.

### Étapes réalisées

1. **Renommage des variables et fonctions :** j'ai remplacé les noms peu explicites par des noms plus compréhensibles afin d'améliorer la lisibilité du code.
2. **Sécurisation du DOM :** j'ai remplacé l'utilisation de `innerHTML` par `document.createElement()`, `textContent` et `appendChild()` pour construire les éléments HTML de manière plus sécurisée.
3. **Gestion des événements :** j'ai remplacé les événements `onclick` par `addEventListener()` afin de séparer le HTML du JavaScript.
4. **Découpage des fonctions :** j'ai séparé les responsabilités en créant des fonctions dédiées à la création des cartes, au filtrage et à l'affichage des demandes.
5. **Génération automatique des identifiants :** j'ai supprimé la variable `prochainId` et utilisé `Math.max()` pour déterminer automatiquement le prochain identifiant disponible.
6. **Modularisation :** j'ai réparti le code dans plusieurs fichiers JavaScript (`donnees.js`, `affichage.js`, `validation.js` et `main.js`) en utilisant les instructions `import` et `export`.

### Problèmes identifiés

Au départ, le code était regroupé dans un seul bloc JavaScript. Certaines fonctions avaient plusieurs responsabilités, les noms de variables manquaient de précision et l'utilisation de `innerHTML` présentait un risque d'injection XSS.

### Choix de refactorisation

J'ai choisi de séparer les responsabilités pour rendre le code plus lisible, organisé, maintenable et plus facile à faire évoluer.

### Difficultés rencontrées

La modularisation a nécessité une bonne gestion des dépendances entre les fichiers. J'ai notamment rencontré une erreur de déclaration lors de l'importation de la fonction de validation, ainsi qu'un problème lié à l'ouverture directe du fichier HTML.

Après correction et utilisation de Live Server, l'application a fonctionné correctement.

### Conclusion

Cette refactorisation m'a permis de mieux comprendre l'organisation d'un projet JavaScript, la séparation des responsabilités, la manipulation du DOM et l'utilisation des modules ES6.