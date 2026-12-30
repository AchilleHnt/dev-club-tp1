# Compte rendu de refactorisation — CampusHelp

**Nom et prénom :** HAIKOU Christian

**Lien du dépôt GitHub :** https://github.com/christianhaikou-afk/dev-club-tp1

## Méthode de travail

J'ai réalisé la refactorisation progressivement, en testant l'application après chaque modification et en enregistrant les différentes étapes avec Git.

## Modifications réalisées

- Renommage des variables et fonctions pour améliorer la lisibilité.
- Remplacement de `innerHTML` par les méthodes sécurisées de manipulation du DOM.
- Remplacement de `onclick` par `addEventListener`.
- Découpage des fonctions selon le principe de responsabilité unique.
- Automatisation de la génération des identifiants.
- Renforcement de la validation du formulaire.
- Modularisation du JavaScript en quatre fichiers distincts.

## Difficultés rencontrées

J'ai rencontré une erreur liée à la suppression de l'ancienne variable de gestion des identifiants, ainsi qu'une double déclaration du tableau des demandes pendant la modularisation. Ces erreurs ont été identifiées et corrigées.

## Conclusion

La refactorisation a permis d'améliorer la lisibilité, la sécurité, l'organisation et la maintenabilité du code, tout en conservant les fonctionnalités initiales de l'application.