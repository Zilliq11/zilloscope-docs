# Les types

Un **type** est un dessin que le code d’un projet fournit et que son YAML nomme. Le socle n’en apporte aucun : chaque
projet a les siens, pour sa taille.

| Genre | Où le YAML le nomme | Enregistré par |
|---|---|---|
| effet | la liste `zilloscope_effects:` | `registry.register_effect` |
| écran | un emplacement de `screens:`, sous `zilloscope:` | `registry.register_screen` |
| notification | l’emplacement `notification` de `screens:` | `registry.register_notification` |
| vue | `view:`, dans un mode | `registry.register_view` |

Écrire un type : [Un effet](/fr/dev/custom/component-effect), [Un écran](/fr/dev/custom/component-screen).

## Par projet

Les types de chaque projet et leurs options sont sur ses pages :

| Projet | Taille | Ses types |
|---|---|---|
| Megazillo | 192 × 64 | [effets](/fr/user/projects/megazillo-effects#les-options-des-types), [écrans et vues](/fr/user/projects/megazillo#les-types-d-ecrans-et-de-vues) |
| Zillominee | 35 × 25 | [effets](/fr/user/projects/zillominee-effects#les-options-des-types), [écrans et vues](/fr/user/projects/zillominee#les-types-d-ecrans-et-de-vues) |
| testbed | 192 × 64 | [plus bas](#testbed-192-×-64) |

La liste tirée du code est celle du banc de test, dans la page du simulateur (`config.json`, généré depuis les
déclarations des types).

## testbed (192 × 64)

Le projet d’essai du socle (`tests/esphome/devices/testbed.yaml`) : des types simples pour les tests et les modèles
d’extensions.

| Type | Genre | Options |
|---|---|---|
| `fill` | effet | `color` |
| `sparks` | effet | |
| `glow` | effet | `sd` facultative |
| `roll` | effet | exige `motion` |
| `tilt` | effet | exige `motion`, `light` facultative |
| `test_screen` | écran (tout emplacement) | `color`, `label`, `duration_ms` |
| `test_notification` | notification | |
| `test_clock`, `test_weather` | vues | |
| `test_tiles` | vue du mode `tiles` | icônes de 16 × 16, 2 lignes, les styles `value` et `gauge`, les animations `none`, `roll` et `flash` |

## Les modes

Les modes, eux, viennent du socle : leurs plateformes et leurs options sont dans
[Les options YAML](/fr/dev/reference/yaml#zilloscope-mode).
