# Le dessin

L’onglet **Paint** de la page de l’afficheur dessine directement sur l’écran. Il vient avec l’extension paint, que
Megazillo et la Zillominee ont toutes deux ; sa configuration est dans
[Les options de la page](../customize/web-page#l-extension-paint).

![L’onglet Paint de la page de Megazillo : les outils à gauche, le dessin au milieu, les couleurs en bas](/media/web/paint-dark.webp){.zs-dark}
![L’onglet Paint de la page de Megazillo : les outils à gauche, le dessin au milieu, les couleurs en bas](/media/web/paint-light.webp){.zs-light}

## Le mode paint

Dès le premier trait, l’afficheur passe au mode `paint` et montre le dessin pendant qu’il se trace. Il le garde
jusqu’à son redémarrage, même en passant à un autre mode puis en revenant. Pour le garder plus longtemps, enregistrez-le
comme image (plus bas).

![Megazillo pendant que se dessinent une maison, HELLO et la lune](/media/megazillo/views/paint.webp)

Tous les navigateurs ouverts sur la page dessinent sur le même dessin, et chacun voit aussitôt les traits des autres.

## Les outils

À gauche (en bas sur un téléphone), chaque outil a sa touche :

| Outil | Touche | Ce qu’il fait |
|---|---|---|
| crayon | `B` | dessine au pinceau |
| gomme | `E` | éteint les pixels |
| remplissage | `G` | remplit la zone d’une même couleur que l’on clique |
| pipette | `I` | prend la couleur d’un pixel |
| ligne | `L` | glisser d’un bout à l’autre |
| rectangle | `R` | glisser d’un coin à l’autre ; plein ou en contour |
| ellipse | `O` | glisser à travers la boîte qui la contient ; pleine ou en contour |

Au-dessus du dessin, les options de l’outil : la **taille** du pinceau, de 1 à 16 pixels (touches `[` et `]`), et
pour le rectangle et l’ellipse, **plein** ou non. Sous les outils : **annuler** et **refaire** (`Ctrl+Z`, `Ctrl+Y`,
30 pas), **effacer** tout le dessin, et la **grille** des pixels.

## Les couleurs

En bas, deux couleurs : la **principale**, pour le bouton gauche de la souris, et la **seconde**, pour le bouton droit.
Un clic sur une case de la palette choisit la principale, un clic droit la seconde ; un clic sur une des deux
couleurs ouvre le sélecteur du navigateur, pour n’importe quelle couleur. La flèche, ou la touche `X`, les échange.
La pipette prend la couleur d’un pixel du dessin, comme principale au bouton gauche, comme seconde au bouton droit.

## Garder des images

Le bouton **Images**, en haut de la page, ouvre le tiroir des images gardées (`Échap` le ferme).

![Le tiroir des images, ouvert sur les images gardées sur l’afficheur](/media/web/paint-images-dark.webp){.zs-dark}
![Le tiroir des images, ouvert sur les images gardées sur l’afficheur](/media/web/paint-images-light.webp){.zs-light}

Un onglet par endroit où garder les images :

| Onglet | Où | Visible depuis |
|---|---|---|
| **Browser** | dans ce navigateur | ce navigateur seulement |
| **Display** | sur l’afficheur lui-même ; sur sa carte microSD aussi, quand il en a une | tous les navigateurs, et Home Assistant (`paint_show`) |
| **Add-on** | dans la galerie de l’add-on Cast | tous les navigateurs |

**Display** n’est là que si l’afficheur a de la place pour des images (l’option `storage`), et **Add-on** que s’il
connaît sa galerie (l’option `gallery`) : voir [Les options de la page](../customize/web-page). Avec une carte microSD
(la capability `sd`), l’onglet **Display** liste les images des deux, celles de la carte marquées **SD**, avec la
place prise sur chacun ; **Save** va sur la carte tant qu’elle est là.

| Action | Ce qu’elle fait |
|---|---|
| **Save** | garde le dessin dans l’onglet ouvert, sous le nom « Drawing » suivi de la date et de l’heure |
| **Import** | montre une image de l’ordinateur ou du téléphone sur l’afficheur, ramenée à sa taille, et la garde |
| **Export** | télécharge le dessin en PNG |
| un clic sur une image | la montre sur l’afficheur |
| la corbeille d’une image | la supprime |

Une image enregistrée pour une autre taille d’afficheur reste dans la liste, marquée « another size » : elle ne peut
que se supprimer.

## Depuis Home Assistant

L’extension paint donne à Home Assistant deux services et deux entités :

| | Ce qu’il fait |
|---|---|
| service `paint_show` | montre une image gardée sur l’afficheur, par son nom, et passe au mode `paint` |
| service `paint_clear` | efface le dessin, et passe au mode `paint` |
| bouton **Clear drawing** | efface le dessin |
| capteur **Paint images** | le nombre d’images gardées sur l’afficheur |

Une automatisation peut ainsi montrer un dessin préparé à l’avance : voir [Les services](../home-assistant/services#le-dessin).

## Dans la carte de Home Assistant

La carte dessine l’afficheur avec son propre code, mais elle ne peut pas deviner un dessin. Avec l’option `relay:`,
l’add-on Cast lui apporte le dessin de l’afficheur, et la carte le montre. Sans relais, elle affiche à la place
« paint, drawn from the display’s web page ». Voir [La carte](../home-assistant/card).
