# 001 — Sur la page d’accueil, compter les verres d’eau bus aujourd’hui

## Demande

Sur la page d’accueil, compter les verres d’eau bus aujourd’hui. Un bouton « Ajouter un verre »
augmente le nombre de un, un bouton « Annuler le dernier » le baisse de un et ne descend jamais
sous zéro. Le nombre est gardé après rechargement et repart de zéro le lendemain. Tout s’utilise au
clavier. En français et en anglais.

## Critères

1. Sur `/`, « Ajouter un verre » fait passer le nombre affiché de un à chaque appui.
2. « Annuler le dernier » baisse le nombre de un ; à zéro, il ne fait rien et le nombre reste 0.
3. Après rechargement de la page, le même nombre est affiché.
4. Le lendemain (jour local du navigateur), le nombre affiché repart de 0.
5. Tout se fait au clavier seul : Tab atteint les deux boutons, Entrée ou Espace les active, le
   contour de focus est visible.
6. Avec EN en haut de page, tous les textes du compteur sont en anglais.
