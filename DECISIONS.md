# Decisions

One entry per choice that matters, newest last: « ## D-NNN — title (date, spec) », then context, decision and why.

## D-001 — Le nombre de verres est gardé dans le navigateur (2026-12-30, 001)

Contexte : le nombre doit survivre au rechargement et repartir de zéro le lendemain. Il n’y a pas
de comptes : un nombre sur le serveur serait partagé par tous les visiteurs.
Décision : `localStorage` (clé `water-glasses`), avec le jour local (YYYY-MM-DD) à côté du nombre.
Un jour différent du jour courant vaut zéro. Rien n’est envoyé au serveur, aucun cookie.
Pourquoi : chaque personne a son propre compte, sans inscription ni base de données. Limite : le
nombre ne suit pas d’un appareil à l’autre ; ce sera une spec avec les comptes si la personne le
veut. Pas d’entrée dans `src/figures.ts` : le serveur ne connaît aucun nombre.

## D-002 — « Le lendemain » = le jour local du navigateur (2026-12-30, 001)

Contexte : en UTC, un verre bu à 00 h 30 à Paris compterait pour la veille.
Décision : le jour est lu à l’heure locale de l’appareil, relu à chaque appui et au retour sur
l’onglet (focus, visibilité).
Pourquoi : c’est le « aujourd’hui » de la personne, même si la page reste ouverte la nuit.

## D-003 — Polices et couleurs du site (2026-12-30, 001)

Contexte : le gabarit utilisait la police du système.
Décision : Bricolage Grotesque (titres, chiffre) et Atkinson Hyperlegible (texte), servies depuis
le site via @fontsource ; palette « verre d’eau » : encre #10242e, ardoise #476170, givre #cadbe2,
jour #f3f7f8, eau profonde #0a5c7a, eau claire #6cbad6. Chaque verre bu est dessiné en SVG.
Pourquoi : un univers tiré du sujet, lisible, sans dépendre du réseau d’un tiers.

## D-004 — Le nombre est aussi gardé en mémoire de la page (2026-12-30, 001)

Contexte : le relecteur a trouvé que, si le navigateur refuse `localStorage` (navigation privée,
stockage plein ou bloqué), chaque appui relisait 0 : le compteur restait bloqué à 1.
Décision : `keeper.ts` garde toujours le nombre et son jour en mémoire. Il lit et écrit
`localStorage` tant que ça marche ; à la première erreur, la mémoire fait foi jusqu’à la fermeture
de la page.
Pourquoi : le compteur reste utilisable partout ; seul le rechargement est perdu quand le
navigateur refuse, ce qu’on ne peut pas éviter sans serveur (D-001).
