# Les types

Les types d’effets, d’écrans et de vues, par projet, et leurs options. Le socle n’apporte aucun type dessiné : chaque
projet apporte les siens, pour sa taille. Cette liste vient du catalogue du banc de test (`config.json`, généré depuis
les déclarations des types). Les images de chaque effet : [Les effets](/fr/user/customize/effects).

Toutes les options sont facultatives. `speed` règle l’allure (1 : celle d’origine).

## Megazillo (192 × 64)

### Effets

| Type | Options |
|---|---|
| `aliens` | `speed` (0,25 à 4) |
| `aquarium` | `depth`, `inhabitants`, `life` (booléens) ; `speed` |
| `aurora` | `speed` |
| `bricks` | `style` (`classic`, `duel`, `pictures`) ; `speed` |
| `life` | `style` (`colonies`, `mandala`, `machines`) ; `speed` |
| `plumber` | `hud` ; `speed` |
| `bubbles` | `speed` |
| `crystals` | `speed` |
| `fire` | `block` (`1`, `2` ou `4` : la taille des cellules) ; `speed` (0,25 à 2) |
| `marbles` | `count` (4 à 80) ; **exige `motion`** |
| `matrix` | `style` (`megazillo`, `origin`) ; `speed` |
| `plasma` | `style` (`megazillo`, `lava`, `neon`) ; `speed` |
| `snow` | `speed` |
| `sunset` | `cycle` (booléen), `background` (`mountains`, `city`), `foreground` (`grid`, `sea`) ; `speed` |
| `sweep` | `speed` |
| `trees` | `speed` |
| `warp` | `hud`, `tunnel`, `colors` (booléens) ; `speed` |

### Écrans et vues

| Type | Emplacement | Options |
|---|---|---|
| `megazillo_splash` | `splash` | |
| `megazillo_waiting` | `waiting` | |
| `megazillo_ota` | `ota` | |
| `megazillo_stream_waiting` | `stream_waiting` | |
| `megazillo_stream_remote` | `stream_remote` | |
| `megazillo_offline` | `offline` | |
| `megazillo_notification` | `notification` | |
| `megazillo_clock` | vue du mode `clock` | |
| `megazillo_weather` | vue du mode `weather` | |
| `megazillo_tiles` | vue du mode `tiles` | icônes de 48 × 48, 2 lignes, les styles `value` et `gauge`, les animations `none`, `roll`, `count`, `flash`, `bounce` et `celebrate` (des confettis au-delà d’un `milestone`), `change_ms` 1800 |

## Zillominee (35 × 25)

### Effets

| Type | Options |
|---|---|
| `aliens` | `speed` (0,25 à 4) |
| `aquarium` | `speed` |
| `aurora` | `speed` |
| `bricks` | `style` (`classic`, `duel`, `pictures`) ; `speed` |
| `fire` | `speed` (1 à 100) |
| `life` | `style` (`colonies`, `mandala`, `machines`) ; `speed` |
| `matrix` | `style` (`rain`, `glyphs`, `origin`) ; `speed` |
| `plasma` | `style` (`megazillo`, `rainbow`, `lava`, `neon`) ; `speed` |
| `sapin` | `speed` |
| `snow` | `speed` |
| `sunset` | `cycle`, `background` (`mountains`, `city`), `foreground` (`grid`, `sea`) ; `speed` |
| `warp` | `hud`, `tunnel`, `colors` ; `speed` |

### Écrans et vues

| Type | Emplacement | Options |
|---|---|---|
| `zillominee_splash`, `_waiting`, `_ota`, `_stream_waiting`, `_stream_remote` | le leur | |
| `zillominee_offline` | `offline` | `style` (`mast`, `unplugged`, `no_signal`), `scroller` (booléen) |
| `zillominee_notification` | `notification` | `style` (`banner`, `icon`, `big`), `scroller` |
| `zillominee_clock` | vue du mode `clock` | `style` (`digital`, `analog`) ; `hour_color`, `min_color`, `date_color`, `second_color` (couleurs, `"#RRGGBB"`) ; `scroller` |
| `zillominee_tiles` | vue du mode `tiles` | icônes de 8 × 8, 2 lignes (montrées à tour de rôle), les styles `value` et `gauge`, les animations `none`, `roll`, `count` et `flash`, `change_ms` 900 |
| `zillominee_meteo` | vue du mode `weather` | `speed` ; `temp_colors` (les couleurs de la température par paliers : une liste de `{below: °C, color}` croissante, la dernière sans `below`) |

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

Les plateformes de mode sont celles du socle : `zilloscope_mode_clock`, `zilloscope_mode_weather` (options
`entity_id`, `low_entity_id`, `high_entity_id`), `zilloscope_mode_effects`, `zilloscope_mode_paint`
([Les options YAML](/fr/dev/reference/yaml#zilloscope-mode)).
