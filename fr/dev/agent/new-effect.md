# Écrire un effet

Un effet est un type du mode `effects`, dessiné par un projet pour sa taille. Il tourne sur l’appareil, dans le
simulateur et dans le miroir de la carte, qui doivent dessiner **les mêmes pixels au même pas**. Le skill `new-effect`
mène son écriture, son portage, ou son accélération.

## Ce qu’on demande

```text
Un effet de neige pour Megazillo, avec du vent.
Porte l’effet aquarium de la Zillominee sur Megazillo.
Le feu rame sur Megazillo : accélère-le.
```

L’agent demande le projet (sa taille, sa puce), ce que l’effet montre, et s’il porte quelque chose d’existant. Il lit
les effets du projet : ce sont ses modèles.

## Les étapes

```text
maquettes ─► choix ─► C++ sur les kits ─► enregistrement, YAML ─► rapide, mesuré ─► tests, miroir ─► images, doc
```

### Des maquettes d’abord

Avant tout C++, l’agent écrit **une page HTML animée** : l’afficheur à sa taille et à son rendu LED, plusieurs
variantes côte à côte, avec pause, relance et vitesse. Il la sert sur votre machine et vous donne son adresse. Vous
choisissez une variante, ou un mélange qui devient des options d’un même type d’effet. Un second tour est normal.

Les maquettes restent hors de git, dans `projects/<nom>/docs/mockups/`, et chaque tour est noté dans
`projects/<nom>/docs/mockups.md`.

### Le C++

L’agent écrit la variante choisie sur les **kits de dessin** existants plutôt que d’en réinventer : le canevas, les
couleurs et les dessins en lettres (`drawing.h`) du socle, le kit `fx` (sinus entiers, sprites, tracés, le crayon du
pixel art, `cycles.h` pour les tirages), et les kits des projets (`kit.h` de la Zillominee, `palette.h` de Megazillo).
Il suit les règles du socle :

- le dessin dépend du temps donné, jamais d’une horloge à lui ;
- le hasard vient seulement du `Rng` reçu ;
- pas de `std::sin` ni de `std::cos` : les sinus du kit, pour que tous les processeurs donnent les mêmes pixels ;
- une mémoire courte : ce qui bouge se calcule depuis le temps écoulé et une graine, pour qu’un miroir arrivé en route
  rattrape l’appareil.

Puis il l’enregistre (`register_effect`) et l’ajoute au YAML du projet.

### Rapide sur l’ESP32

Chaque effet a un **budget de dessin** par pas de 33 ms : moins de 8 ms sur la Zillominee (ESP32), moins de 12 ms sur
Megazillo (ESP32-S3, dont les dalles prennent déjà 13,7 ms par image). L’agent lit la fiche du socle,
`components/zilloscope_fx/PERFORMANCE.md`, avant de concevoir l’effet, puis le mesure, du moins cher au plus réel :

| Étage | Où | Ce qu’il dit |
|---|---|---|
| 1. Banc natif | votre PC, `tools/bench_effects.py` | le classement des effets, et que les pixels n’ont pas changé |
| 2. Firmware de banc | une carte de test de la puce de l’afficheur, par USB | le temps réel du calcul sur la puce ; l’agent vous le propose |
| 3. L’appareil | l’afficheur, avec `effect_timing` | la boucle réelle ; seulement avec votre accord, puisqu’il faut flasher |

Une accélération ne doit changer **aucun pixel** : les témoins de pixels le vérifient. Une approximation qui en change
quelques-uns pour un gros gain se propose, mesurée, et ne se fait qu’avec votre accord.

### Tests, miroir, images

Le simulateur reconstruit, le miroir rejoué sans différence, le banc de test de la page pour les options. L’agent
tire ensuite l’illustration de l’effet et le décrit sur la page des effets du projet, dans les deux langues.

## Ce qu’il faut vérifier

- La maquette choisie et l’effet dans le simulateur se ressemblent : le C++ fait foi ensuite.
- Le temps mesuré tient dans le budget.
- Sur l’appareil, l’effet ne saccade pas.

Pour le faire à la main : [Un effet, pas à pas](/fr/dev/custom/component-effect),
[Rapide sur l’ESP32](/fr/dev/custom/component-performance), [Les effets](/fr/dev/architecture/effects).
