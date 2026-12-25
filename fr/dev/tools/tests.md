# Les tests

Tous les tests du dépôt, ce que chacun garantit, et comment lire un échec. Les garanties elles-mêmes :
[Les garanties](/fr/dev/architecture/guarantees) ; tester un composant pas à pas : [Tester](/fr/dev/custom/component-testing).

## Avec l’agent

```text
Lance les tests.
Lance les tests du miroir de Megazillo.
```

Les skills qui changent du code (`new-effect`, `new-icon`, `integration-deploy`) lancent `run_tests.py` dans leurs
étapes, et le skill `simulator` lance les tests du miroir. Un témoin de pixels ne se réenregistre
(`--record-witness`) que pour un changement de pixels voulu, dit dans le commit ; pour une optimisation qui change
des pixels, le skill `new-effect` demande d’abord votre accord.

## `run_tests.py`

```sh
python3 tools/run_tests.py [--strict] [--record-witness] [--sanitize]
```

Il lance, dans l’ordre :

| Suite | Ce qu’elle vérifie |
|---|---|
| les tests des outils (`tests/tools/`) | les scripts Python : options de l’add-on, tableaux de bord, tables recopiées du socle, `/setup`… |
| le registre (`tests/registry/`), avec le Python d’ESPHome | les déclarations des types et des extensions, les refus attendus |
| les icônes (`tests/icons/`), avec le Python d’ESPHome | les icônes du mode tiles : les règles du style, chaque GIF tel que le dessine son module de `tools/icons/` |
| les tests natifs (`tests/*.cpp`), construits dans `build/native/` | le contrôleur, le mode stream, l’E1.31, le canal web et ses fonctions, paint, le mode tiles, le kit de dessin, les règles du casse-brique (`brick_game_test.cpp` : chaque niveau fini à temps), le champ de roches (`rock_game_test.cpp` : chaque vague finie à temps, peu de vaisseaux perdus), le jeu de la vie (`life_test.cpp` : des motifs connus, les colonies, la lumière), les niveaux du jeu de plateforme (`plumber_level_test.cpp` : chacun peut être gagné), les raids du jeu de tir (`shooter_raid_test.cpp` : peu de vaisseaux perdus, un boss qui finit à temps), les trains (`train_ride_test.cpp` : n’importe lequel dans n’importe quel paysage, une image dessinée seule identique à celle qui a été jouée), les manches des poseurs de bombes (`bombers_round_test.cpp` : un gagnant, à temps, chaque couleur aussi souvent), les économiseurs d’écran (`screensavers_test.cpp` : chacun dessiné seul identique à celui qui a été joué, leur tour, le coin, la sortie du labyrinthe), la machine à billes (`marble_run_test.cpp` : aucune bille ne quitte son chemin ni n’en touche une autre), le feu d’artifice (`fireworks_show_test.cpp` : une image dessinée seule identique à celle qui a été jouée, aucun pas avec trop d’étincelles, chaque sorte de fusée), les étapes de la course (`racer_stage_test.cpp` : aucun véhicule ne touche jamais le nôtre, le grand prix toujours fini premier, une image dessinée seule identique à celle qui a été jouée), les parties du chercheur d’or (`gold_runner_test.cpp` : chacune gagnée à temps, personne dans une brique, un miroir arrivé en route montre la même chose), les manches des motos de lumière (`lightbikes_round_test.cpp` : un seul vainqueur, à temps, personne à travers un mur, chaque couleur aussi souvent, un miroir arrivé en route montre la même chose), les courses du lièvre (`speedster_run_test.cpp` : le portique franchi à temps, le lièvre jamais sous le sol ni bloqué en route, tous les anneaux du demi-tube et aucune bombe, une image dessinée seule identique à celle qui a été jouée), les parties de blocs (`blocks_game_test.cpp` : un seul vainqueur, à temps, aucune pièce par-dessus une autre, les lignes grises envoyées sont celles qui arrivent, chaque côté aussi souvent, une image dessinée seule identique à celle qui a été jouée), les parties du soldat (`demons_game_test.cpp` : chaque carte entière, le portail atteint à temps avec tous les démons morts, personne dans un mur, une image dessinée seule identique à celle qui a été jouée), les courses des petits bolides (`tiny_racers_test.cpp` : un seul vainqueur, à temps, personne hors de la piste, aucun objet posé dessus, chaque pilote aussi souvent, une image dessinée seule identique à celle qui a été jouée), les niveaux du labyrinthe aux miettes (`muncher_level_test.cpp` : chaque labyrinthe entier, sans cul-de-sac, toutes les miettes mangées à temps avec une vie de reste, ou, pour un niveau sur huit, la dernière vie perdue quand il reste peu à manger, personne à travers un mur, celui qui est attrapé rentre toujours chez lui, une image dessinée seule identique à celle qui a été jouée), le vol dans l’hyperespace (`warp_ludicrous_test.cpp` : le saut habituel identique à celui d’avant son option `ludicrous`, un vol qui ne recule jamais, des écossais entiers, une image dessinée seule identique à celle qui a été jouée), les batailles de l’artillerie (`artillery_battle_test.cpp` : un seul vainqueur, à temps, chaque équipe aussi souvent, personne dans le sol ni en l’air, des points qui ne font que baisser, aucun projectile sans fin, une image dessinée seule identique à celle qui a été jouée), les traversées de `crossing` (`crossing_round_test.cpp` : tous les animaux arrivés à temps, personne sous un véhicule ni dans l’eau, qui se fait bousculer repart du début, autant d’animaux que demandé, une image dessinée seule identique à celle qui a été jouée), les niveaux du donjon (`dungeon_plan_test.cpp` : un chemin jusqu’à l’escalier avec sa porte, son coffre et ses deux combats, à temps, personne à travers un mur ni une porte fermée, personne ne meurt, une image dessinée seule identique à celle qui a été jouée), l’orage (`storm_test.cpp` : la foudre à chaque scène, jamais plus d’éclairs que prévu, jamais deux enseignes identiques, les trois endroits à tour de rôle, une image dessinée seule identique à celle qui a été jouée), les vumètres (`vu_meter_test.cpp` : l’aiguille, la crête, l’éclairage et la bande, chacun dans son temps, aucun niveau sonore qui les casse, un miroir qui prend un instantané dessine les mêmes images), la démo de Megazillo (`demo_chapters_test.cpp` : chaque chapitre de ses deux styles à son tour, un chapitre gardé seul, n’importe quels mots ou aucun dans ses textes qui défilent, une image dessinée seule identique à celle qui a été jouée), les niveaux du sauvetage de Megazillo (`rescue_cave_test.cpp` : chaque gnome rentré à temps, personne dans la roche, en l’air ni dans l’eau, un travail donné une seule fois, chaque sorte de travail vue, une image dessinée seule identique à celle qui a été jouée), les journées du bassin aux carpes (`koi_pond_test.cpp` : rien ne saute d’un pas au suivant, la saison change derrière la brume, des lanternes la nuit seulement, toutes les carpes à chaque repas, une image dessinée seule identique à celle qui a été jouée), le Système solaire (`orrery_test.cpp` : chaque astre à son tour, rien ne saute d’un pas au suivant, aucune carte de globe peinte en retard, une image dessinée seule identique à celle qui a été jouée), les missions de la cavale (`getaway_job_test.cpp` : l’atelier de peinture atteint à temps, le barrage sauté, la police toujours derrière, personne sous un véhicule, une vue qui ne saute pas, une image dessinée seule identique à celle qui a été jouée), les morceaux du manche de guitare (`fretboard_test.cpp` : les notes dans l’ordre, aucune sur une corde encore tenue, un score qui ne fait que monter, le manche bleu pendant un refrain, rien de visible à travers le manche, une image dessinée seule identique à celle qui a été jouée), la salle de guerre (`war_room_test.cpp` : chaque missile va d’une terre à une autre, à temps et sans sortir de l’afficheur, le film noir à ses coupes et blanc à l’explosion, dans chaque style une image dessinée seule identique à celle qui a été jouée), les canards (`ducks_test.cpp` : chaque pose et chaque costume tient dans son image, chaque option se voit, dans chaque style une image dessinée seule identique à celle qui a été jouée), les lamas (`llamas_test.cpp` : chaque visite finie à temps, chaque robe vue, aucun lama du troupeau qui saute d’un endroit à un autre, les tours du petit qui finissent derrière sa mère, dans chaque style une image dessinée seule identique à celle qui a été jouée), la plage (`beach_test.cpp` : Nessie une fois par minute, dans chacune de ses tenues, sans jamais s’arrêter ni reculer, dans chaque scène une image dessinée seule identique à celle qui a été jouée), les assistants, les contrats du socle (`contracts_test.cpp` : le format des valeurs, les glyphes d’un texte, le dessin d’une icône, l’historique des entrées, les transitions, le décodeur d’images, les icônes faites d’images, le contrat des vols), la robustesse du décodeur d’images (`image_decoder_test.cpp`), les témoins de pixels, le miroir arrivé en route |
| les contrats du socle en WebAssembly (`contracts_test.cpp` construit par Emscripten dans `build/wasm/`, lancé par Node) | les mêmes vecteurs qu’en natif : le compilateur de l’appareil et celui des miroirs s’accordent |
| les tests Rust de l’add-on (`cargo test` dans `addon/`), puis `clippy` et `cargo fmt --check` | le relais, son client du canal web, ses messages aux cartes, sa galerie, l’arbitrage ; le cast |
| les tests des intégrations de Home Assistant (`pytest` dans `integrations/<nom>/`), avec leur propre venv | Zilloscope Flights : ses sources, ses capteurs, sa configuration, le contrat des vols sur les vecteurs partagés |
| les tests web (`npm test` dans `web/`) et la vérification des types (`npm run check`) | la page, la carte, le simulateur |

Une suite qui ne peut pas tourner (pas de `cargo`, pas de venv pour les intégrations, pas de `web/node_modules`) est **sautée** et listée à la fin.
`--strict`, ou la variable `CI`, en fait un échec : c’est ce que lance l’intégration continue. `--sanitize` construit
les tests natifs avec AddressSanitizer et UndefinedBehaviorSanitizer, dans `build/native-sanitize/`.

## Les pixels

| Test | Garantit | Après un changement voulu |
|---|---|---|
| **les témoins de pixels** (`witness_test.cpp`) | un scénario de chaque projet (`projects/<projet>/tests/witness/`) dessine les mêmes images qu’enregistrées | `run_tests.py --record-witness`, dit dans le commit |
| **le miroir arrivé en route** (`join_test.cpp`) | chaque effet, rejoint après 4 000 pas par un miroir neuf, dessine la même image | rien : il doit toujours passer |
| **les effets live** (`live_effects_test.cpp`) | un effet suivi depuis un instantané dessine les images de l’appareil | rien |
| **le miroir** (`npm run test:mirror`, `simulator.py <projet> test mirror`) | le miroir WebAssembly face à l’appareil simulé, pas à pas : `0 / N steps differ` | rien |

Un témoin qui échoue sans changement voulu veut dire qu’un pixel a bougé : un calcul, un ordre de termes, un tirage du
hasard. `tools/bench_effects.py` dit quel effet a changé.

## Les contrats partagés

Un même fichier de messages est lu par les tests de plusieurs langages ; un côté qui change seul fait échouer l’autre.

| Vecteurs | Lus par |
|---|---|
| `tests/web-channel/vectors.txt`, `payloads.txt` | le C++ (l’appareil), le TypeScript (la page), le Rust (le relais) |
| `tests/relay-card/vectors.txt` | le relais et la carte |
| `tests/paint/vectors.txt` | le C++ et la page |
| `tests/format/vectors.txt`, `tests/glyphs/vectors.txt`, `tests/icon-drawing/vectors.txt`, `tests/input-history/vectors.txt`, `tests/transitions/vectors.txt`, `tests/image-decoding/vectors.txt` et `icons.txt` (et leurs fichiers, produits par `make_vectors.py` à côté) | le C++, en natif et en WebAssembly |
| `tests/e131-packets/packets.txt` | l’appareil, le simulateur, le relais et le cast |
| `tests/e131-arbitration/` | le C++ et le relais |

**Les tables recopiées du socle** (`tests/tools/test_core_tables.py`) : ce que le Python, le TypeScript ou le
simulateur recopient du C++ (les types de notification, les champs de l’état d’affichage, les entités et services du
socle, les extensions et leurs implémentations) est comparé à sa source.

**Les numéros du canal web** : `tests/tools/test_protocol.py` lance `gen_protocol.py --check`.

## Hors de `run_tests.py`

| Test | Pourquoi à part |
|---|---|
| `simulator.py <projet> test mirror` | il demande le WebAssembly construit |
| `api_check.py --reference` | il demande un simulateur en marche, ou l’appareil ([Flux de test et API](/fr/dev/tools/stream-and-api)) |
| `esphome config` | il valide un YAML de matériel, sans compiler |

## Lire un échec

`run_tests.py` montre les lignes utiles de la suite qui échoue, et garde le journal complet dans le cache des outils.
Un test natif dit le fichier et la ligne de l’assertion ; un témoin, chaque partie du scénario qui diffère (`DIFF <partie>: <n> step(s)`) et le premier écart ;
`test mirror`, les premiers pas différents et la boîte des pixels qui diffèrent.
