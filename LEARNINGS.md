# Lessons

One entry per lesson worth keeping, newest last: « ## date · spec », then what happened and what to do next time.

## 2026-12-30 · 001

Un compteur gardé dans le navigateur n’est pas connu du serveur : le rendu serveur affiche « – »
et des boutons inactifs jusqu’à la lecture, pour éviter un 0 faux puis un saut. Un bouton
`disabled` perd le focus clavier : à zéro, « Annuler le dernier » utilise `aria-disabled` et reste
atteignable.

## 2026-12-30 · 001

Un stockage qui peut échouer ne doit jamais être la seule source du nombre affiché : relire depuis
lui après chaque écriture ramène à zéro quand il refuse. Garder la valeur en mémoire et ne lire le
stockage que tant qu’il marche ; tester avec un faux stockage qui lève une erreur.
