# Les effets de Megazillo

Tous les effets de [Megazillo](/fr/user/projects/megazillo), un par un : ce qu’on voit, son image, et ce qui le
règle.

Megazillo a 105 effets, tirés de 46 types d’effets : un même type donne plusieurs effets avec des options différentes.
Entre parenthèses, les options de chacun dans le YAML.

::: info Les images sont des extraits
Les animations de cette page ne montrent pas tout. Chacune est coupée à quelques secondes, certaines réunissent
plusieurs moments, et les effets ont trop de variantes (lieux, styles, couleurs, tirages au hasard) pour les montrer
toutes. Elles peuvent aussi avoir moins d’images par seconde que l’afficheur, qui en dessine 30, pour que la page reste
légère : sur l’afficheur, le mouvement est plus fluide.
:::

## Le feu

Des flammes poussées par le vent, avec des étincelles (type `fire`). Les trois effets diffèrent par la taille des
carrés qui dessinent le feu.

**`fire`** : des carrés de 2 × 2 pixels.

![L’effet fire](/media/megazillo/effects/fire.webp)

**`fire_fine`** (`block: 1`) : un carré par pixel, pour des flammes plus fines.

![L’effet fire_fine](/media/megazillo/effects/fire-fine.webp)

**`fire_coarse`** (`block: 4`) : de gros carrés de 4 × 4 pixels.

![L’effet fire_coarse](/media/megazillo/effects/fire-coarse.webp)

## Les bulles

**`bubbles`** : des bulles de cinq tailles montent d’un fond de sable, entre des algues, et éclatent à la surface,
d’où descendent des rayons de lumière.

![L’effet bubbles](/media/megazillo/effects/bubbles.webp)

## L’aquarium

Une promenade sous l’eau (type `aquarium`). La caméra glisse le long d’un monde qui boucle en 85 secondes : un récif
éclairé, avec ses coraux, ses poissons jaunes, son anémone et son poisson-clown ; une pente d’algues ; puis les
abysses, avec leurs méduses, un crabe et un coffre d’où sortent des bulles.

**`aquarium`** : la promenade seule.

![L’effet aquarium](/media/megazillo/effects/aquarium.webp)

**`aquarium_full`** (`depth: true`, `inhabitants: true`, `life: true`) : un premier plan sombre passe devant, avec des
rayons de lumière ; une épave, une baudroie, des anguilles de jardin et un banc de poissons argentés s’ajoutent, et
une tortue de mer passe toutes les 45 secondes.

![L’effet aquarium_full](/media/megazillo/effects/aquarium-full.webp)

## Le village sous la neige

**`snow`** : un village d’hiver au clair de lune, sous des flocons poussés par un vent lent. Le traîneau du père Noël
traverse le ciel toutes les 26 secondes environ.

![L’effet snow](/media/megazillo/effects/snow.webp)

## Les cristaux de neige

**`crystals`** : vingt-deux cristaux à six branches tournent et se balancent en tombant, devant une neige fine, sur un
ciel bleu nuit. Un éclat s’allume parfois en leur cœur.

![L’effet crystals](/media/megazillo/effects/crystals.webp)

## La pluie de caractères

Des colonnes vertes qui tombent, chacune à sa vitesse (type `matrix`).

**`matrix`** : des caractères à tête blanche, dont la traînée verte s’éteint peu à peu.

![L’effet matrix](/media/megazillo/effects/matrix.webp)

**`matrix_origin`** (`style: origin`) : l’effet d’origine de la Zillominee, agrandi : des traits qui tombent sur un
fond vert sombre, les plus longs plus vite que les autres.

![L’effet matrix_origin](/media/megazillo/effects/matrix-origin.webp)

## Les sapins de Noël

**`trees`** : cinq sapins dans la neige, la nuit, avec leurs cadeaux et une étoile qui brille sur le plus grand. Leurs
ampoules changent d’animation toutes les 8 secondes : elles scintillent, se poursuivent, ou passent d’une couleur à
l’autre par vagues.

![L’effet trees](/media/megazillo/effects/trees.webp)

## Les extraterrestres

**`aliens`** : sur une planète violette, sous une géante à anneaux, des créatures bondissent, marchent ou flottent.
Toutes les 26 secondes environ, une soucoupe passe et balaie le sol de son rayon.

![L’effet aliens](/media/megazillo/effects/aliens.webp)

## L’aurore boréale

**`aurora`** : un rideau vert dont les rayons finissent en violet, et un autre plus pâle au-dessus, sur des montagnes
enneigées et des pins. Le tout se reflète dans un lac qui ondule.

![L’effet aurora](/media/megazillo/effects/aurora.webp)

## L’hyperespace

Un vol à travers les étoiles (type `warp`). Toutes les 14 secondes, un saut dans l’hyperespace les étire en traînées
et teinte la vue de bleu.

**`warp`** : avec un tableau de bord : un viseur, la vitesse et le cap.

![L’effet warp](/media/megazillo/effects/warp.webp)

**`hyperspace`** (`hud: false`) : les étoiles seules, un peu plus nombreuses.

![L’effet hyperspace](/media/megazillo/effects/hyperspace.webp)

**`warp_tunnel`** (`hud: false`, `tunnel: true`) : pendant le saut, des anneaux défilent autour des étoiles.

![L’effet warp_tunnel](/media/megazillo/effects/warp-tunnel.webp)

**`warp_rainbow`** (`hud: false`, `colors: true`) : pendant le saut, chaque traînée prend la couleur de sa direction.

![L’effet warp_rainbow](/media/megazillo/effects/warp-rainbow.webp)

**`warp_ludicrous`** (`ludicrous: tour`) : un autre saut, toutes les 23 secondes, qui continue après la vitesse de la
lumière. À la vitesse ridicule, les traînées prennent des couleurs ; à la vitesse absurde, elles tissent un écossais, et
le vaisseau file dans un tunnel de tissu. Puis il freine, s’arrête net et repart. Un autre écossais à chaque saut, quatre
à tour de rôle. L’afficheur montre le nom de chaque vitesse (en anglais), le facteur de vitesse et sa jauge.

![L’effet warp_ludicrous](/media/megazillo/effects/warp-ludicrous.webp)

## Le coucher de soleil

Un soleil rayé, dans le style des années 80, sous un ciel qui va du violet à l’orange (type `sunset`).

**`sunset`** : le soleil derrière deux chaînes de montagnes, et une grille magenta qui avance vers vous.

![L’effet sunset](/media/megazillo/effects/sunset.webp)

**`sunset_cycle`** (`cycle: true`) : le soleil descend derrière l’horizon et se relève, en 90 secondes ; entre les
deux, il fait nuit.

![L’effet sunset_cycle](/media/megazillo/effects/sunset-cycle.webp)

**`sunset_city`** (`background: city`) : une ville à la place des montagnes, avec des fenêtres qui s’allument et
s’éteignent.

![L’effet sunset_city](/media/megazillo/effects/sunset-city.webp)

**`sunset_sea`** (`foreground: sea`) : la mer à la place de la grille, avec le reflet du soleil.

![L’effet sunset_sea](/media/megazillo/effects/sunset-sea.webp)

**`sunset_all`** (`cycle: true`, `background: city`, `foreground: sea`) : les trois à la fois : la ville, la mer, et
le soleil qui se couche et se relève.

![L’effet sunset_all](/media/megazillo/effects/sunset-all.webp)

## Le plasma

Des formes de couleur qui se déforment lentement (type `plasma`).

**`plasma`** : le plasma classique, des vagues aux couleurs de l’arc-en-ciel.

![L’effet plasma](/media/megazillo/effects/plasma.webp)

**`plasma_lava`** (`style: lava`) : une lampe à lave : treize gouttes de cire montent, descendent et se rejoignent.

![L’effet plasma_lava](/media/megazillo/effects/plasma-lava.webp)

**`plasma_neon`** (`style: neon`) : seulement les contours, en lignes de néon du magenta au bleu.

![L’effet plasma_neon](/media/megazillo/effects/plasma-neon.webp)

## Les billes

**`marbles`** : des billes de verre roulent sur un feutre vert quand on penche l’afficheur, se cognent et rebondissent
sur les bords. Une tape sur le cadre les fait sauter. Il faut la capability [motion](/fr/user/capabilities/motion).
Sur l’image, l’afficheur est penché à droite, puis à gauche, couché à plat et tourné en rond, redressé, puis tapoté.

![L’effet marbles](/media/megazillo/effects/marbles.webp)

## Le casse-brique

Un casse-brique qui joue tout seul (type `bricks`). Un nouveau mur tombe en place toutes les 45 secondes ; il est
toujours fini à temps, avec l’aide de balles en plus, d’une raquette plus large, d’une balle de feu ou de lasers.

**`bricks`** : une raquette en bas, et quatre murs à tour de rôle.

![L’effet bricks](/media/megazillo/effects/bricks.webp)

**`bricks_duel`** (`style: duel`) : deux raquettes sur les côtés, le mur entre elles ; le score de chacune s’affiche
derrière le jeu.

![L’effet bricks_duel](/media/megazillo/effects/bricks-duel.webp)

**`bricks_pictures`** (`style: pictures`) : le mur est une image en petites briques, des cœurs ou des chats par
exemple.

![L’effet bricks_pictures](/media/megazillo/effects/bricks-pictures.webp)

## Le jeu de la vie

Le jeu de la vie de Conway : des cellules naissent et meurent selon le nombre de leurs voisines (type `life`). Toutes
les 22 secondes, un anneau de lumière efface le plateau et un autre commence.

**`life`** : des colonies de cinq couleurs grandissent, se rencontrent et se prennent du terrain.

![L’effet life](/media/megazillo/effects/life.webp)

**`life_mandala`** (`style: mandala`) : un kaléidoscope, dont les couleurs partent du centre.

![L’effet life_mandala](/media/megazillo/effects/life-mandala.webp)

**`life_machines`** (`style: machines`) : les motifs célèbres, en quatre scènes à tour de rôle : deux canons à
planeurs, le mot ZILLO qui se dissout, une flotte de vaisseaux, des pulsars percutés par des planeurs.

![L’effet life_machines](/media/megazillo/effects/life-machines.webp)

## Le jeu de plateforme

**`plumber`** : un jeu de plateforme qui joue tout seul : un nouveau niveau toutes les 48 secondes, toujours gagné,
dans quatre mondes à tour de rôle (jour, grotte, forêt et château).

![L’effet plumber](/media/megazillo/effects/plumber.webp)

## Le champ de roches

Un vaisseau seul au milieu des roches, qui joue tout seul (type `meteors`) : il vise, esquive, et saute ailleurs quand
il est coincé. Une roche touchée se casse en plus petites, et deux soucoupes traversent chaque vague. Une nouvelle
vague arrive toutes les 45 secondes ; un anneau de lumière balaie ce qui reste de la précédente.

**`meteors`** : de simples traits de lumière, comme sur les premiers écrans d’arcade.

![L’effet meteors](/media/megazillo/effects/meteors.webp)

**`meteors_neon`** (`style: neon`) : des tubes de couleur sur une grille, que chaque explosion déforme.

![L’effet meteors_neon](/media/megazillo/effects/meteors-neon.webp)

**`meteors_relief`** (`style: relief`) : des roches à cratères qui tournent dans la lumière, des boules de feu, et une
planète derrière.

![L’effet meteors_relief](/media/megazillo/effects/meteors-relief.webp)

**`meteors_deep`** (`style: deep`) : le même dessin dans un monde plus grand que l’écran, qui suit le vaisseau ; un
radar montre le reste.

![L’effet meteors_deep](/media/megazillo/effects/meteors-deep.webp)

## Le jeu de tir

Un jeu de tir à défilement horizontal, qui joue tout seul (type `shooter`) : un nouveau raid toutes les 48 secondes,
dans quatre mondes à tour de rôle (une ceinture de roches, une ruche, les nuages et une fonderie). Le vaisseau se fraie
un chemin à travers les vagues, ramasse de nouvelles armes, puis affronte le boss du monde, qu’un dernier rayon abat
toujours.

**`shooter`** : des sprites ombrés dans des mondes peints.

![L’effet shooter](/media/megazillo/effects/shooter.webp)

**`shooter_shadows`** (`style: shadows`) : le même jeu en silhouettes sombres sur un ciel lumineux.

![L’effet shooter_shadows](/media/megazillo/effects/shooter-shadows.webp)

## Les trains

Des trains vus de l’extérieur, qui traversent un paysage (type `train`). La caméra glisse le long des voitures et
revient ; des ponts, des villes et des gares défilent, la journée passe en quatre minutes, du matin à la nuit, et le
temps change. Chaque train a son paysage ; l’option `landscape` fait passer n’importe lequel dans un autre.

**`train`** : les six trains à tour de rôle, 40 secondes chacun. Une falaise qui passe tout près cache le changement.

![L’effet train](/media/megazillo/effects/train.webp)

**`train_steam`** (`style: steam`) : une locomotive à vapeur et ses voitures, le long des champs, d’un village, de la
mer et d’une forêt.

![L’effet train_steam](/media/megazillo/effects/train-steam.webp)

**`train_bullet`** (`style: bullet`) : un train à grande vitesse parmi les rizières, le thé et les cerisiers, au pied
d’un volcan.

![L’effet train_bullet](/media/megazillo/effects/train-bullet.webp)

**`train_freight`** (`style: freight`) : deux locomotives diesel et une longue file de wagons dans les grandes plaines,
avec un orage de temps en temps.

![L’effet train_freight](/media/megazillo/effects/train-freight.webp)

**`train_night`** (`style: night`) : un express dans la neige, sous des aurores boréales.

![L’effet train_night](/media/megazillo/effects/train-night.webp)

**`train_frontier`** (`style: frontier`) : une vieille locomotive et ses voitures en bois dans un désert rouge.

![L’effet train_frontier](/media/megazillo/effects/train-frontier.webp)

**`train_metro`** (`style: metro`) : une ligne aérienne dans une ville pleine d’enseignes au néon, sous la pluie,
toujours de nuit.

![L’effet train_metro](/media/megazillo/effects/train-metro.webp)

## Les poseurs de bombes

Quatre joueurs dans un labyrinthe, qui jouent tout seuls (type `bombers`) : une nouvelle manche toutes les 49 secondes,
dans quatre arènes à tour de rôle (un jardin, la glace, une usine et une plage). Ils cassent des caisses avec leurs
bombes, ramassent ce qu’elles cachent (une flamme plus longue, une bombe de plus, des bottes plus rapides), se piègent
et fuient les flammes. Chaque joueur a deux cœurs. La ligne du haut est le temps qui reste : au bout de 24 secondes, des
blocs tombent en spirale et ferment le labyrinthe, et chaque manche finit avec un gagnant.

**`bombers`** : le labyrinthe en plein jour.

![L’effet bombers](/media/megazillo/effects/bombers.webp)

**`bombers_dark`** (`style: dark`) : les mêmes manches dans un labyrinthe obscur, éclairé par les lampes des joueurs, les
mèches et les flammes.

![L’effet bombers_dark](/media/megazillo/effects/bombers-dark.webp)

## Les économiseurs d’écran

Six économiseurs d’écran des années 90, sur un vieux tube (type `screensavers`). Le seul effet de la liste,
`screensavers`, les joue tous, 45 secondes chacun, dans un nouvel ordre à chaque tour ; entre deux, l’image se réduit à
une ligne puis à un point, comme quand on éteignait le poste, et se rouvre sur le suivant. Une option en retire un, ou
reste sur un seul (`style`).

**`pipes`** (les tuyaux) : des tuyaux qui poussent en tous sens, tournent au hasard et remplissent l’espace.

![L’effet screensavers, économiseur pipes](/media/megazillo/effects/screensavers-pipes.webp)

**`flying`** (les objets volants) : des téléviseurs ailés, des beignets et des tranches de pain grillé qui traversent la nuit.

![L’effet screensavers, économiseur flying](/media/megazillo/effects/screensavers-flying.webp)

**`lines`** (les lignes) : deux formes dont les coins rebondissent sur les bords, suivies de leurs échos.

![L’effet screensavers, économiseur lines](/media/megazillo/effects/screensavers-lines.webp)

**`logo`** (le logo) : un logo qui rebondit et change de couleur à chaque bord. Tout le monde espère le voir toucher un coin : il
le fait, une fois à chacun de ses passages, avec un feu d’artifice.

![L’effet screensavers, économiseur logo](/media/megazillo/effects/screensavers-logo.webp)

**`maze`** (le labyrinthe) : une marche dans un labyrinthe de briques vu de l’intérieur, jusqu’à la sortie, une porte de lumière
atteinte juste avant la fin.

![L’effet screensavers, économiseur maze](/media/megazillo/effects/screensavers-maze.webp)

**`skyline`** (la ville) : une ville la nuit dessinée par ses seules fenêtres, qui s’allument une à une, puis s’éteignent.

![L’effet screensavers, économiseur skyline](/media/megazillo/effects/screensavers-skyline.webp)

## La machine à billes

Une machine que des billes traversent, une toutes les 1,3 seconde (type `marble_run`) : un ascenseur, un looping, puis
une bascule qui les répartit. À gauche, un zigzag et quatre lames de métal qui s’allument quand une bille rebondit
dessus ; à droite, un saut à travers un anneau, puis une grande roue et sa cloche, ou un bol où la bille tourne jusqu’au
trou. Une gouttière les ramène toutes à l’ascenseur.

**`marble_run`** : la machine entière, en bois et en acier devant un mur de briques.

![L’effet marble_run](/media/megazillo/effects/marble-run.webp)

**`marble_run_neon`** (`neon: true`) : la même machine en traits de lumière dans le noir, une traînée derrière chaque
bille.

![L’effet marble_run_neon](/media/megazillo/effects/marble-run-neon.webp)

**`marble_run_close_up`** (`style: close_up`) : la machine deux fois plus grande, un jouet en plein air. L’afficheur suit
une bille de l’ascenseur au bout de la gouttière, puis une autre, qui prend un autre chemin.

![L’effet marble_run_close_up](/media/megazillo/effects/marble-run-close-up.webp)

## Le feu d’artifice

Un feu d’artifice, un autre toutes les 45 secondes (type `fireworks`) : des fusées une par une, puis par deux, puis
au-dessus de trois fontaines, une salve, et cinq saules dorés pour finir. Il y a quatorze sortes de fusées, dont des
pivoines, des anneaux, des cœurs, des étoiles, des spirales et des sourires.

**`fireworks`** : au-dessus d’une ville la nuit, avec sa tour à horloge et sa grande roue ; les fusées éclairent les
toits, et la rivière reflète le ciel.

![L’effet fireworks](/media/megazillo/effects/fireworks.webp)

**`fireworks_new_year`** (`new_year: true`) : chaque feu s’ouvre sur un compte à rebours en étincelles pendant que
l’horloge arrive à minuit, puis HAPPY NEW YEAR s’écrit dans le ciel.

![L’effet fireworks_new_year](/media/megazillo/effects/fireworks-new-year.webp)

**`fireworks_close_up`** (`close_up: true`) : sans la ville, des fusées presque deux fois plus grandes, qui dépassent
des bords, aux traînées plus longues.

![L’effet fireworks_close_up](/media/megazillo/effects/fireworks-close-up.webp)

## La course

Une course sur route vue de derrière, qui se joue toute seule (type `racer`) : des virages, des côtes et d’autres
véhicules à doubler. La vitesse est en haut à droite ; en haut à gauche, les secondes qui restent dans l’étape, ou notre
place dans la course.

**`racer`** : une voiture décapotable, sur une route de bord de mer avec des palmiers, dans un désert rouge, dans une
ville la nuit, puis en montagne. Une étape dure 45 secondes, et un tunnel mène d’un endroit au suivant.

![L’effet racer](/media/megazillo/effects/racer.webp)

**`racer_motorbike`** (`vehicle: motorbike`) : la même route à moto, avec un pilote qui se penche dans les virages.

![L’effet racer_motorbike](/media/megazillo/effects/racer-motorbike.webp)

**`racer_formula`** (`vehicle: formula`) : un grand prix sur son propre circuit : cinq feux rouges, un départ en fond de
grille, sept voitures à doubler une par une, puis le drapeau à damier.

![L’effet racer_formula](/media/megazillo/effects/racer-formula.webp)

## Le chercheur d’or

Un jeu d’échelles qui se joue tout seul (type `gold_runner`) : le coureur ramasse tout l’or d’un niveau, grimpe, avance
suspendu à des barres, et creuse dans les briques des trous où tombent les gardes. Une brique repousse au bout de cinq
secondes, et un garde encore dans le trou est perdu, puis revient par le haut. Une fois tout l’or ramassé, une
échelle mène dehors, par le haut. Chaque niveau est gagné, en 25 secondes environ, puis vient le suivant.

**`gold_runner`** : le niveau entier, dans quatre mondes à tour de rôle : une mine, un temple, un glacier et un château.
Le nom du niveau est en bas à gauche, l’or ramassé en bas à droite.

![L’effet gold_runner](/media/megazillo/effects/gold-runner.webp)

**`gold_runner_close_up`** (`close_up: true`) : les mêmes niveaux deux fois plus grands ; l’image suit le coureur.

**`gold_runner_retro`** (`style: retro`) : les mêmes niveaux en aplats de couleur sur fond noir, comme sur un ordinateur
familial des années 80, avec une ligne de score en bas.

![L’effet gold_runner_retro](/media/megazillo/effects/gold-runner-retro.webp)

## Les motos de lumière

Un jeu de murs qui se joue tout seul (type `lightbikes`) : quatre pilotes, cyan, orange, rose et vert, laissent chacun
un mur de lumière derrière eux. Qui touche un mur est éliminé, et son mur se consume ; le dernier en course gagne.
Quand une manche se prolonge, les bords de l’arène passent au rouge, puis se referment. Une manche dure 25 secondes, le
nom du vainqueur compris, et chaque couleur gagne aussi souvent que les autres.

**`lightbikes`** : l’arène entière, vue du dessus.

![L’effet lightbikes](/media/megazillo/effects/lightbikes.webp)

**`lightbikes_arena`** (`style: arena`) : les mêmes manches en perspective, depuis les tribunes. En haut à gauche, les
pilotes encore en course.

![L’effet lightbikes_arena](/media/megazillo/effects/lightbikes-arena.webp)

**`lightbikes_behind`** (`style: behind`) : la caméra suit l’un des quatre pilotes de derrière, passe à un autre quand
il est éliminé, puis tourne autour du vainqueur. Le plan de l’arène est en haut à droite.

![L’effet lightbikes_behind](/media/megazillo/effects/lightbikes-behind.webp)

## Le lièvre

Une course contre la montre qui se joue toute seule (type `speedster`) : un lièvre turquoise à l’écharpe orange file
par monts et par vaux, dans des loopings et sur des ressorts. Il prend les anneaux d’or au passage, rebondit sur des
machines et libère l’oiseau que chacune enferme, puis franchit le portique. Une nouvelle course part toutes les
45 secondes, dans quatre zones à tour de rôle : une prairie, un canyon, un port la nuit et un glacier.

**`speedster`** : un grand lièvre ; les loopings sont plus hauts que l’afficheur, et la caméra en fait le tour avec
lui. En haut, les anneaux et le temps.

**`speedster_course`** (`style: course`) : un lièvre plus petit, avec les loopings entiers à l’écran et plus de chemin
devant lui.

![Les effets speedster et speedster_course, dans les quatre zones](/media/megazillo/effects/speedster.webp)

**`speedster_pipe`** (`style: pipe`) : le lièvre vu de derrière, dans un demi-tube qui serpente à travers les quatre
mêmes zones. Il passe d’un bord à l’autre pour prendre les 144 anneaux, et reste loin des bombes.

![L’effet speedster_pipe, dans les quatre zones](/media/megazillo/effects/speedster-pipe.webp)

## Le duel de blocs

Deux animaux qui s’affrontent aux blocs qui tombent, tout seuls (type `blocks`) : un renard, une chouette, une
grenouille ou un panda, une nouvelle partie toutes les 44 secondes. Une ligne pleine disparaît ; deux lignes ou plus
d’un coup envoient des lignes grises en face, qui montent par le bas. Qui n’a plus de place a perdu. Quand une partie
se prolonge, tout s’accélère. Les animaux, le style des blocs et le décor sont tirés au hasard à chaque partie, et
chaque côté gagne aussi souvent que l’autre.

**`blocks`** : quatre styles de blocs (pierres précieuses, néons, bonbons, cubes de bois) et quatre décors (une grotte
de cristaux, une ville la nuit, des collines de crème, une chambre d’enfant), tirés chacun de son côté.

![L’effet blocks](/media/megazillo/effects/blocks.webp)

## Le soldat et les démons

Un soldat seul contre des démons, vu par ses yeux, qui joue tout seul (type `demons`), une nouvelle carte toutes les
45 secondes. Des salles de toutes les hauteurs, avec des piliers, des bassins, des caisses et des marches, mènent à une
cour à ciel ouvert où attend un seigneur cornu ; derrière lui, le portail, puis le score. En chemin, le soldat trouve une
trousse de soins, des cartouches et une armure, et à chaque fois une autre arme. Les barils explosent avec les démons
qui sont à côté.

**`demons`** : quatre lieux à tour de rôle, une base lunaire, une citadelle, une fonderie et un enfer. Sous la vue, une
barre montre les cartouches, la vie, le visage du soldat, qui regarde où il tourne, son armure et les démons tués.

![L’effet demons](/media/megazillo/effects/demons.webp)

## Les petits bolides

Quatre petits bolides dans la maison et autour, vus de dessus, qui courent tout seuls (type `tiny_racers`), une nouvelle
course toutes les 45 secondes. L’image suit le premier ; celui qui se laisse distancer et sort de l’image est éliminé,
et le dernier encore en course marque un point. Tous les quatre repartent alors de là, et trois points font gagner la
course. En chemin, ils glissent dans les virages, partent en tête-à-queue sur ce qui est renversé sur la piste et
sautent sur un tremplin.

**`tiny_racers`** : huit lieux à tour de rôle. Chacun a ses véhicules, sa piste et les objets posés autour. Les points
des quatre pilotes sont dans le coin.

Des voitures courent sur la table du petit déjeuner, sur le bureau, sur l’établi et sur le billard :

![L’effet tiny_racers, les voitures](/media/megazillo/effects/tiny-racers-cars.webp)

Des bateaux, dans la baignoire et sur la mare :

![L’effet tiny_racers, les bateaux](/media/megazillo/effects/tiny-racers-boats.webp)

Des avions, dans la chambre et au-dessus du jardin :

![L’effet tiny_racers, les avions](/media/megazillo/effects/tiny-racers-planes.webp)

## Le labyrinthe aux miettes

Un héros affamé dans un labyrinthe, qui joue tout seul (type `muncher`). Il mange toutes les miettes pendant que quatre
poursuivants le chassent, chacun à sa façon. Quatre grosses miettes renversent la chasse : pendant cinq secondes, les
poursuivants ont peur et ralentissent, et c’est le héros qui les attrape, pour deux fois plus de points à chaque fois.
Celui qui est attrapé rentre chez lui, deux yeux dans une bulle, puis ressort. Un tunnel relie les deux côtés du
labyrinthe, et le héros a trois vies. Il gagne presque toujours, dans un autre labyrinthe à chaque fois ; environ une partie
sur huit est perdue, quand il ne restait presque plus rien à manger. Puis la chasse passe en grand, et le niveau suivant
commence, toutes les 55 secondes.

**`muncher`** : quatre mondes à tour de rôle, chacun avec son héros et ses poursuivants. Un hamster fuit des chats entre
les haies d’un jardin, un poisson-globe des requins dans le corail, une citrouille des fantômes dans un manoir sombre,
où la lumière la suit, et un robot des drones entre les tubes de lumière d’une usine. Les vies sont à gauche, les
miettes mangées à droite.

![L’effet muncher](/media/megazillo/effects/muncher.webp)

**`muncher_retro`** (`style: retro`) : les mêmes niveaux en traits fins et en aplats de couleur sur fond noir.

![L’effet muncher_retro](/media/megazillo/effects/muncher-retro.webp)

## L’artillerie

Deux équipes de trois taupes qui se tirent dessus sur une île, et qui jouent toutes seules (type `artillery`). Quand
vient son tour, une taupe fait quelques pas, vise en tenant compte du vent, puis tire une roquette, une grenade qui
rebondit ou un obus qui s’ouvre en cinq pendant sa chute. Une fois par bataille, chaque équipe peut aussi appeler un
bombardier. Chaque explosion creuse un trou dans l’île et projette ceux qui sont tout près ; un baril touché explose à
son tour, et qui tombe à la mer est perdu. La dernière équipe debout gagne, puis vient une autre île, toutes les 55
secondes.

**`artillery`** : l’île entière, dans quatre endroits à tour de rôle : une prairie, un canyon, la neige et la lune, où
tout tombe plus lentement. Les points de chaque taupe sont au-dessus de sa tête, ceux des deux équipes en haut, avec le
vent entre les deux.

![L’effet artillery](/media/megazillo/effects/artillery.webp)

**`artillery_close_up`** (`close_up: true`) : les mêmes batailles deux fois plus grandes ; l’image va de la taupe qui
tire à son projectile, puis à ce qu’il touche.

## La traversée

Des animaux qui traversent tout seuls des routes, des voies ferrées et des rivières, de gauche à droite (type
`crossing`) : une grenouille, un lapin, une poule, un hérisson et un canard. Chacun attend un trou entre les voitures,
fait attention aux signaux des trains, et monte sur ce qui flotte pour passer l’eau. Personne n’est blessé : qui se fait
bousculer s’envole, dans une volée d’étoiles ou une gerbe d’eau, puis repart du début. Quand tous sont arrivés, à
droite, une autre traversée commence, toutes les 30 secondes.

**`crossing`** : quatre endroits à tour de rôle, avec dans chacun d’autres véhicules et d’autres choses qui flottent :
la campagne, ses tracteurs, ses rondins et ses nénuphars ; la ville la nuit, ses taxis, ses péniches et ses
réverbères ; la jungle, ses pistes et ses crocodiles, qui ne mordent personne ; la neige, ses chasse-neige et ses
plaques de glace. De un à dix animaux traversent, un autre nombre à chaque fois ; un animal seul traverse deux fois. En
haut à droite, un point par traversée à faire prend la couleur de l’animal une fois qu’elle est faite.

![L’effet crossing](/media/megazillo/effects/crossing.webp)

## Le donjon

Quatre aventuriers dans un donjon, vu par leurs yeux, qui jouent tout seuls (type `dungeon`), un nouveau niveau toutes
les 45 secondes. Ils avancent dans un labyrinthe à la lumière de leur lampe et des torches, ramassent de l’or et une
potion, attendent qu’une porte se lève, ouvrent un coffre et affrontent deux monstres coup par coup : l’épée, la boule
de feu, la flèche et la masse contre les griffes. Personne ne meurt, et chaque niveau finit par l’escalier qui descend
au suivant.

**`dungeon`** : quatre lieux à tour de rôle, chacun avec ses murs et ses monstres : une crypte, des égouts, un temple et
une forge. Les quatre visages sont dans les coins du bas, leur vie en dessous : l’un d’eux se lève quand il frappe et
rougit quand il est blessé. La carte, en haut à droite, se remplit en chemin, et une ligne de texte dit ce qui vient de
se passer. L’image ci-dessous va deux fois plus vite.

![L’effet dungeon](/media/megazillo/effects/dungeon.webp)

## L’orage

Un orage la nuit, sur une ville et en mer (type `storm`). Il pleut sans arrêt, et la foudre tombe plusieurs fois par
scène : tout s’illumine un instant, souvent avec un éclair à travers le ciel. Une autre scène toutes les 40 secondes,
avec d’autres lumières et d’autres couleurs.

**`storm`** : trois endroits à tour de rôle.

Derrière une fenêtre (`place: window`), la ville est floue, et chaque goutte qui coule sur la vitre en porte une petite
image, nette et à l’envers ; sur le rebord, une tasse fume, et un chat tourne la tête pour suivre les gouttes.

![L’effet storm, derrière une fenêtre](/media/megazillo/effects/storm-window.webp)

Dans la rue (`place: street`), des passants marchent sous leur parapluie devant les boutiques, des voitures passent, de
temps en temps un bus, et la chaussée mouillée montre tout une deuxième fois, enseignes au néon comprises.

![L’effet storm, dans la rue](/media/megazillo/effects/storm-street.webp)

En mer (`place: sea`), un phare fait tourner son faisceau dans la pluie, et un petit bateau suit les vagues.

![L’effet storm, en mer](/media/megazillo/effects/storm-sea.webp)

## Les vumètres

Le son de la pièce, sur la façade d’un vieil appareil hi-fi (type `vu_meter`). Il faut la capability
[mic](/fr/user/capabilities/mic). Sur les deux images, le son est inventé : des battements de plus en plus forts, puis
le silence.

**`vu_meter`** : deux cadrans et leurs aiguilles. Celle de gauche suit le niveau, et elle a du poids : un son soudain la
lance un peu au-delà de sa marque. Celle de droite garde la crête, la tient un moment, puis revient lentement. Quand
c’est fort, une lampe rouge s’allume dans le coin du cadran de droite ; après trois secondes de silence, l’éclairage des
cadrans baisse. La finition est tirée au sort au départ : crème, bleue, verte ou nuit.

![L’effet vu_meter](/media/megazillo/effects/vu-meter.webp)

**`vu_meter_cassette`** (`style: cassette`) : une platine cassette. Deux barres de lumière suivent le son, et ses
dernières secondes défilent en dessous. Les bobines tournent, la bande passe de l’une à l’autre et le compteur avance ;
après trois secondes de silence, la bande s’arrête, et repart au premier son. La cassette est l’une des quatre, tirée au
sort au départ.

![L’effet vu_meter_cassette](/media/megazillo/effects/vu-meter-cassette.webp)

## Les démos

Ce que les ordinateurs montraient autrefois pour épater (type `demo`) : de petites scènes où il n’y a rien à gagner,
faites pour être regardées. Un chapitre dure 10 secondes ; un éclair blanc, et le suivant commence. Le premier est
tiré au sort au départ ; une fois tous passés, ils reviennent dans d’autres couleurs.

**`demo`** : l’ordinateur familial, huit chapitres à tour de rôle. Des barres de cuivre montent et descendent autour du
nom en chrome, au-dessus des mots qui défilent ; de grandes lettres ondulent sur l’eau, qui les reflète ; quatre
carreaux tournent et zooment ; trois solides tournent au-dessus d’un miroir ; une balle à damier rebondit dans une pièce
de lignes ; des perles brillantes dansent ; un ruban plein de trous se tord ; deux jeux de cercles se croisent. L’option
`text` change les mots qui défilent : des capitales (les minuscules le deviennent), des chiffres et `. , : ! ? - '`,
avec `*` pour une étoile, `<` pour un cœur et `@` pour un visage ; tout autre signe, une lettre accentuée aussi, laisse
un blanc. L’image montre les barres de cuivre.

![L’effet demo](/media/megazillo/effects/demo.webp)

**`demo_pc`** (`style: pc`) : le PC, quelques années plus tard, cinq chapitres à tour de rôle. Un tunnel de briques dont
le fond bouge ; un vol au-dessus de montagnes et de lacs ; un nœud de métal poli ; le nom sur une plaque de métal, sous
deux lampes qui passent ; un nuage de points qui va d’une forme à la suivante. L’image montre les deux derniers, deux
fois plus vite.

![L’effet demo_pc](/media/megazillo/effects/demo-pc.webp)

## Le sauvetage

Vingt gnomes qui rentrent chez eux tout seuls, à travers une grotte à trois étages (type `rescue`). Ils tombent un par
un d’une trappe, marchent droit devant eux et font demi-tour devant les murs. Là où le chemin est coupé, le premier
arrivé se met au travail : il construit un pont au-dessus de l’eau, creuse un tunnel dans un mur, un puits ou une rampe
vers l’étage du dessous, ou pose une bombe. Pour un pont ou une bombe, un autre retient la troupe en attendant. Tout le
monde rentre, et une autre grotte arrive toutes les 57 secondes.

**`rescue`** : quatre endroits à tour de rôle. En haut à droite, le nombre de gnomes rentrés ; quatre coins encadrent
celui qui travaille, ou celui qui est en tête.

- `place: mine` : une vieille mine, ses étais en bois, ses lampes qui vacillent, une pierre précieuse çà et là dans la
  roche ;
- `place: garden` : sous un jardin, le premier étage à l’air libre, sous les nuages ; en dessous, des racines pendent
  dans la terre ;
- `place: ice` : des grottes de glace, couvertes de neige, où la glace scintille ;
- `place: works` : un mécanisme d’horloge, des plaques et des rivets, des roues qui tournent au fond, une eau verte qui
  bout.

L’image passe d’un endroit à l’autre, deux fois plus vite.

![L’effet rescue, ses quatre endroits](/media/megazillo/effects/rescue.webp)

## Le bassin aux carpes

Un bassin vu du dessus (type `koi`). Des carpes aux robes de toutes les couleurs nagent au-dessus des galets, leur ombre
posée sur le fond. Toutes les 43 secondes, des miettes tombent sur l’eau : toutes les carpes viennent, tournent autour
jusqu’à la dernière, puis repartent chacune de son côté.

**`koi`** : une journée entière en 86 secondes. La brume de l’aube se lève, le soleil traverse l’eau, le soir se dore,
puis la nuit tombe, et la brume revient. Chaque jour a une autre saison, dont le nom s’affiche dans la brume. Au
printemps, des pétales flottent sur l’eau. En été, les nénuphars sont en fleur, une libellule passe et une averse tombe.
En automne, des feuilles rouges et jaunes dérivent. En hiver, la glace et la neige couvrent les bords, et il neige.

Le jour (`style: day` pour y rester), l’eau est claire, et les vagues jettent des lignes de lumière sur les galets.

![L’effet koi, le jour](/media/megazillo/effects/koi-day.webp)

La nuit (`style: night` pour y rester, avec des carpes moins nombreuses et plus grandes), trois lanternes dérivent et
éclairent ce qui nage près d’elles, la lune se montre dans l’eau, et des lucioles passent au-dessus.

![L’effet koi, la nuit](/media/megazillo/effects/koi-night.webp)

## Le Système solaire

Le Soleil et ses planètes, Pluton comprise (type `orrery`). Chacun est un globe qui tourne à la lumière du Soleil, avec
son sol ou ses nuages à lui. Les tailles et les distances sont resserrées pour tenir sur l’afficheur ; les chiffres
écrits sont les vrais.

**`orrery`** : un voyage d’astre en astre, 16,5 secondes chacun. Le système entier tourne, vu de loin, puis la vue
plonge vers le Soleil ou une planète, jusqu’à voir de près son globe et ses lunes. Son nom s’affiche avec trois
chiffres : pour une planète, son année, son jour et le temps que met la lumière du Soleil pour y arriver. Puis la vue
revient au système entier, et repart vers l’astre suivant.

![L’effet orrery, le voyage vers Saturne, puis vers Jupiter](/media/megazillo/effects/orrery.webp)

**`orrery_orbit`** (`style: orbit`) : une sonde vole bas autour d’un monde qui remplit le bas de l’afficheur,
14 secondes chacun : les planètes, Pluton et la Lune. Le Soleil se lève, le sol défile, puis la nuit tombe. Sur la
Terre, les continents passent sous les nuages, et les villes s’allument dans le noir.

![L’effet orrery, en orbite basse autour de la Terre](/media/megazillo/effects/orrery-orbit.webp)

## La cavale

Une ville vue du ciel, et une voiture en fuite dans ses rues (type `getaway`). Les immeubles penchent quand la vue passe
au-dessus d’eux, les voitures s’arrêtent au feu rouge, des gens marchent sur les trottoirs. Toutes les 50 secondes, une
autre voiture dans un autre quartier : le centre et ses tours, la banlieue et ses jardins, ou le port et ses conteneurs.
Personne n’est blessé : les gens s’écartent, et les voitures heurtées sont seulement poussées.

**`getaway`** : de jour. Un bipeur donne la mission, quelqu’un monte dans une voiture garée et démarre. Quand l’alarme
sonne, les étoiles montent en haut de l’afficheur, d’une à quatre : jusqu’à quatre voitures de police la suivent, puis un
hélicoptère. Le plus souvent, un barrage ferme une rue, et la voiture saute par-dessus. La flèche jaune montre où est
l’atelier de peinture : la voiture y entre, la police passe tout droit, et elle ressort d’une autre couleur.

![L’effet getaway, l’hélicoptère et le barrage](/media/megazillo/effects/getaway.webp)

**`getaway_night`** (`time: night`) : les mêmes missions la nuit, sous les réverbères. Les phares éclairent devant les
voitures, des fenêtres et des enseignes sont allumées, le rouge et le bleu de la police balaient les murs, et
l’hélicoptère suit la voiture de son projecteur.

**`getaway_dynamic`** (`time: cycling`, `zoom_level: dynamic`) : plus la voiture va vite, plus la vue est haute. Elle est
tout près de la voiture quand quelqu’un y monte, et montre plusieurs pâtés de maisons à pleine vitesse. Une journée
entière passe en deux missions : la nuit tombe à la fin de la première, et le jour revient à la fin de la seconde.

![L’effet getaway_dynamic, la vue qui monte avec la vitesse](/media/megazillo/effects/getaway-dynamic.webp)

## Le manche de guitare

Des notes de cinq couleurs descendent le manche d’une guitare, pendant qu’un groupe joue sur sa scène (type
`fretboard`). Chaque couleur a son anneau : la note est jouée quand elle le traverse, sur le temps, et une flamme
jaillit ; pour une note longue, la flamme reste. L’effet joue tout seul, sans aucun son ; de temps en temps, il rate une
note. Toutes les 50 secondes, un autre morceau sur une autre scène : un club, une grande salle ou un festival.

Chaque note rapporte des points, jusqu’à quatre fois plus après une longue série sans faute, et l’aiguille montre si le
public est content. Une fois par morceau, le temps d’un refrain, le manche devient bleu et les points comptent double.
Le morceau se termine par son résultat : d’une à cinq étoiles, la part des notes jouées et la plus longue série.

**`fretboard`** : le manche est au milieu, en perspective, et les notes viennent vers nous. La personne qui chante et
celle qui joue de la guitare sont à sa gauche, la batterie et la basse à sa droite. Tant que le manche est bleu, du feu
jaillit de la scène.

![L’effet fretboard, le manche en perspective](/media/megazillo/effects/fretboard.webp)

**`fretboard_horizontal`** (`orientation: horizontal`) : le manche est couché le long de l’afficheur, et les notes
arrivent par la droite. Tout le groupe joue au-dessus.

![L’effet fretboard_horizontal, le manche le long de l’afficheur](/media/megazillo/effects/fretboard-horizontal.webp)

## La salle de guerre

La fin du monde, de l’alerte au champignon, dans trois styles (type `war_room`). Elle change un peu à chaque fois : les
chemins des missiles, ou la ville. L’effet ne fait aucun son.

**`war_room`** : suivie depuis une salle de guerre, sur un écran vert au phosphore, en 42 secondes. D’abord l’alerte :
un radar se remplit, pendant que DEFCON passe de 5 à 1. Puis les lancements : un premier missile, bientôt beaucoup
d’autres, au-dessus de la carte du monde, avec le compte des impacts. Enfin l’explosion : un éclair, un champignon, et
GAME OVER.

![L’effet war_room : l’alerte, les missiles au-dessus du monde, le champignon](/media/megazillo/effects/war-room.webp)

**`war_room_cinema`** (`style: cinema`) : en couleur, comme au cinéma, en 43,5 secondes. Une alerte rouge et son compte à
rebours, un missile qui quitte son pas de tir de nuit, puis sa chute sur une ville : l’éclair, l’onde de choc qui abat
les immeubles, le champignon qui roule et refroidit, et la cendre.

![L’effet war_room_cinema : le compte à rebours, le lancement, l’explosion au-dessus de la ville](/media/megazillo/effects/war-room-cinema.webp)

**`war_room_archive`** (`style: archive`) : le même lancement et la même chute sur une vieille pellicule brune, avec son
grain, ses rayures et ses poussières, après l’amorce qui compte de 5 à 1, en 34,5 secondes.

![L’effet war_room_archive : l’amorce de la pellicule, le lancement, le champignon](/media/megazillo/effects/war-room-archive.webp)

## Les canards

Des canards de dessin animé, dans cinq styles, chacun avec son petit monde (type `ducks`). Ils portent l’un de dix
costumes, du chapeau de pirate à la casquette à hélice, et ce qu’ils disent s’affiche dans une bulle. L’effet ne fait
aucun son.

**`ducks`** : une mère et ses canetons nagent en file, pendant que la journée passe sur la mare, du soleil à la lune.
Toutes les 10 secondes, il se passe quelque chose : ils répondent à leur mère un par un, ils plongent l’un après
l’autre, le dernier s’endort et doit rattraper la file, une libellule les fait sauter, ou la mère remonte avec un
poisson.

![L’effet ducks : une cane et ses canetons sur la mare, le jour et au coucher du soleil](/media/megazillo/effects/ducks.webp)

**`ducks_bath`** (`style: bath`) : des canards de bain déguisés sur les vagues d’une baignoire, dans la mousse et les
bulles. Toutes les 13 secondes, une grande vague les soulève tous.

![L’effet ducks_bath : des canards de bain sur les vagues d’une baignoire, des bulles, une grande vague](/media/megazillo/effects/ducks-bath.webp)

**`ducks_dance`** (`style: dance`) : une troupe qui danse en rythme, sous une boule à facettes, sur un sol qui s’allume.
Sept pas de danse à tour de rôle et, de temps en temps, une ola qui court d’un bout à l’autre de la ligne.

![L’effet ducks_dance : des canards qui dansent en ligne sous une boule à facettes](/media/megazillo/effects/ducks-dance.webp)

**`ducks_squadron`** (`style: squadron`) : des canards volent en formation au-dessus des champs et des fermes, pendant
que la journée passe. Toutes les 12 secondes, il se passe quelque chose : un appel, des loopings l’un après l’autre, un
canard fatigué qui tombe et revient sous trois ballons, ou un nuage qui leur laisse sa laine sur le dos.

![L’effet ducks_squadron : des canards en formation au-dessus des champs, des loopings, un canard sous trois ballons](/media/megazillo/effects/ducks-squadron.webp)

**`ducks_popart`** (`style: popart`) : de grands portraits comme des sérigraphies, qui parlent à tour de rôle, les yeux
tournés vers celui qui parle. Les encres changent toutes les 5,6 secondes et, de temps en temps, ils crient tous
ensemble.

![L’effet ducks_popart : quatre portraits de canards aux encres vives, qui parlent à tour de rôle](/media/megazillo/effects/ducks-popart.webp)

## Les lamas

Des lamas broutent dans un pré au pied des Andes, dans trois styles de dessin (type `llamas`). Ils lèvent la tête, remuent
une oreille et font quelques pas ; quand sa mère se retourne, le bébé fait trois fois le tour d’elle au galop. Toutes les
32 secondes environ, un autre lama arrive, et le troupeau le regarde. Il traverse au galop au premier plan, et une fois
sur deux il tombe : le nez au sol, les fesses en l’air, il glisse dans un nuage de fumée, se relève, se secoue et repart.
Ou bien il vient tout près de la vitre, de profil, rumine, tourne la tête vers vous, couche les oreilles et crache un jet
d’eau, qui dégouline sur la vitre jusqu’au passage d’un essuie-glace ; de temps en temps, il fait seulement une bulle de
chewing-gum.

Les robes sont tirées au hasard : blanche, crème, brune, rousse, grise, noire, tachetée ou de deux couleurs, et parfois
une robe rare : un bonnet et une couverture incas, une piñata en papier coloré qui sème ses bonbons, un lama fraîchement
tondu, un autre avec la frange sur les yeux.

**`llamas`** : en pixel art, avec des contours sombres et trois tons.

![L’effet llamas : une chute dans la fumée, puis un jet d’eau sur la vitre](/media/megazillo/effects/llamas.webp)

**`llamas_wool`** (`style: wool`) : en volumes doux, avec des boucles dans la laine.

![L’effet llamas_wool : le galop, puis la tête qui tourne et crache](/media/megazillo/effects/llamas-wool.webp)

**`llamas_weaving`** (`style: weaving`) : toute la scène tissée dans une couverture andine, sous un coucher de soleil.

![L’effet llamas_weaving : une chute, puis la tête et son jet d’eau, en fils de laine](/media/megazillo/effects/llamas-weaving.webp)

## La plage

La détente au bord de la mer, en trois scènes (type `beach`). Environ une fois par minute, Nessie, le monstre du loch
Ness, passe, ralentit, puis s’en va. Elle change à chaque fois : un béret écossais, son bébé avec elle, des lunettes de
soleil et une bouée, ou rien du tout.

**`beach`** : une crique, où une journée passe en trois minutes, du soleil de l’après-midi à la nuit près du feu. Les
vagues montent sur le sable et le laissent mouillé, des dauphins sautent, un crabe file. Un lama fait la sieste dans un
hamac entre deux palmiers, et soulève ses lunettes de soleil quand Nessie passe.

![L’effet beach : une crique en fin de journée, un lama dans un hamac, Nessie au large](/media/megazillo/effects/beach.webp)

**`beach_sky`** (`scene: sky`) : la plage vue du ciel, avec ses parasols, la houle qui arrive et un lama endormi dans
une bouée. Nessie est d’abord une longue ombre sous le lagon, puis elle fait surface devant la plage.

![L’effet beach_sky : un lagon et des parasols vus du ciel, Nessie qui fait surface devant la plage](/media/megazillo/effects/beach-sky.webp)

**`beach_waterline`** (`scene: waterline`) : à moitié dans l’eau. Au-dessus, une île et un lama sur un flamant rose
gonflable ; en dessous, des coraux, des poissons et un coffre qui laisse échapper des bulles. Ici, on voit Nessie
entière, de la tête aux nageoires.

![L’effet beach_waterline : un lama sur un flamant rose gonflable, des coraux sous l’eau, Nessie vue en entier](/media/megazillo/effects/beach-waterline.webp)

## Les options des types

Toutes les options sont facultatives. `speed` règle l’allure de tout l’effet : de `0.25` (quatre fois plus lent) à `4`
(quatre fois plus rapide), `1` par défaut, sauf mention contraire.

| Type | Options |
|---|---|
| `aliens` | `speed` |
| `aquarium` | `depth` : un plan de devant qui passe, des rayons de lumière doux, les poissons qui battent de la queue ; `inhabitants` : une épave, une baudroie, des anguilles de jardin, des éponges et des oursins ; `life` : un deuxième poisson-clown, un banc argenté, une tortue de mer (toutes à `false` par défaut, elles se combinent librement) ; `speed` |
| `artillery` | `close_up` : deux fois plus grand, en suivant les tirs (`false` par défaut) ; `place` : `tour` (les quatre endroits à tour de rôle, par défaut) ou celui où rester, dans les deux vues : `meadow` (la prairie), `canyon` (le canyon), `snow` (la neige) ou `moon` (la lune) ; `hud` : les points et le vent (`true` par défaut ; sans eux, le nom de l’endroit et celui du vainqueur restent) ; `speed` (à `1`, une nouvelle bataille toutes les 55 s) |
| `aurora` | `speed` |
| `beach` | `scene` : `cove` (une journée au bord de la mer en trois minutes, par défaut), `sky` (vue du ciel) ou `waterline` (à moitié dans l’eau) ; `speed` (à `1`, Nessie passe environ une fois par minute) |
| `blocks` | `blocks` : le style des blocs, `random` (un autre à chaque partie, par défaut), `gems` (pierres précieuses), `neon` (néons), `candy` (bonbons) ou `wood` (bois) ; `scene` : le décor, `random` (un autre à chaque partie, par défaut), `gems` (la grotte), `neon` (la ville la nuit), `candy` (les collines de crème) ou `wood` (la chambre d’enfant) ; les deux se combinent librement ; `speed` (à `1`, une nouvelle partie toutes les 44 s) |
| `bombers` | `style` : `classic` (en plein jour, par défaut) ou `dark` (éclairé par les lampes, les mèches et les flammes) ; `arena` : `tour` (les quatre arènes à tour de rôle, par défaut), ou celle où rester : `garden` (jardin), `ice` (glace), `factory` (usine) ou `beach` (plage) ; `speed` (à `1`, une nouvelle manche toutes les 49 s) |
| `bricks` | `style` : `classic` (une raquette en bas, par défaut), `duel` (deux raquettes sur les côtés, le mur entre elles, les briques de chacune comptées) ou `pictures` (le mur est une image en petites briques) ; `speed` (à `1`, un nouveau mur toutes les 45 s) |
| `bubbles` | `speed` |
| `crossing` | `animals` : combien d’animaux traversent, `random` (un autre nombre à chaque fois, par défaut) ou de `1` à `10` ; `place` : `tour` (les quatre endroits à tour de rôle, par défaut) ou celui où rester : `country` (la campagne), `city` (la ville), `jungle` (la jungle) ou `winter` (la neige) ; `hud` : les points des traversées faites (`true` par défaut ; sans eux, le nom de l’endroit et les mots de la fin restent) ; `speed` (à `1`, une nouvelle traversée toutes les 30 s) |
| `crystals` | `speed` |
| `demo` | `style` : `home` (l’ordinateur familial, par défaut) ou `pc` ; `chapter` : `tour` (les chapitres du style à tour de rôle, par défaut) ou celui où rester : `copper` (les barres de cuivre), `scroller` (les lettres qui ondulent), `rotozoom` (les carreaux), `solids` (les solides), `ball` (la balle), `beads` (les perles), `twister` (le ruban) ou `circles` (les cercles) avec `home`, `tunnel` (le tunnel), `land` (le vol), `knot` (le nœud), `bump` (la plaque) ou `dots` (les points) avec `pc` (la configuration refuse un chapitre de l’autre style) ; `text` : les mots qui défilent dans `copper` et `scroller`, 255 caractères au plus (un message d’accueil par défaut) : une quarantaine passe pendant un chapitre, les suivants quand il revient ; `speed` (à `1`, un nouveau chapitre toutes les 10 s) |
| `demons` | `place` : `tour` (les quatre lieux à tour de rôle, par défaut) ou celui où rester : `base` (la base lunaire), `citadel` (la citadelle), `foundry` (la fonderie) ou `inferno` (l’enfer) ; `hud` : la barre sous la vue (`true` par défaut ; sans elle, la vue prend toute la hauteur, et seuls restent l’arme, le nom du lieu et le score à la fin) ; `speed` (à `1`, une nouvelle carte toutes les 45 s) |
| `ducks` | `style` : `pond` (une mère et ses canetons, par défaut), `bath` (la baignoire), `dance` (la troupe), `squadron` (en formation dans le ciel) ou `popart` (les portraits) ; `ducks` : combien, de `2` à `9`, `6` par défaut (les canetons de la mare ; 7 au plus dans la danse ; de 2 à 6 portraits) ; `plumage` : `mixed` (mélangés, par défaut) ou celui de tous : `yellow` (jaune), `white` (blanc), `mallard` (colvert), `pink` (rose) ou `blue` (bleu) (pas avec `popart`) ; `costume` : `random` (chacun le sien, par défaut), `none` (aucun), ou celui de tous : `party` (chapeau de fête), `crown` (couronne), `top_hat` (haut-de-forme), `pirate`, `cap` (casquette), `propeller` (casquette à hélice), `viking`, `santa` (bonnet de Noël), `bow` (nœud) ou `shades` (lunettes noires) ; `time` : `cycling` (une journée en 96 s, par défaut), `day` (le jour), `sunset` (le coucher du soleil) ou `night` (la nuit) (`pond` et `squadron` seulement) ; `quack` : ce qu’ils disent, `quack` (par défaut), `coin` (en français) ou `none` (rien) ; `gags` : ce qui leur arrive de temps en temps (`true` par défaut) ; `bubbles` : de `0` à `30`, `14` par défaut (`bath` seulement) ; `speed`. La configuration refuse une option que le style n’a pas |
| `dungeon` | `place` : `tour` (les quatre lieux à tour de rôle, par défaut) ou celui où rester : `crypt` (la crypte), `sewers` (les égouts), `temple` (le temple) ou `forge` (la forge) ; `hud` : les quatre visages et leur vie, la carte et la ligne de texte (`true` par défaut ; sans eux, le nom du lieu reste, et pendant un combat le nom du monstre, sa force et les chiffres des coups) ; `speed` (à `1`, un nouveau niveau toutes les 45 s) |
| `fire` | `block` : la taille des cellules du feu, `1`, `2` (par défaut) ou `4` pixels ; `speed` : `2` au plus (un feu plus rapide calcule plus de pas par image) |
| `fireworks` | `new_year` : un compte à rebours et des vœux en étincelles au début de chaque feu ; `close_up` : sans la ville, des fusées presque deux fois plus grandes (les deux `false` par défaut, ils se combinent librement) ; `speed` (à `1`, un nouveau feu toutes les 45 s) |
| `fretboard` | `orientation` : `vertical` (le manche en perspective, le groupe des deux côtés, par défaut) ou `horizontal` (le manche le long de l’afficheur, le groupe au-dessus) ; `stage` : `tour` (les trois scènes à tour de rôle, par défaut) ou celle où rester : `club` (le club), `arena` (la grande salle) ou `festival` (le festival) ; `hud` : le score, le multiplicateur, la série et l’aiguille (`true` par défaut ; sans eux, le titre du morceau, le décompte et le résultat restent) ; `speed` (à `1`, un autre morceau toutes les 50 s) |
| `getaway` | `time` : `day` (le jour, par défaut), `night` (la nuit) ou `cycling` (une journée entière en deux missions) ; `zoom_level` : de `0.5` (vu de plus haut, plus de ville et plus de voitures) à `1.5`, `1` par défaut, ou `dynamic` (plus la voiture va vite, plus la vue est haute) ; `district` : `tour` (les trois quartiers à tour de rôle, par défaut) ou celui où rester : `downtown` (le centre), `suburbs` (la banlieue) ou `harbour` (le port) ; `hud` : les étoiles, l’argent et le bipeur (`true` par défaut ; sans eux, la flèche et les grands mots restent) ; `speed` (à `1`, une autre mission toutes les 50 s) |
| `gold_runner` | `style` : `modern` (un monde peint pour chaque niveau, par défaut) ou `retro` (des aplats de couleur sur fond noir) ; `close_up` : deux fois plus grand, en suivant le coureur, dans les deux styles (`false` par défaut) ; `world` : `tour` (les quatre mondes à tour de rôle, par défaut) ou celui où rester : `mine` (la mine), `temple` (le temple), `ice` (le glacier) ou `castle` (le château) ; `hud` : le compteur d’or et le petit nom du niveau, ou la ligne de score de `retro` (`true` par défaut) ; `false` garde les grands mots qui ouvrent et ferment un niveau en `modern` ; `speed` (à `1`, un nouveau niveau toutes les 25 s environ) |
| `koi` | `style` : `cycling` (une journée entière, de l’aube à la nuit, par défaut), `day` (toujours le jour) ou `night` (toujours la nuit) ; `season` : `tour` (les quatre saisons à tour de rôle, par défaut) ou celle où rester : `spring` (le printemps), `summer` (l’été), `autumn` (l’automne) ou `winter` (l’hiver) ; `rain` : l’averse de l’été (`true` par défaut) ; `hud` : le nom de la saison quand elle commence (`true` par défaut) ; `speed` (à `1`, une journée dure 86 s ; avec `day` ou `night`, une autre saison toutes les 43 s) |
| `life` | `style` : `colonies` (cinq couleurs qui grandissent, se rencontrent et se prennent du terrain, par défaut), `mandala` (un kaléidoscope) ou `machines` (les motifs célèbres, quatre scènes à tour de rôle) ; `speed` : `2` au plus (à `1`, un nouveau plateau toutes les 22 s) |
| `lightbikes` | `style` : `above` (l’arène entière vue du dessus, par défaut), `arena` (en perspective, depuis les tribunes) ou `behind` (derrière l’un des pilotes) ; `speed` (à `1`, une nouvelle manche toutes les 25 s) |
| `llamas` | `style` : `pixel` (des contours et trois tons, par défaut), `wool` (des volumes doux) ou `weaving` (une couverture andine) ; `speed` |
| `marble_run` | `style` : `workshop` (la machine entière, par défaut) ou `close_up` (deux fois plus grande, en suivant une bille, puis une autre) ; `neon` : des traits de lumière dans le noir et des traînées derrière les billes, dans les deux styles (`false` par défaut) ; `speed` (à `1`, une bille toutes les 1,3 s) |
| `marbles` | `count` : le nombre de billes, de `4` à `80` (`34` par défaut) ; pas de `speed` ; exige la capability [motion](/fr/user/capabilities/motion) |
| `matrix` | `style` : `megazillo` (la pluie de glyphes de Megazillo, par défaut) ou `origin` (l’effet d’origine de la Zillominee, des traits qui tombent sur un fond vert sombre) ; `speed` |
| `meteors` | `style` : `arcade` (de simples traits de lumière, par défaut), `neon` (des tubes de couleur sur une grille qui se déforme), `relief` (des roches en relief, une planète derrière) ou `deep` (l’écran suit le vaisseau, avec un radar) ; `ships` : `1` (par défaut) ou `2`, chacun avec son score ; `hud` : le score et les vaisseaux restants (`true` par défaut) ; `speed` (à `1`, une nouvelle vague toutes les 45 s) |
| `muncher` | `style` : `modern` (des haies, du corail, de la pierre ou des tubes de lumière, par défaut) ou `retro` (des traits fins sur fond noir) ; `world` : `tour` (les quatre mondes à tour de rôle, par défaut) ou celui où rester, dans les deux styles : `garden` (le jardin), `reef` (le récif), `manor` (le manoir) ou `factory` (l’usine) ; `hud` : les vies et la jauge des miettes (`true` par défaut ; sans elles, les grands mots et les points d’un poursuivant attrapé restent) ; `speed` (à `1`, un nouveau niveau toutes les 55 s) |
| `orrery` | `style` : `journey` (du système entier jusqu’à un astre, puis retour, par défaut) ou `orbit` (une sonde autour d’un monde qui remplit le bas de l’afficheur) ; `planet` : `tour` (chacun à tour de rôle, par défaut) ou celui où rester : `mercury` (Mercure), `venus` (Vénus), `earth` (la Terre), `mars` (Mars), `jupiter` (Jupiter), `saturn` (Saturne), `uranus` (Uranus), `neptune` (Neptune), `pluto` (Pluton), `sun` (le Soleil, avec `journey` seulement) ou `moon` (la Lune, avec `orbit` seulement) ; `hud` : les repères, les noms et les chiffres (`true` par défaut) ; `speed` (à `1`, un autre astre toutes les 16,5 s, ou un autre monde toutes les 14 s avec `orbit`) |
| `plasma` | `style` : `megazillo` (le plasma propre à Megazillo, par défaut), `lava` (une lampe à lave dans une grande cuve) ou `neon` (les lignes de niveau d’un plasma, en néon) ; `speed` |
| `plumber` | `world` : `tour` (les quatre mondes à tour de rôle, par défaut) ou celui où rester : `day` (jour), `cave` (grotte), `forest` (forêt) ou `castle` (château) ; `hud` : les pièces et le temps restant en haut (`true` par défaut) ; `speed` (à `1`, un nouveau niveau toutes les 48 s) |
| `racer` | `vehicle` : `car` (une voiture décapotable, par défaut), `motorbike` (une moto) ou `formula` (un grand prix) ; `style` : `tour` (les quatre endroits à tour de rôle, par défaut) ou celui où rester : `coast` (la côte), `desert` (le désert), `city` (la ville) ou `alps` (la montagne), sans effet avec `vehicle: formula`, qui a son propre circuit ; `hud` : le temps ou la place, la vitesse et le nom de l’étape (`true` par défaut) ; `speed` (à `1`, une nouvelle étape toutes les 45 s) |
| `rescue` | `place` : `tour` (les quatre endroits à tour de rôle, par défaut) ou celui où rester : `mine` (la mine), `garden` (le jardin), `ice` (la glace) ou `works` (l’horloge) ; `hud` : le nombre de gnomes rentrés et les coins autour de l’un d’eux (`true` par défaut ; sans eux, le nom de l’endroit et les mots de la fin restent) ; `speed` (à `1`, une nouvelle grotte toutes les 57 s) |
| `screensavers` | `style` : `tour` (les six à tour de rôle, par défaut) ou celui où rester : `pipes` (tuyaux), `flying` (objets volants), `lines` (lignes), `logo`, `maze` (labyrinthe) ou `skyline` (ville) ; `pipes`, `flying`, `lines`, `logo`, `maze`, `skyline` : `false` retire celui-là de la tournée (`true` par défaut ; il doit en rester au moins un) ; `shuffle` : un nouvel ordre à chaque tour (`true` par défaut), ou toujours l’ordre ci-dessus ; `duration` : les secondes de chacun, de `20` à `55` (`45` par défaut) ; `tube` : le vieux tube qui se ferme et se rouvre entre deux (`true` par défaut), ou une coupe franche ; `speed` |
| `shooter` | `style` : `console` (des sprites ombrés dans des mondes peints, par défaut) ou `shadows` (des silhouettes sombres sur un ciel lumineux) ; `world` : `tour` (les quatre mondes à tour de rôle, par défaut) ou celui où rester : `belt` (la ceinture de roches), `hive` (la ruche), `clouds` (les nuages) ou `foundry` (la fonderie) ; `hud` : le score, la charge du gros tir et la force du boss (`true` par défaut) ; `speed` (à `1`, un nouveau raid toutes les 48 s) |
| `snow` | `speed` |
| `speedster` | `style` : `run` (un grand lièvre, par défaut), `course` (un petit, avec les loopings entiers à l’écran) ou `pipe` (vu de derrière, dans un demi-tube) ; `zone` : `tour` (les quatre zones à tour de rôle, par défaut) ou celle où rester, dans les trois styles : `meadow` (la prairie), `canyon`, `neon` (le port la nuit) ou `glacier` ; `hud` : les anneaux et le temps, ou les anneaux seuls en `pipe` (`true` par défaut) ; `false` garde les grands mots qui ouvrent et ferment une course ; `speed` (à `1`, une nouvelle course toutes les 45 s) |
| `storm` | `place` : `tour` (les trois endroits à tour de rôle, par défaut) ou celui où rester : `window` (la fenêtre), `street` (la rue) ou `sea` (la mer) ; `cat` : le chat à la fenêtre et sa tasse (`true` par défaut) ; `speed` (à `1`, une nouvelle scène toutes les 40 s) |
| `sunset` | `cycle` : le soleil se couche et se relève en 90 s (`false` par défaut) ; `background` : `mountains` (par défaut) ou `city` ; `foreground` : `grid` (par défaut) ou `sea` (elles se combinent librement) ; `speed` |
| `sweep` | `speed` ; une barre de lumière, l’exemple du [guide développeur](/fr/dev/custom/component-effect) : dans le code, pas dans la liste des effets |
| `tiny_racers` | `place` : `tour` (les huit lieux à tour de rôle, par défaut) ou celui où rester : `breakfast` (la table du petit déjeuner), `desk` (le bureau), `workbench` (l’établi), `billiards` (le billard), `bath` (la baignoire), `pond` (la mare), `bedroom` (la chambre) ou `garden` (le jardin) ; `hud` : les points des quatre pilotes, dans le coin (`true` par défaut ; sans eux, le nom du lieu, le point qui vient d’être marqué et l’écran du vainqueur restent) ; `speed` (à `1`, une nouvelle course toutes les 45 s) |
| `train` | `style` : `tour` (les six trains à tour de rôle, par défaut), `steam` (vapeur), `bullet` (grande vitesse), `freight` (marchandises), `night` (express de nuit), `frontier` (Far West) ou `metro` (métro aérien) ; `landscape` : `own` (celui de chaque train, par défaut), ou celui que tous les trains traversent : `country` (la campagne), `bay` (la baie), `plains` (les plaines), `north` (le Nord), `desert` (le désert) ou `city` (la ville) ; `light` : `cycle` (une journée en 4 minutes, par défaut), `morning` (matin), `day` (jour), `evening` (soir) ou `night` (nuit ; la ville est toujours de nuit) ; `weather` : les pétales, la neige, la pluie et les orages (`true` par défaut) ; `speed` |
| `trees` | `speed` |
| `vu_meter` | `style` : `dials` (deux aiguilles, par défaut) ou `cassette` (une platine cassette) ; `finish` : `random` (tirée au sort au départ, par défaut), `cream` (crème), `blue` (bleue), `green` (verte) ou `night` (nuit) (des cadrans seulement : la configuration la refuse avec `style: cassette`) ; `speed` : l’allure des aiguilles, des barres et de la bande ; exige la capability [mic](/fr/user/capabilities/mic) |
| `war_room` | `style` : `phosphor` (l’écran vert, par défaut), `cinema` (en couleur) ou `archive` (une vieille pellicule brune) ; `speed` (à `1`, un tour toutes les 42 s, 43,5 s ou 34,5 s, selon le style) |
| `warp` | `hud` : le HUD de Megazillo (`true` par défaut) ; `tunnel` : des anneaux qui défilent pendant le saut ; `colors` : des traînées arc-en-ciel pendant le saut (`false` par défaut ; elles se combinent librement) ; `ludicrous` : un saut plus long, qui finit dans un tunnel de tissu écossais : `tour` (un autre écossais à chaque saut) ou celui à garder : `red` (rouge), `green` (vert), `blue` (bleu) ou `gold` (or) (sans elle, le saut habituel). Avec `ludicrous`, `hud` montre le nom des vitesses, le facteur de vitesse et sa jauge, et la configuration refuse `tunnel: true` et `colors: true` ; `speed` |

## Les choisir

Choisir les effets de l’afficheur, leur nom et leur ordre : [Les effets](/fr/user/customize/effects).
