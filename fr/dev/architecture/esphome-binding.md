# La liaison ESPHome

La logique du socle ne connaît pas ESPHome. Ce qui l’y relie est dans les fichiers `*_esphome.*` : un par composant
qui en a besoin, laissés hors de la construction WebAssembly. Le simulateur a sa propre liaison (`sim/port/`), qui
fait les mêmes appels au contrôleur.

## Ce que fait `zilloscope_esphome`

`components/zilloscope/zilloscope_esphome.h` est le seul fichier du composant `zilloscope` qui connaît ESPHome. Il :

| Rôle | Comment |
|---|---|
| configure le contrôleur | le code généré par ESPHome appelle `set_screen`, `add_mode`, `add_effect`, appliqués dans `setup()` |
| fait les entités et les services | ceux de chaque extension, le socle compris, d’après leurs déclarations Python (`extension.py`, une classe générique par plateforme d’entités, l’adaptateur générique de services) |
| donne l’heure | depuis le composant `time` d’ESPHome ; les pas comptent depuis l’epoch, `millis()` en donne la fraction |
| fait tourner la boucle | en continu, sans la pause de 16 ms d’ESPHome entre deux passages (`HighFrequencyLoopRequester`) : chaque passage regarde si un nouveau pas de 33 ms a commencé et le dessine aussitôt ; un pas manqué est rejoué au passage suivant |
| donne les entrées | il s’abonne aux valeurs de Home Assistant que lisent les modes |
| copie l’image | chaque canevas dessiné va à l’affichage (`display` d’ESPHome : `hub75`, ou une matrice de LED adressables) |
| reçoit l’E1.31 | lui-même, en UDP sur le port 5568 : le composant `e131` d’ESPHome jette les paquets tant que son effet de lumière ne tourne pas |
| mène l’OTA | l’écran de mise à jour pendant que l’OTA bloque la boucle d’ESPHome |

## La mesure

Avec `effect_timing: true` dans le bloc `zilloscope:` (pour une construction de mesure seulement), la liaison écrit
dans le journal, toutes les 10 s, le temps de dessin de l’effet en cours (hors du mode des effets, celui du mode
montré, `mode:<nom>` : de sa vue) et le nombre de passages qui ont dû rattraper plus d’un pas. `tools/measure_effects.py` lit ces lignes ([Rapide sur l’ESP32](/fr/dev/custom/component-performance)).

## Les schémas

Chaque composant valide son bloc YAML par un schéma ESPHome (`config_validation`), dans son `__init__.py`. Le schéma
vérifie aussi ce que le C++ ne revérifie pas : les tailles qu’accepte un type, les extensions qu’il exige, les
emplacements d’écran tous remplis. L’appareil, le simulateur et les miroirs ne reçoivent que des configurations qui
l’ont passé.

## La luminosité

La luminosité est un pourcentage de `max_brightness`, gardé d’un redémarrage à l’autre. La liaison la reçoit de Home
Assistant ou de la page, la donne au contrôleur (qui y applique les limites des extensions), puis l’applique aux
dalles par un écrivain que fournit l’affichage (`set_brightness_writer` ; pour `hub75`, sa luminosité). Avec
`brightness_light` dans le bloc `zilloscope_web:`, la luminosité de l’afficheur est celle d’une lumière ESPHome.

## Les composants à plat

ESPHome ne compile que les fichiers à la racine d’un composant : **pas de sous-dossier** dans un composant. Un
composant de capability a ainsi sa liaison à côté de son extension (`zilloscope_presence/presence_esphome.h`).

## Pas de lambda

Le YAML d’un afficheur ne contient **aucune lambda** : le simulateur et les miroirs ne pourraient pas l’exécuter.
Tout ce qu’une lambda ferait passe par un type déclaré, une option ou une extension.

Les fichiers YAML d’un afficheur : [Les fichiers YAML](/fr/dev/build/yaml-layout).
