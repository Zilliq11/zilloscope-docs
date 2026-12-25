# Pas et déterminisme

L’appareil, le simulateur et les miroirs dessinent **les mêmes pixels au même pas**, sans s’envoyer d’images. Tout
repose sur trois règles : un temps découpé en pas communs, un hasard qui ne vient que de générateurs amorcés pareil
partout, et des calculs qui donnent le même résultat sur tous les processeurs.

## Le pas

L’afficheur avance par **pas de 33 ms** (`kStepMs`, `types.h`), numérotés depuis l’epoch Unix : le pas d’une date est
`epoch_ms / 33`. Deux machines qui ont la même heure sont donc au même pas, sans se parler. Le numéro tient sur 32 bits
et repart à zéro tous les quatre ans et demi environ : les animations n’utilisent que des différences de pas, ce
retour à zéro ne se voit pas.

L’heure montrée pendant un pas est celle de son **début**, pas celle où il est calculé : un pas peut chevaucher une
seconde, et l’appareil et ses miroirs ne le calculent pas au même moment.

**Le pas n’est pas la boucle.** Le pas dure toujours 33 ms, partout. La boucle de l’appareil, elle, tourne en continu,
sans la pause de 16 ms qu’ESPHome fait d’habitude entre deux passages : à chaque passage, elle regarde si un nouveau
pas a commencé, et le dessine aussitôt. Un passage trop long qui en a manqué un le rejoue au suivant. Sans cette
boucle continue, un passage fini juste avant un pas dormait au-delà, et l’image arrivait jusqu’à 16 ms en retard.

## Le hasard

Chaque scène (le démarrage, l’attente, un effet, un mode) reçoit son propre générateur, un `Rng` (xorshift32,
`zilloscope_gfx/rng.h`), amorcé par la graine de la configuration, le nom de la scène et son pas de départ :

| Scène | Amorcée par |
|---|---|
| un effet, l’écran de démarrage ou d’attente | (graine, nom, pas de départ) : il garde un état, et un miroir le rejoue depuis son départ |
| un mode, les autres écrans | (graine, nom, pas) : ils ne gardent rien d’un pas à l’autre |

**Le hasard ne vient que de là** : jamais `rand()`, jamais l’heure de la machine. Le même tirage tombe donc au même
pas partout.

## Les calculs

Un même calcul en virgule flottante peut donner un résultat différent d’un processeur à l’autre. Le socle s’en garde :

- tout est compilé avec `-ffp-contract=off` (pas de multiplication-addition fusionnée par un compilateur et pas par
  l’autre) ;
- pas de `std::sin`, `std::cos` ni `std::exp` hors du socle : la **table de sinus** du kit `fx`
  (`fx::isin`, `fx::sin_phase`), ou une table écrite ;
- `fx::floor` à la place de `std::floor`, et dans les boucles internes `fx::sqrt` et `fx::divide` : exacts et sans
  appel de bibliothèque.

## Le miroir qui arrive en route

Un miroir qui s’ouvre au milieu d’un effet ne reçoit que son nom et son pas de départ. Il **rejoue** l’effet depuis
ce pas jusqu’au pas présent, puis le suit. Il ne rejoue que **la dernière minute** (`kMaxCatchUpSteps`, 1 820 pas) :

- un effet ne garde donc **aucun état plus ancien qu’une minute** : ce qui bouge se calcule depuis le temps écoulé et
  une graine tirée au départ, et un état qui s’accumule (des particules) se renouvelle ;
- le rattrapage s’étale sur plusieurs images du navigateur, pour ne pas le geler ; seul le pas atteint est montré.

`tests/join_test.cpp` vérifie qu’un miroir arrivé après 4 000 pas dessine la même chose que l’appareil.

## Le saut de temps

Quand l’heure change d’un coup (l’heure réglée, l’appareil bloqué un moment), le contrôleur ne rejoue pas les pas
manqués au-delà de la minute : il **décale** les scènes, pour qu’elles reprennent où elles en étaient. Le décalage
cumulé est publié dans l’état d’affichage (`shift`), et les miroirs l’appliquent de même.

## L’effet live

Un effet **live** dessine ce que capte l’afficheur (le mouvement, le son) : un miroir ne peut pas le calculer seul.
L’appareil envoie alors un **instantané** de l’état de l’effet, puis les valeurs captées à chaque pas ; le miroir
charge l’instantané et rejoue les pas suivants avec ces valeurs. Sans ce canal, le miroir montre une image d’attente
à la place. Le détail : [Les effets live dans les miroirs](/fr/dev/architecture/live-effects).

## Ce qui le vérifie

| Contrôle | Ce qu’il compare |
|---|---|
| les témoins de pixels (`tests/witness_test.cpp`) | les images d’un scénario de chaque projet à celles enregistrées |
| `simulator.py <nom> test mirror` | le simulateur et son miroir, pas à pas : `0 / N steps differ` |
| `tests/join_test.cpp` | un miroir arrivé en route |
| `tests/live_effects_test.cpp` | un effet live suivi depuis un instantané |

Les règles qui en découlent pour le code : [Les règles](/fr/dev/custom/component-rules).
