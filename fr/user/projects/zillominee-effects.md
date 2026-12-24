# Les effets de la Zillominee

Tous les effets de [la Zillominee](/fr/user/projects/zillominee), un par un : ce qu’on voit, son image, et ce qui
le règle.

La Zillominee a 27 effets, tirés de 12 types d’effets dessinés pour sa taille : un même type donne plusieurs effets
avec des options différentes. Entre parenthèses, les options de chacun dans le YAML.

Deux viennent de l’afficheur d’origine : `feu` et `matrice_origine`. Les autres sont nouveaux, souvent repris de
Megazillo et redessinés pour 35 × 25.

::: info Les images sont des extraits
Les animations de cette page ne montrent pas tout. Chacune est coupée à quelques secondes, certaines réunissent
plusieurs moments, et les effets ont trop de variantes (lieux, styles, couleurs, tirages au hasard) pour les montrer
toutes. Elles peuvent aussi avoir moins d’images par seconde que l’afficheur, qui en dessine 30, pour que la page reste
légère : sur l’afficheur, le mouvement est plus fluide.
:::

## Le feu

**`feu`** : le feu de l’afficheur d’origine, image pour image : des flammes rouges, jaunes et blanches (type `fire`).

![L’effet feu](/media/zillominee/effects/feu.webp)

## L’aquarium

**`aquarium`** (`speed: 1.5`) : une promenade sous l’eau, qui boucle en 50 secondes : un récif éclairé, avec ses
coraux, son anémone et son poisson-clown, une pente d’algues, puis les abysses, avec leurs méduses lumineuses, un
crabe et un coffre d’où sortent des bulles.

![L’effet aquarium](/media/zillominee/effects/aquarium.webp)

## Le sapin de Noël

**`sapin`** : un sapin illuminé dans la neige, la nuit, avec son étoile et trois cadeaux. Le traîneau du père Noël et
ses trois rennes, les sprites du firmware d’origine, traversent le ciel toutes les 18 secondes. Cet effet est propre à
la Zillominee.

![L’effet sapin](/media/zillominee/effects/sapin.webp)

## La neige

**`neige`** : cinq cristaux à six branches, de trois tailles, tournent et se balancent en tombant, devant une neige
fine, sur un ciel bleu nuit (type `snow`). Un éclat s’allume parfois en leur cœur.

![L’effet neige](/media/zillominee/effects/neige.webp)

## Les extraterrestres

**`aliens`** : la caméra se promène sur une planète violette, où des créatures bondissent, marchent ou flottent.
Toutes les 20 secondes, elle fait un détour pour voir une soucoupe éclairer le sol de son rayon.

![L’effet aliens](/media/zillominee/effects/aliens.webp)

## L’aurore boréale

**`aurora`** : un rideau vert dont les rayons finissent en violet, et un autre plus pâle au-dessus, sur tout l’écran,
avec des étoiles et une ligne de pins en bas.

![L’effet aurora](/media/zillominee/effects/aurora.webp)

## La pluie de caractères

Des colonnes vertes qui tombent, chacune à sa vitesse (type `matrix`).

**`matrice`** : une LED par caractère, une tête blanche et une traînée verte qui scintille.

![L’effet matrice](/media/zillominee/effects/matrice.webp)

**`matrice_glyphes`** (`style: glyphs`) : de vrais caractères, de 3 × 4 LED, qui changent dans la traînée.

![L’effet matrice_glyphes](/media/zillominee/effects/matrice-glyphes.webp)

**`matrice_origine`** (`style: origin`) : l’effet d’origine : des traits qui tombent sur un fond vert sombre.

![L’effet matrice_origine](/media/zillominee/effects/matrice-origine.webp)

## Le plasma

Des formes de couleur qui se déforment lentement (type `plasma`).

**`plasma`** : le plasma de Megazillo, des vagues aux couleurs de l’arc-en-ciel.

![L’effet plasma](/media/zillominee/effects/plasma.webp)

**`plasma_arc_en_ciel`** (`style: rainbow`) : le plasma classique, plus lent et plus doux.

![L’effet plasma_arc_en_ciel](/media/zillominee/effects/plasma-arc-en-ciel.webp)

**`plasma_lave`** (`style: lava`) : une lampe à lave : six gouttes de cire montent, descendent et se rejoignent dans
un verre rouge sombre.

![L’effet plasma_lave](/media/zillominee/effects/plasma-lave.webp)

**`plasma_neon`** (`style: neon`) : seulement les contours, en lignes de néon du magenta au cyan, sur fond noir.

![L’effet plasma_neon](/media/zillominee/effects/plasma-neon.webp)

## L’hyperespace

Un vol à travers les étoiles (type `warp`). Toutes les 14 secondes, un saut dans l’hyperespace les étire en traînées
et teinte la vue de bleu.

**`warp`** : avec un tableau de bord : un viseur au centre et la vitesse en bas à gauche.

![L’effet warp](/media/zillominee/effects/warp.webp)

**`hyperespace`** (`hud: false`) : les étoiles seules, un peu plus nombreuses.

![L’effet hyperespace](/media/zillominee/effects/hyperespace.webp)

**`warp_tunnel`** (`hud: false`, `tunnel: true`) : pendant le saut, des anneaux défilent, du bleu au violet.

![L’effet warp_tunnel](/media/zillominee/effects/warp-tunnel.webp)

**`warp_arc_en_ciel`** (`hud: false`, `colors: true`) : pendant le saut, chaque traînée prend la couleur de sa
direction.

![L’effet warp_arc_en_ciel](/media/zillominee/effects/warp-arc-en-ciel.webp)

## Le coucher de soleil

Un soleil rayé, dans le style des années 80, sous un ciel qui va du violet à l’orange (type `sunset`).

**`sunset`** : le soleil derrière deux chaînes de montagnes, et une grille magenta qui avance vers vous.

![L’effet sunset](/media/zillominee/effects/sunset.webp)

**`sunset_coucher`** (`cycle: true`) : le soleil descend derrière l’horizon et se relève, en 90 secondes ; entre les
deux, il fait nuit.

![L’effet sunset_coucher](/media/zillominee/effects/sunset-coucher.webp)

**`sunset_ville`** (`background: city`) : une ville à la place des montagnes, avec des fenêtres qui s’allument et
s’éteignent.

![L’effet sunset_ville](/media/zillominee/effects/sunset-ville.webp)

**`sunset_mer`** (`foreground: sea`) : la mer à la place de la grille, avec le reflet du soleil.

![L’effet sunset_mer](/media/zillominee/effects/sunset-mer.webp)

## Le casse-brique

Un casse-brique qui joue tout seul (type `bricks`). Un nouveau mur tombe en place toutes les 45 secondes ; il est
toujours fini à temps.

**`briques`** : une raquette en bas, et quatre murs à tour de rôle.

![L’effet briques](/media/zillominee/effects/briques.webp)

**`briques_duel`** (`style: duel`) : deux raquettes sur les côtés, le mur entre elles ; le score de chacune s’affiche
derrière le jeu.

![L’effet briques_duel](/media/zillominee/effects/briques-duel.webp)

**`briques_images`** (`style: pictures`) : le mur est une grande image, huit à tour de rôle : un cœur, un envahisseur,
un chat, un canard, un poisson, un fantôme, une fusée et un champignon.

![L’effet briques_images](/media/zillominee/effects/briques-images.webp)

## Le jeu de la vie

Le jeu de la vie de Conway : des cellules naissent et meurent selon le nombre de leurs voisines (type `life`). Toutes
les 15 secondes, un anneau de lumière efface le plateau et un autre commence.

**`vie`** : trois colonies de couleur grandissent, se rencontrent et se prennent du terrain.

![L’effet vie](/media/zillominee/effects/vie.webp)

**`vie_mandala`** (`style: mandala`) : une rosace, dont les couleurs partent du centre.

![L’effet vie_mandala](/media/zillominee/effects/vie-mandala.webp)

**`vie_machines`** (`style: machines`) : les motifs célèbres, en quatre scènes à tour de rôle : un canon à planeurs,
le mot ZILLO qui se dissout, une flotte de vaisseaux, un pulsar percuté par des planeurs.

![L’effet vie_machines](/media/zillominee/effects/vie-machines.webp)

## Les options des types

Toutes les options sont facultatives. `speed` règle l’allure de tout l’effet : de `0.25` (quatre fois plus lent) à `4`
(quatre fois plus rapide), `1` par défaut, sauf mention contraire.

| Type | Options |
|---|---|
| `aliens` | `speed` |
| `aquarium` | `speed` |
| `aurora` | `speed` |
| `bricks` | `style` : `classic` (une raquette en bas, par défaut), `duel` (deux raquettes sur les côtés, le mur entre elles, les briques de chacune comptées) ou `pictures` (le mur est une grande image) ; `speed` (à `1`, un nouveau mur toutes les 45 s) |
| `fire` | `speed` : une autre échelle, celle de l’afficheur d’origine, un nombre entier de `1` à `100` (`10` par défaut) |
| `life` | `style` : `colonies` (trois couleurs qui grandissent, se rencontrent et se prennent du terrain, par défaut), `mandala` (une rosace) ou `machines` (les motifs célèbres, quatre scènes à tour de rôle) ; `speed` (à `1`, un nouveau plateau toutes les 15 s) |
| `matrix` | `style` : `rain` (la pluie de Megazillo, une LED par caractère, par défaut), `glyphs` (ses glyphes, en 3 × 4 LED) ou `origin` (l’effet d’origine, des traits qui tombent sur un fond vert sombre) ; `speed` |
| `plasma` | `style` : `megazillo` (le plasma de Megazillo, par défaut), `rainbow` (un plasma plus lent et plus doux), `lava` (une lampe à lave) ou `neon` (les lignes de niveau d’un plasma, en néon) ; `speed` |
| `sapin` | `speed` |
| `snow` | `speed` |
| `sunset` | `cycle` : le soleil se couche et se relève en 90 s (`false` par défaut) ; `background` : `mountains` (par défaut) ou `city` ; `foreground` : `grid` (par défaut) ou `sea` (elles se combinent librement) ; `speed` |
| `warp` | `hud` : le HUD de Megazillo, réduit (`true` par défaut) ; `tunnel` : des anneaux qui défilent pendant le saut ; `colors` : des traînées arc-en-ciel pendant le saut (`false` par défaut ; elles se combinent librement) ; `speed` |

## Les choisir

Choisir les effets de l’afficheur, leur nom et leur ordre : [Les effets](/fr/user/customize/effects).
