## URL du dépot ##
 https://github.com/Aniyath03/dev-club-tp1.git

## Refactorisation du code
Pour effectuez ce travail, j'ai suivi les diverses étapes mentionnées. J'ai d'abord `renommer`les variables et les fonctions afin qu`elles soient explicites. Cela favorise leur compréhension.

Ensuite, j'ai remplacé le `innerHTML` qui était dangereux par `document.createElement` et `.appendChild`. Cela permet de mieux sécuriser le rendu en évitant les injections XSS.

Troisièment, j'ai remplacé le `onclick` par `addEventListener` (écouteur d`évènement).

Par la suite, j`ai découpé le code javascript en petites fonctions ayant chacun un nom explicite. Chaque fonction joue un seul rôle.

Pour finir, j'ai séparé le code en fichier .js en utilisant `export` et `import`. Tous les éléments de ces fichiers sont utilisés dans un fichier principal **main.js**

## Difficultés rencontrées.
Je n'ai pas vraiment rencontré de difficultés. Avant de commencer le travail, j`ai pris la peine de lire et de comprendre le code, sa logique. Cela a grandement facilité mon trvail.

## EXECUTION 
L'exécution du fichier peut pauser problème car ils sont ouverts en `file\\...` et non en `http://...`
Pour ouvrir le fichier, différents moyens peuvent être utilisés.

**1** : Utiliser `Live Server`. 

**2** : Utiliser Python .

    python -m http.server 8000
    
Puis ouvrez http://localhost:8000 dans le navigateur.