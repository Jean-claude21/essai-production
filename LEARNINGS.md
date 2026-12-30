# Lessons

One entry per lesson worth keeping, newest last: « ## date · spec », then what happened and what to do next time.

## 2026-12-30 · 001

Un compteur gardé dans le navigateur n’est pas connu du serveur : le rendu serveur affiche « – »
et des boutons inactifs jusqu’à la lecture, pour éviter un 0 faux puis un saut. Un bouton
`disabled` perd le focus clavier : à zéro, « Annuler le dernier » utilise `aria-disabled` et reste
atteignable.
