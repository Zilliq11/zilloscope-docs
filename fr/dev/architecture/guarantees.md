# Les garanties

Le dépôt tient une liste de ce qui doit **rester vrai** entre l’appareil, le simulateur, les miroirs, la page, la
carte et l’add-on, et du **contrôle** de chaque garantie : `SPECS.md`, à la racine. Un changement qui casse une
garantie est refusé par son contrôle ; un changement **voulu** d’un contrat met à jour son contrôle **dans le même
commit** (un témoin enregistré de nouveau, une liste de référence récrite, une version montée).

## Les pixels

| Garantie | Contrôle |
|---|---|
| des pas de 33 ms depuis l’epoch, le hasard par le `Rng` seul, pas de flottant qui dépende de la plateforme | les témoins de pixels (`tests/witness_test.cpp`) ; `run_tests.py --record-witness` après un changement voulu |
| l’appareil, le simulateur et les miroirs dessinent les mêmes pixels au même pas | `simulator.py <projet> test mirror` (0 pas différent), le miroir arrivé en route de `tests/join_test.cpp` |
| un effet live est suivi depuis un instantané et les valeurs pas à pas | `tests/live_effects_test.cpp`, `tests/join_test.cpp` |
| le simulateur est configuré comme l’appareil | `tools/gen_config.py --check` (dans `simulator.py build` et `test config`) : le `main.cpp` généré par ESPHome contre les appels du simulateur |

## L’empreinte

| Garantie | Contrôle |
|---|---|
| l’afficheur publie une empreinte de sa configuration et du code de ses pixels | `registry.py` ; le champ 5 de l’état d’affichage |
| un module miroir est construit pour une empreinte ; la carte le dit quand l’afficheur en publie une autre | la carte ; `tools/deploy_card.py` affiche l’empreinte de chaque module |
| un firmware est construit depuis du code commité | à la main : compiler depuis un arbre propre, puis comparer l’empreinte de l’appareil à celle du module |

## Les contrats entre les parties

| Contrat | Sa source | Contrôle |
|---|---|---|
| l’état d’affichage | `display_state.cpp` | `test_core_tables.py` : `web/common/display-state.ts` a les mêmes champs |
| les appels du module miroir, versionnés | `sim/mirror/mirror.cpp`, `web/common/mirror.ts` | `mirror.test.ts` ; la carte refuse un module d’une autre version |
| le canal web | `protocol.json` | `gen_protocol.py --check`, `test_protocol.py`, les vecteurs de `tests/web-channel/` |
| les opérations de dessin de paint | `paint.h`, `web/common/paint.ts` | `tests/paint/vectors.txt` |
| le texte d’une valeur selon un format (celui du mode tiles) | `value_format.h`, `wall_time.h` | `tests/format/vectors.txt`, en natif et en WebAssembly |
| les glyphes d’un texte UTF-8 (lettres sans accent, espaces fines, `?`) | `canvas.h` | `tests/glyphs/vectors.txt`, en natif et en WebAssembly |
| une transition d’une image à la suivante (celle du mode tiles) | `transition.h` | `tests/transitions/vectors.txt` en natif et en WebAssembly ; le témoin de l’afficheur de test (`tests/esphome/witness/tiles.txt`) |
| un PNG, un GIF ou un JPEG décodé, à la taille demandée, entier ou son carré central (icônes distantes, pochettes) ; un JPEG donne les pixels de libjpeg-turbo, réduit dans sa DCT quand il est grand, les mêmes quand il se décode au fil du téléchargement (`ByteReader` sur un `ByteStream`) | `image_decoder.h` | `tests/image-decoding/vectors.txt` en natif et en WebAssembly, produits par `tests/image-decoding/make_vectors.py` (les pixels d’un JPEG sont le décodage de Pillow) ; `tests/image_decoder_test.cpp` |
| l’historique d’une valeur de Home Assistant (celle d’avant son dernier changement, le pas du changement, aucune pour la première) | `inputs.h` | `tests/input-history/vectors.txt` en natif et en WebAssembly ; `controller_test` |
| une icône dessinée à un instant ; les icônes qu’un afficheur compile, les mêmes pour l’appareil, le simulateur et les miroirs, dans l’empreinte | `icon.h`, `icons.py` | `tests/icon-drawing/vectors.txt` en natif et en WebAssembly ; `gen_config.py --check` ; `tests/registry/test_compiled_icons.py` |
| les icônes qu’un afficheur télécharge : déclarées de même sur l’appareil et dans le simulateur, récupérées par chacun au démarrage, à l’entrée dans leur mode et quand `reload_entity_id` change (sous condition : un 304 la garde), décodées en l’icône que le chemin compilé fait du même fichier ; chacun la montre dès qu’elle y arrive | `remote_icons.h`, `remote_icon.h`, `remote-icons.ts` | `tests/image-decoding/icons.txt` en natif et en WebAssembly ; `tests/controller_test.cpp` ; `web/common/remote-icons.test.ts` ; `gen_config.py --check` ; le témoin de l’afficheur d’essai (`tests/esphome/witness/tiles.txt`) |
| les images d’un mode (les pochettes du mode média) : redemandées seulement quand l’image change (le `cache=` du proxy de Home Assistant, pas son jeton), aucune quand l’adresse manque, que le téléchargement échoue ou que l’image ne se décode pas ; une adresse relative à Home Assistant complétée par l’appareil et le simulateur, prise par une carte sur sa propre origine | `remote_icons.h`, `picture.h` | `tests/media_test.cpp` ; `web/common/remote-icons.test.ts` |
| les icônes qu’un afficheur garde (`source: storage`, `sd`) : le même fichier lu par l’appareil dans son stockage et par chaque miroir à travers l’afficheur (le canal de la page, le repli HTTP du relais), son identifiant pour ETag ; renvoyée, rechargée aussitôt par l’appareil et le miroir de la page | `storage_icons.h`, `storage_feature.h`, `kept-icons.ts`, `addon/relay/src/icons.rs` | `tests/storage_feature_test.cpp` ; `save_icon` de `tests/web-channel/vectors.txt` (l’afficheur, la page) ; `web/common/kept-icons.test.ts` ; les tests du relais |
| le contrat des vols, version 1 (l’entrée du mode flights, écrite par l’intégration Zilloscope Flights) : son texte lu de même partout ; un avion avancé le long de son cap selon l’âge de la lecture, sa plus courte approche de la maison, en arithmétique entière ; la position de la maison dans aucun texte, aucun firmware, aucune carte | `flights_contract.h`, le `contract.py` de l’intégration | `tests/flights/vectors.txt` en natif, en WebAssembly et par les tests de l’intégration, produits par `tests/flights/make_vectors.py` depuis l’implémentation propre de l’intégration |
| le mode flights : le ciel que dessine sa vue est fonction de l’heure du pas, de son horloge et de la valeur du contrat et de la précédente ; une lecture de plus de 150 s pas montrée ; les avions avancés à l’heure du pas et glissés depuis la lecture précédente ; les fiches à tour de rôle depuis l’époque ; le kit radar en arithmétique entière | `flights_mode.h`, `zilloscope_mode_flights/radar.h`, `angle.h` | `tests/flights_test.cpp`, `tests/gfx_test.cpp`, le témoin de l’afficheur d’essai (`flights.txt`), `test mirror` |
| les paquets E1.31 et l’arbitrage | `e131*` | `tests/e131-packets/`, `tests/e131-arbitration/`, partagés avec le Rust |
| le relais et les cartes | `addon/relay/` | `tests/relay-card/vectors.txt` |

**Les vecteurs partagés** sont la clé : un même fichier de messages est lu par les tests du C++, du TypeScript et du
Rust. Un côté qui change seul fait échouer les tests de l’autre.

## Les extensions

| Garantie | Contrôle |
|---|---|
| tout ce qu’un composant apporte en plus des types est déclaré par une extension | la relecture ; `tests/registry/` |
| chaque extension déclarée a son implémentation | `test_core_tables.py` |
| les entités et services du socle sont ceux de l’extension `core`, chacun avec son gestionnaire | `test_core_tables.py`, `tests/controller_test.cpp` |
| un type qui exige une extension absente est refusé à la construction | `tests/registry/`, `esphome config` |
| une capability n’est présente que si sa liaison le dit | `tests/controller_test.cpp` |
| un réglage déclaré est gardé sous une version de ses valeurs possibles | `tests/settings_store_test.cpp` |

## Ce que voit Home Assistant

| Garantie | Contrôle |
|---|---|
| les entités et services d’un afficheur ne changent que par des changements voulus | `api_check.py --reference tests/api-reference/<projet>.json` contre un simulateur en marche, `<projet>-device.json` contre l’appareil ; `--write-reference` dans le même commit |
| un service refusé ne change rien, et le journal le dit | `tests/controller_test.cpp` |

## Lancer les contrôles

```sh
python3 tools/run_tests.py --strict
python3 tools/simulator.py <projet> build
python3 tools/simulator.py <projet> test mirror
```

Les listes de référence demandent un simulateur en marche ou l’appareil : elles ne sont pas dans `run_tests.py`. Le
détail des tests : [Les tests](/fr/dev/tools/tests).
