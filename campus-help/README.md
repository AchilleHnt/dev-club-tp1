# CampusHelp Mini — ESGIS DevLabs 2026-2027

MVP Vanilla JavaScript de gestion des demandes étudiantes. L'application permet de créer des tickets et de suivre leur traitement, sans serveur backend ni base de données distante.

## Lancer le projet

1. Ouvrir le dossier `campus-help` dans Visual Studio Code.
2. Installer l'extension **Live Server** si elle n'est pas déjà disponible.
3. Ouvrir `index.html`, puis clic droit → **Open with Live Server**.

Les modules ES6 nécessitent un serveur HTTP local : ne pas ouvrir directement le fichier via `file://`.

## Fonctionnalités

- Création d'une demande avec titre, description et catégorie.
- Liste des demandes, consultation des détails et recherche textuelle.
- Filtrage par catégorie et par statut.
- Modification du statut : En attente, En cours, Résolu.
- Suppression d'une demande avec confirmation.
- Compteurs actualisés selon le statut.
- Persistance locale des demandes, des modifications et des suppressions grâce à `localStorage`.

Trois demandes fictives permettent de découvrir l'application au premier lancement. Les demandes saisies sont propres au navigateur et à l'origine HTTP utilisés. Ce projet n'est pas une application multi-utilisateur et ne transmet aucune demande à un serveur.

## Architecture

```text
campus-help/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── data/
│   │   └── storage.js
│   ├── services/
│   │   └── requestService.js
│   ├── components/
│   │   └── requestCard.js
│   └── utils/
│       └── helpers.js
├── tests/
│   └── requestService.test.mjs
├── package.json
└── README.md
```

La présentation visuelle se trouve dans le HTML et le CSS. `main.js` orchestre les événements et l'interface, le service gère les opérations métier, `storage.js` isole la persistance, les composants créent dynamiquement le DOM et les utilitaires regroupent les validations et le formatage.

Les informations fournies par l'utilisateur sont insérées avec `textContent`, sans injection de HTML. Le formulaire valide les champs obligatoires, les longueurs, les catégories et le service vérifie les statuts et identifiants.

## Tests

Avec Node.js 20 ou une version ultérieure, exécuter depuis le dossier du projet :

```bash
node --test tests/requestService.test.mjs
```

Aucun paquet npm n'est nécessaire pour utiliser l'application ou lancer ces tests. Les tests vérifient notamment la création, les filtres, les statuts, la suppression, la validation et la persistance des données.

## Limites du MVP

- Pas de comptes utilisateurs ni d'authentification.
- Pas de sauvegarde distante ni de synchronisation entre navigateurs.
- Le stockage local peut être vidé ou bloqué par le navigateur.
