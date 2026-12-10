# Les options YAML

Toutes les options YAML des composants du socle, par bloc. Cette page est écrite à la main d’après les schémas des
composants (`components/*/__init__.py`) ; en cas de doute, le schéma fait foi. Les options des types (effets, écrans,
vues) : [Les types](/fr/dev/reference/types). Où va chaque bloc : [Les fichiers YAML](/fr/dev/build/yaml-layout).

Les blocs du YAML partagé sont lus par l’appareil, le simulateur et les miroirs ; ceux du YAML du matériel, par
l’appareil seul.

## `zilloscope:`

Le bloc du socle, dans le YAML partagé.

| Option | Défaut | Rôle |
|---|---|---|
| `project` | requis | le nom de l’afficheur : lettres minuscules, chiffres et `_`, 24 au plus ; celui du module miroir |
| `display_id` | requis | l’affichage ESPHome où va l’image |
| `width`, `height` | requis | la taille (1 à 1 024), vérifiée contre celle des types |
| `time_id` | | la source de l’heure |
| `screens` | requis | un type par emplacement : `splash`, `waiting`, `notification`, `ota`, `stream_waiting`, `stream_remote`, `offline`, **tous** |
| `capabilities` | aucune | les capabilities activées et leurs options (plus bas) |
| `default_mode` | le premier | le mode au démarrage |
| `splash` | `true` | `false` : pas d’écran de démarrage (il reste déclaré) |
| `waiting_min_ms` | 3000 | sans démarrage, la durée la plus courte de l’écran d’attente |
| `seed` | `0x4D5A4C4F` | la graine de tout le hasard, partagée avec les miroirs |
| `e131_universe` | 1 | le premier univers E1.31 du mode stream (1 à 63 999) |
| `max_brightness` | `100%` | la luminosité des dalles à 100 % dans Home Assistant |
| `full_white_watts` | 0 | la puissance estimée d’une image blanche à pleine luminosité ; 0 : pas d’estimation |
| `power_gamma` | 1,0 | le gamma du pilote des LED, pour l’estimation (0,1 à 5) |
| `max_watts` | 0 | la limite de puissance du pilote, en watts ; 0 : aucune |
| `ota_light_id` | | la lumière adressable de l’afficheur (ESP32) : l’écran d’OTA y est poussé depuis une tâche |
| `effect_timing` | `false` | une construction de mesure : le temps de dessin dans le journal, toutes les 10 s ; l’appareil seul, hors de l’empreinte |
| `icons_dir` | `../../assets/icons` | le dossier des icônes que nomment les types, depuis le dossier du YAML : le `assets/icons/` du projet |

**Les entités du socle**, chacune par son option (un bloc d’entité ESPHome : `name`, `icon`…) :

| Option | Plateforme | Rôle |
|---|---|---|
| `mode_sensor` | `text_sensor` | le mode en cours |
| `effect_sensor` | `text_sensor` | l’effet en cours |
| `display_state_sensor` | `text_sensor` | l’état d’affichage, pour les miroirs ([L’état d’affichage](/fr/dev/reference/display-state)) |
| `display_notification_sensor` | `text_sensor` | le texte de la notification montrée |
| `brightness_number` | `number` | la luminosité, 0 à 100 % de `max_brightness`, gardée au redémarrage |
| `display_switch` | `switch` | allumer, éteindre |
| `notification_text`, `notification_type`, `notification_button` | `text`, `select`, `button` | une notification envoyée depuis Home Assistant ; les trois ensemble, ou aucun |
| `mode_next_button`, `mode_prev_button` | `button` | le mode suivant, précédent |
| `next_effect_button`, `previous_effect_button` | `button` | l’effet suivant, précédent |

Les services du socle (`mode`, `start_effect`, `notify`…) : [Les services](/fr/user/home-assistant/services).

## Les capabilities

Dans `zilloscope: capabilities:`, chaque capability activée, avec ses options :

```yaml
zilloscope:
  capabilities:
    clock: {}
    motion:
      on_tap: next_effect
    speaker:
      notifications: [warning, alert]
      quiet_hours: { from: "22:00", to: "08:00" }
```

| Capability | Option | Défaut | Rôle |
|---|---|---|---|
| `clock`, `mic`, `sd` | | | aucune option |
| `light` | `curve` | | la courbe de luminosité automatique : 1 à 8 points `{lux, brightness}`, par lux croissant ; le nombre de luminosité de Home Assistant en devient le plafond |
| | `smoothing` | `10s` | le lissage de la mesure |
| | `hysteresis` | `5%` | l’écart avant de changer |
| | `floor` | `0%` | la luminosité la plus basse |
| `motion` | `on_tap` | | `next_effect` : une tape sur le cadre passe à l’effet suivant, en mode effets |
| `presence` | `when_absent: after` | requis dans `when_absent` | le temps sans personne avant d’agir (1 s au moins) |
| | `when_absent: action` | `screen_off` | l’action : éteindre, l’interrupteur restant allumé |
| `speaker` | `notifications` | tous les types | les types de notification qui sonnent |
| | `quiet_hours` | | `{from, to}` : les heures sans son |

## Les liaisons des capabilities

Dans le YAML du matériel, un bloc `zilloscope_<capability>:` lie chaque capability activée à un composant d’ESPHome.
Toutes ont :

| Option | Rôle |
|---|---|
| `present` | un `binary_sensor` (diagnostic) : la capability est-elle présente |
| `calibration` | les valeurs à utiliser tant que l’assistant n’a rien gardé (celles qu’il garderait) |
| `setup_state` | un `text_sensor` (diagnostic) : d’où vient le réglage (`set AAAA-MM-JJ`, `from YAML`, `not set`) ; pour une capability qui a une calibration |

| Bloc | Options | `calibration` |
|---|---|---|
| `zilloscope_clock` | `time_id` (requis) : une horloge ESPHome ; une RTC qui sait `write_time` laisse l’assistant la régler | |
| `zilloscope_light` | `sensor_id` (requis) : un capteur de lux | `points` : `"lux:pourcent,…"`, 2 à 8 points |
| `zilloscope_mic` | `sensor_id` (requis) : un niveau sonore en dBFS (`sound_level`) | `floor`, `ceiling` : en dBFS |
| `zilloscope_motion` | `motion_id` (requis) : une centrale inertielle ; `tap_threshold` (`0.5g`, 0,05 à 8 g) | `rotation` (neuf nombres), `tap_threshold` |
| `zilloscope_presence` | `binary_sensor_id` (requis) : un capteur de présence | `after` : en secondes ou une durée ; 0 : jamais |
| `zilloscope_sd` | `clk_pin`, `cmd_pin`, `d0_pin` (requis), `d3_pin` (facultatif) : la carte en SDMMC une ligne | |
| `zilloscope_speaker` | `media_player_id` (requis) : un lecteur `speaker` ; `sounds` : par type de notification (`info`, `warning`, `alert`, `text`), `file` (un fichier audio d’ESPHome) ou `url` | `volume` : en pourcentage |

## `zilloscope_mode:`

Une liste de modes, une plateforme chacun. Tous ont `name` (requis, vu par Home Assistant : lettres minuscules,
chiffres et `_`, 24 au plus ; ni `stream` ni `none`).

| Plateforme | Options |
|---|---|
| `zilloscope_mode_clock` | `view` (requis) : une vue `clock` |
| `zilloscope_mode_weather` | `view` (requis) : une vue `weather` ; `entity_id` (requis) : une entité `weather.*` ; `low_entity_id`, `high_entity_id` : les capteurs du minimum et du maximum du jour |
| `zilloscope_mode_effects` | aucune |
| `zilloscope_mode_paint` | aucune ; demande `zilloscope_paint:` |

Une vue avec des options s’écrit `view: { type: zillominee_clock, style: analog }`.

## `zilloscope_effects:`

Une liste d’effets, dans l’ordre où ils passent. Chaque entrée est **un type** avec son `name` (requis, comme un mode)
et ses options :

```yaml
zilloscope_effects:
  - fire: { name: fire }
  - fire: { name: fire_coarse, block: 4 }
```

**Le nom fixe le hasard** de l’effet : le changer change ses images.

## `zilloscope_paint:`

Le mode dessin, l’onglet de dessin de la page, et ses entités et services (`paint_clear`, `paint_show`).

| Option | Plateforme | Rôle |
|---|---|---|
| `clear_button` | `button` | efface le dessin |
| `image_count_sensor` | `sensor` | le nombre d’images gardées |

## `zilloscope_web:`

La page de l’afficheur ([Le canal web](/fr/dev/architecture/web-channel)).

| Option | Défaut | Rôle |
|---|---|---|
| `esphome_ui` | `true` | l’interface d’ESPHome dans un onglet de la page |
| `ws_port` | 81 | le port de la WebSocket du canal web |
| `brightness_light` | | la lumière dont la luminosité est celle de l’afficheur (sinon le nombre du socle) |
| `mirror` | `false` | l’afficheur en direct dans l’onglet Home : le module miroir embarqué ; YAML du matériel seulement |
| `gallery` | | l’adresse de la galerie de l’add-on pour cet afficheur |
| `storage` | | des images gardées sur l’afficheur : la taille d’une partition LittleFS (`512KB`, `4MB`) ; une nouvelle table des partitions, flashée par USB une fois |
