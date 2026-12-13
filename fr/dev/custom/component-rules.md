# Les règles

Les règles que suit chaque composant, du socle comme des projets. Elles sont écrites pour l’agent dans le
`CLAUDE.md` et l’`ARCHITECTURE.md` du dépôt, et vérifiées par les tests quand c’est possible ; les voici pour un
lecteur.

## L’anglais

Le code, les identifiants, les commentaires, les noms de fichiers et de dossiers, les scripts, le YAML, les messages
de commit, les `CLAUDE.md` et les README sont **en anglais**. Les échanges avec l’agent peuvent être dans votre
langue ; la documentation, elle, existe en anglais et en français.

## Le déterminisme

L’appareil, le simulateur et les miroirs doivent dessiner les mêmes pixels au même pas
([Pas et déterminisme](/fr/dev/architecture/steps-and-determinism)) :

- **le temps donné** (`now_ms`, `ctx.now_ms`, `elapsed_ms`), jamais `millis()` ni une horloge ;
- **le hasard du `Rng` reçu**, jamais `rand()` ; un tirage par instruction, jamais deux parmi les arguments d’un même
  appel (`canvas.set(rng.below(w), rng.below(h), …)`) : C++ laisse leur ordre libre, et GCC les prend de droite à
  gauche sur x86-64, de gauche à droite sur ARM ;
- **une mémoire courte** : rien qui dépende de plus d’une minute de passé ; un état qui s’accumule se renouvelle ;
- **les mêmes flottants partout** : pas de `std::sin`, `cos`, `exp`, `pow` ni de `double` ; la table de sinus de
  `fx.h`, `fx::floor` ;
- **des entiers du même type** : `uint32_t` est un `unsigned long` sur l’ESP32, un `unsigned int` ailleurs ;
  `fx::min` et `fx::max` acceptent les deux ;
- **les valeurs captées** seulement par `ctx.sensed`, relevées au début du pas.

## Rien de propre à une taille dans le socle

Les écrans, les vues et les effets dessinés pour une taille vont dans leur projet. Chaque type déclare les tailles
qu’il accepte (`registry.exactly(192, 64)`, `registry.between(...)`), et ESPHome refuse un type sur un afficheur d’une
autre taille. Le socle ne fournit aucun écran : chaque projet les apporte tous.

## Du code sans plateforme

Le code partagé est en **C++17**, sans ESPHome, sans ESP-IDF, sans Emscripten : il est compilé pour l’appareil, en
WebAssembly et en natif pour les tests. Ce qui dépend d’ESPHome va dans les fichiers `*_esphome.*`, laissés hors du
WebAssembly.

## Des composants à plat

ESPHome ne compile que les fichiers à la racine d’un composant : **pas de sous-dossier**. Une paire `<type>.h` /
`<type>.cpp` par effet, à côté de son `__init__.py`.

## Pas de lambda dans le YAML

Le simulateur et les miroirs ne pourraient pas l’exécuter. Ce qu’une lambda ferait passe par un type déclaré, une
option, ou une extension.

## Les extensions, seule voie

Ce qu’un composant apporte en plus des types (entités et services Home Assistant, réglages, règles du pas, assistant,
onglet de la page) se déclare **par une extension**, une fois, en Python. Jamais une entité, un service ni un onglet
écrit à la main, dans une liaison ou dans le simulateur ([Une extension](/fr/dev/custom/component-extension)).

## Les contrats et leurs contrôles

Un changement voulu d’un contrat entre les parties (l’état d’affichage, le canal web, les paquets E1.31, ce que voit
Home Assistant) met à jour son contrôle **dans le même commit** : un témoin enregistré de nouveau, une liste de
référence récrite, une version montée ([Les garanties](/fr/dev/architecture/guarantees)).

## Le firmware

On ne compile ni ne flashe un firmware sans le décider : la configuration se vérifie sans compiler
(`tools/toolchain.py run esphome config <yaml>`). Un firmware se construit depuis du code commité, pour que
l’empreinte de l’appareil corresponde à celle du module miroir.

## La documentation

Un changement qui touche ce que ce site décrit (services, entités, options du YAML, comportement des modes, effets,
carte, add-on, outils, projets) met à jour les pages concernées, dans les deux langues
([Tenir la documentation à jour](/fr/dev/agent/docs)).
