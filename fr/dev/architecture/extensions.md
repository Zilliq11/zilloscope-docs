# Extensions et capabilities

Une **extension** est tout ce qu’un composant apporte au socle en plus des types : des entités et des services Home
Assistant, des réglages, des règles appliquées à chaque pas, un assistant de mise en place, un onglet de la page de
l’afficheur. C’est **la seule façon** de les apporter : jamais une entité, un service ni un onglet écrit à la main,
ni dans une liaison, ni dans le simulateur.

## Le contrat

| Côté | Où | Ce qu’il fait |
|---|---|---|
| La déclaration | Python, `registry.register_extension` | le nom, les options, les entités (`registry.Entity`), les services (`registry.Service`), les réglages, l’onglet (`registry.Tab`), les extensions requises (`requires=`) |
| L’implémentation | C++, une classe dérivée de `zilloscope::Extension` (`extension.h`) | reçoit les commandes, publie les états, dit ce qu’elle veut de chaque pas |
| Les entités et services | la plateforme | `extension.py` les fait sur l’appareil, les tables générées dans le simulateur ; les deux identiques |

L’extension est déclarée **une fois** ; le code généré la donne au C++ de l’appareil, `tools/gen_config.py` au
simulateur. Le contrôleur crée une instance de chaque extension que l’afficheur compile et dont l’implémentation est
enregistrée.

## La classe `Extension`

| Méthode | Appelée quand |
|---|---|
| `on_control(key, value)` | Home Assistant ou la page règle une de ses entités (la valeur en texte ; un bouton : `press`) |
| `on_service(service, args)` | un de ses services est appelé |
| `on_step(context, requests)` | au début de chaque pas : ce qu’elle veut de ce pas |
| `on_display_power(on, context)` | Home Assistant allume ou éteint l’afficheur |
| `sounds(type, context)` | une notification de ce type commence : doit-elle sonner ? |
| `correct(sensed)` | les valeurs captées arrivent : un réglage les corrige avant que les effets les voient |
| `setup()` | son assistant de mise en place, s’il en a un |

Elle publie l’état de ses entités par `publish(key, value)`, en texte.

## Les règles du pas

Au début de chaque pas, sur l’appareil et dans le simulateur (un miroir n’en joue aucune : il lit l’état publié), le
contrôleur demande à chaque extension ce qu’elle veut (`StepRequests`), dans un ordre fixe (les capabilities, puis les
autres), puis applique les demandes :

| Demande | Effet |
|---|---|
| `brightness_limit` | une limite de luminosité ; la plus basse l’emporte, avec le nombre de Home Assistant |
| `off` | l’afficheur éteint, l’interrupteur restant allumé |
| `events` | des événements émis dans l’ordre (un son à jouer…) |
| `actions` | des actions jouées dans l’ordre (`NEXT_EFFECT`) |

## Les réglages

- **Les réglages du YAML** (`settings=` de la déclaration) arrivent à l’extension en `Params` quand le contrôleur la
  crée.
- **Les réglages déclarés** (une entité `setting=` : un `number`, `switch`, `select` ou `text`) sont gardés par
  l’afficheur (`settings_store.h` ; sur l’appareil, sa mémoire NVS), sous une version de leurs valeurs possibles :
  changer leurs bornes ou leurs options les oublie.

## Le socle, une extension

Le socle est lui-même l’extension `core` : ses entités (`CORE_ENTITIES` : capteurs du mode et de l’effet, état
d’affichage, luminosité, interrupteur, notification, boutons), ses services (`CORE_SERVICES`) et son onglet Home sont
déclarés comme ceux de toute extension, et mis en œuvre par le contrôleur.

## Les capabilities

Une **capability** est une extension liée à un matériel. Il y en a sept (`capabilities.h`) :

| Capability | Matériel | Ce qu’elle capte |
|---|---|---|
| `rtc` | une horloge sur pile | l’heure sans Home Assistant |
| `light` | un capteur de luminosité | `lux` |
| `mic` | un micro | `sound_level` (dBFS), `loudness` (0 à 1) |
| `motion` | une centrale inertielle | `acceleration` (en g), `taps` |
| `presence` | un capteur de présence | `presence` |
| `sd` | une carte microSD | un volume d’images |
| `speaker` | un haut-parleur | (les sons des notifications) |

- **Activée** à la construction : `zilloscope: capabilities:` dans le YAML partagé, déclarée par `capability.declare`.
- **Liée** au matériel : un composant `zilloscope_<capability>` dans le YAML du matériel, branché sur un composant
  ESPHome ordinaire.
- **Présente** ou non, à chaque pas : la liaison le dit. Une capability activée mais non liée n’est jamais présente.

Les valeurs captées (`Sensed`) sont prises au début du pas, arrondies, et données aux effets. La présence de chaque
capability est publiée dans l’état d’affichage, pour les miroirs.

## Qui utilise quoi

Les effets, les vues et les modes **utilisent** des extensions (`extensions=`), ils n’en déclarent jamais. Une
extension obligatoire que l’afficheur ne compile pas fait refuser le YAML ; une facultative absente laisse le type
tourner sans elle. Une extension peut apporter ses propres types et en exiger une autre (`requires=`).

## Les modèles

| Exemple | Ce qu’il montre |
|---|---|
| `tests/esphome/components/zilloscope_test_extension/` | une extension sans matériel : entités, réglage déclaré, service, onglet, assistant |
| `components/zilloscope_presence/` | une capability : options, règles du pas, liaison |
| `components/zilloscope_paint/` | une extension complète : un mode, une fonction du canal web, des entités, des services, un onglet |

L’écrire, pas à pas : [Une extension](/fr/dev/custom/component-extension).
