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
| `ha_grace` | `5min` | sans Home Assistant pendant ce temps, ses valeurs passent à `unavailable` ; `0s` : jamais |
| `max_brightness` | `100%` | la luminosité des dalles à 100 % dans Home Assistant |
| `full_white_watts` | 0 | la puissance estimée d’une image blanche à pleine luminosité ; 0 : pas d’estimation |
| `power_gamma` | 1,0 | le gamma du pilote des LED, pour l’estimation (0,1 à 5) |
| `max_watts` | 0 | la limite de puissance du pilote, en watts ; 0 : aucune |
| `ota_light_id` | | la lumière adressable de l’afficheur (ESP32) : l’écran d’OTA y est poussé depuis une tâche |
| `effect_timing` | `false` | une construction de mesure : le temps de dessin dans le journal, toutes les 10 s ; l’appareil seul, hors de l’empreinte |
| `icons_dir` | `../../assets/icons` | le dossier des icônes que nomment les types, depuis le dossier du YAML : le `assets/icons/` du projet |
| `icons` | `source: compiled` | d’où vient une icône quand son option ne le dit pas : `source` `compiled` (depuis `icons_dir`, compilée dans le firmware et les miroirs), `url` (téléchargée), `storage` ou `sd` (gardée sur l’afficheur, envoyée depuis sa page), [plus bas](#le-mode-tiles) ; `base_url` : l’adresse des fichiers des icônes téléchargées |
| `homeassistant_url` | | l’adresse de Home Assistant pour une image qu’il sert (la pochette d’un lecteur) : par défaut `http://<l’adresse d’où se connecte Home Assistant>:8123` ; à donner en HTTPS, sur un autre port ou derrière un proxy |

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
| `item_sensor` | `text_sensor` | l’élément que montre un mode montré élément par élément (`tiles`, `media`), vide dans un autre mode |
| `item_next_button`, `item_prev_button` | `button` | l’élément suivant, précédent |
| `item_rotation_switch` | `switch` | la rotation des éléments ; arrêtée, l’élément montré reste ; gardée d’un redémarrage à l’autre |

Les services du socle (`mode`, `start_effect`, `notify`…) : [Les services](/fr/user/home-assistant/services).

## Les capabilities

Dans `zilloscope: capabilities:`, chaque capability activée, avec ses options :

```yaml
zilloscope:
  capabilities:
    rtc: {}
    motion:
      on_tap: next_effect
    speaker:
      notifications: [warning, alert]
      quiet_hours: { from: "22:00", to: "08:00" }
```

| Capability | Option | Défaut | Rôle |
|---|---|---|---|
| `mic`, `rtc`, `sd` | | | aucune option |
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
| `zilloscope_rtc` | `time_id` (requis) : une horloge ESPHome ; une RTC qui sait `write_time` laisse l’assistant la régler | |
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
| `zilloscope_mode_tiles` | `view` (requis) : une vue `tiles` ; `items` (requis) : les valeurs montrées à tour de rôle (plus bas) ; `dwell` (`8s`), `transition` (`slide_left`), `transition_ms` (`400ms`), `show_on_change` (`false`), `reload_entity_id` : une entité dont le changement fait retélécharger les icônes |
| `zilloscope_mode_media` | `view` (requis) : une vue `media` ; `players` (requis, 1 à 8) : les lecteurs montrés (plus bas) ; `dwell` (`8s`), `transition` (`slide_left`), `transition_ms` (`400ms`), `show_volume` (`true`), `cover` (`false` : `true` télécharge la pochette de chaque lecteur, `entity_picture`, à la taille de la vue ; une vue qui n’en dessine pas l’ignore) |
| `zilloscope_mode_flights` | `view` (requis) : une vue `flights` ; `entity_id` (`sensor.zilloscope_flights_display_feed`) : le capteur dont l’attribut `contract` donne les avions ; `cards` (`3`, 1 à 16), `dwell` (`6s`), `transition` (`slide_up`), `transition_ms` (`400ms`), `blend` (`1s`, `0s` : aucun) |

Une vue avec des options s’écrit `view: { type: zillominee_clock, style: analog }`.

### Le mode tiles

Une liste de valeurs de Home Assistant montrées à tour de rôle, chaque élément pendant son `dwell`, une transition de
l’un au suivant. Un élément dont toutes les valeurs sont indisponibles, ou dont le `show_if` est faux, est sauté. Avec
`show_on_change: true`, une valeur qui change amène son élément à l’écran pendant l’animation de son changement. Un `countdown` compte sur l’horloge de
l’afficheur, et ne montre rien tant que l’afficheur n’a pas l’heure. Les vues : `megazillo_tiles` pour Megazillo et
`zillominee_tiles` pour la Zillominee (une valeur à la fois, les lignes d’un élément à tour de rôle).

```yaml
zilloscope_mode:
  - platform: zilloscope_mode_tiles
    name: social
    view: megazillo_tiles
    items:
      - label: YouTube                        # one row: its options at the item's level
        entity_id: sensor.my_channel_views
        icon: youtube_views_48.gif            # its file in assets/icons/, at the view's size
        format: { compact: true, decimals: 2, locale: fr }
      - label: Claude
        icon: claude_usage_48.gif
        show_if: { entity_id: binary_sensor.claude_active, state: "on" }
        rows:
          - label: Session
            entity_id: sensor.claude_usage_session
            style: gauge
            min: 0
            max: 100
            thresholds: [ { above: 70, color: "#ff9000" }, { above: 90, color: "#ff2020" } ]
            detail: { entity_id: sensor.claude_reset_session, format: { countdown: true, duration: units } }
```

| Option | Où | Rôle |
|---|---|---|
| `label`, `icon` | élément | son titre ; son icône par le nom de son fichier dans le `icons_dir` de l’afficheur (`youtube_views_48.gif`, un GIF ou un PNG à la taille de la vue) ; ou `{ name, source, file }` : `source` `compiled`, `url`, `storage` ou `sd` ; `name` le nom de son fichier (`compiled` : dans `icons_dir` ; `url` : sous `base_url`), ou pour `storage` et `sd` le nom sous lequel elle a été envoyée depuis la page de l’afficheur, sans extension ; `file` l’adresse où la prendre à la place (entière, ou un fichier sous `base_url`), ou le nom sous lequel l’afficheur la garde |
| `name` | élément | le nom par lequel Home Assistant le choisit (le service `item`, le `item_sensor`) ; son `label` par défaut, puis `item <n>` ; un par élément |
| `dwell`, `transition` | élément | son temps à l’écran ; la transition qui l’amène (`cut`, `slide_left`, `slide_up`, `fade`, `wipe`, `dissolve`) |
| `show_if` | élément | `entity_id` (et `attribute`) avec `state`, `states`, ou `above` et/ou `below` |
| `rows` | élément | ses lignes, autant que la vue en montre au plus ; sans elles, l’élément est une seule ligne |
| `entity_id`, `attribute` | ligne | la valeur : l’état de l’entité, ou l’un de ses attributs |
| `format` | ligne | `locale` (`en`, `fr`), `decimals`, `scale`, `compact`, `thousands`, `duration` (`units`, `clock`), `countdown`, `prefix`, `suffix` |
| `states` | ligne | un texte par état (`{ on: Open }`) |
| `label`, `unit` | ligne | son libellé ; son unité (`auto` : le `unit_of_measurement` de l’entité) |
| `color`, `thresholds` | ligne | sa couleur ; la couleur du plus haut `above` sous la valeur |
| `style`, `min`, `max` | ligne | `value` ou un autre style de la vue (`gauge` et `bar` demandent `min` et `max`) |
| `on_change`, `milestone` | ligne | l’animation d’un changement, parmi celles de la vue (`roll` si elle l’a) : `none`, `roll`, `count` (le mode compte le texte depuis la valeur d’avant, pendant le `change_ms` de la vue ; la jauge et la couleur des seuils suivent), `flash`, `bounce`, `celebrate` (exige `milestone` : un changement qui monte au-delà d’un multiple) |
| `detail` | ligne | une deuxième valeur, plus petite : `entity_id`, `attribute`, `format`, `states` |

`esphome config` refuse ce que la vue ne dessine pas : plus de lignes qu’elle n’en montre, un autre style ou une autre
animation, une icône quand elle n’en a pas, un fichier d’icône absent ou d’une autre taille ; et un `transition_ms` qui
n’est pas plus court que le `dwell` d’un élément ; une icône compilée ou téléchargée nommée sans l’extension de son
fichier, une icône gardée nommée avec une extension, une icône téléchargée sans adresse (ni `file` entier ni
`base_url`), un nom à la fois compilé et téléchargé, et une icône gardée sur l’afficheur sans sa page (`zilloscope_web:`). Le `storage:` de la page
(pour `storage`) et la carte mémoire (`zilloscope_sd:`, pour `sd`) sont dans le YAML du matériel : sans eux, l’icône
n’est jamais trouvée et rien n’est dessiné.

**Icônes téléchargées.** Une icône peut aussi venir d’une adresse plutôt que du firmware : `source: url`, pour une
icône ou pour toutes celles de l’afficheur (`zilloscope: icons: source: url`). L’appareil la télécharge (ESP32, http ou
https), et chaque miroir aussi (la page du simulateur par son serveur, la carte depuis le navigateur) : le même fichier
décodé par le même code, donc les mêmes pixels que l’icône compilée (un GIF, un PNG ou un JPEG de base, mis à la taille de la vue s’il
ne l’est pas : le journal de l’appareil et du simulateur avertit alors, `a 32 x 32 image, resized to 48 x 48`, car une
icône redimensionnée perd la netteté de ses pixels). Elle est récupérée au démarrage, quand on entre dans son mode, et quand le `reload_entity_id` du mode
change (un `input_text`, un `input_button` d’automatisation…) ; un serveur qui envoie un ETag répond aux demandes
suivantes par un 304 et rien n’est retéléchargé. Tant qu’elle n’est pas arrivée, rien n’est dessiné à sa place, et un
fichier impossible à récupérer ou à décoder laisse l’image déjà là (le journal de l’appareil dit pourquoi). L’adresse
d’un fichier servi par Home Assistant (`/config/www/icons/`) est `http://<home assistant>:8123/local/icons/<fichier>` ;
un miroir la charge depuis la page de la carte, un autre site doit donc l’autoriser (CORS : le
`raw.githubusercontent.com` de GitHub le fait).

```yaml
zilloscope:
  icons:
    base_url: http://homeassistant.local:8123/local/icons/   # where the files are, for source: url

zilloscope_mode:
  - platform: zilloscope_mode_tiles
    name: social
    view: megazillo_tiles
    reload_entity_id: input_button.reload_icons             # fetched again when it changes
    items:
      - entity_id: sensor.my_channel_views
        icon: { name: my_logo.gif, source: url }             # base_url + my_logo.gif
      - entity_id: sensor.github_stars
        icon: { name: stars, source: url, file: https://example.org/stars.png }   # a whole address
```

**Icônes gardées sur l’afficheur.** `source: storage` (la flash du `storage:` de sa page) ou `source: sd` (la carte
mémoire, `zilloscope_sd:`) : le fichier s’envoie depuis la section **Icons** de l’onglet Home de la page, sous le nom
de l’icône (ou `file:`), un GIF ou un PNG de 60 Ko au plus, gardé tel quel ; l’afficheur le décode là où il le montre,
à la taille de la vue (une autre taille est redimensionnée, avec le même avertissement dans le journal). Renvoyé sous son nom, il remplace aussitôt celui qui est montré, sur l’afficheur et sur la page.
Le miroir de la page le lit sur l’afficheur ; une carte le demande au relais de l’add-on, qui le lit sur l’afficheur
(l’option `relay` de la carte : `http://<ha>:8771/icon/<afficheur>?url=storage:<nom>`) ; une carte sans `relay` ne
dessine rien à sa place. Une carte apprend un nouveau fichier à sa demande suivante (le démarrage, l’entrée dans le
mode, `reload_entity_id`).

```yaml
zilloscope_web:
  storage: 512KB

zilloscope_mode:
  - platform: zilloscope_mode_tiles
    name: home
    view: megazillo_tiles
    items:
      - entity_id: sensor.my_channel_views
        icon: { name: my_logo, source: storage }              # sent from the page under "my_logo"
```

### Le mode media

Ce que jouent les lecteurs multimédias de Home Assistant : titre, artiste, album, état, progression, et le volume
pendant 2 s quand il change (`show_volume`). Les lecteurs qui jouent (ou chargent) sont montrés à tour de rôle,
chacun pendant son `dwell` ; quand aucun ne joue, ceux en pause ; aucun en pause non plus, l’écran « rien en lecture »
de la vue. Un lecteur choisi depuis Home Assistant (le service item, par son `name`, sinon son identifiant d’entité)
qui ne joue rien montre aussi cet écran.

```yaml
zilloscope_mode:
  - platform: zilloscope_mode_media
    name: media
    view: megazillo_media
    dwell: 10s
    players:
      - entity_id: media_player.living_room
      - entity_id: media_player.everywhere
        name: Everywhere        # shown, and chosen from Home Assistant by it; else its friendly_name is shown
        dwell: 12s              # a player may have its own dwell and transition
```

La progression est calculée à chaque pas, sans état, d’après `media_position`, `media_position_updated_at` et
`media_duration` : l’appareil, le simulateur et les miroirs montrent la même seconde au même pas. La vue de Megazillo est
`megazillo_media` (option `clock` : l’heure sur l’écran « rien en lecture »), celle de la Zillominee
`zillominee_media` (la même option, sans pochette) ; l’afficheur d’essai
(`tests/esphome/devices/testbed.yaml`) a `test_media`.

### Le mode flights

Les avions autour de la maison, venus de l’[intégration Zilloscope Flights](/fr/user/home-assistant/flights-integration) :
l’attribut `contract` de son capteur Display Feed (le contrat des vols `v1`). Le mode avance chaque avion le long de
son cap jusqu’à l’heure du pas et le fait glisser depuis la lecture précédente pendant `blend` ; la vue dessine un
radar, des fiches ou les deux. Les fiches passent à tour de rôle, chacune pendant son `dwell` : l’avion suivi d’abord
(l’intégration le choisit), puis les plus proches, `cards` au plus. Une lecture de plus de 150 s n’est pas montrée, et
la vue dit pourquoi il n’y a rien à montrer (pas encore de lecture, source injoignable ou limitée, interrupteur
Reading de l’intégration coupé, aucun avion).

```yaml
zilloscope_mode:
  - platform: zilloscope_mode_flights
    name: flights
    view: test_flights
    cards: 3
    dwell: 6s
    transition: slide_up
```

Sans état, en arithmétique entière : l’appareil, le simulateur et les miroirs dessinent les mêmes avions au même pas.
La vue de Megazillo est `megazillo_flights`, avec deux options qui se combinent, `radar` et `card` (toutes deux à
`true` par défaut, pas toutes deux à `false`) : les deux, le radar 64 × 64 et les fiches ; `card: false`, le radar
seul sur toute la largeur ; `radar: false`, la fiche seule en tableau des départs. Celle de la Zillominee est
`zillominee_flights` : la fiche (par défaut) ou le radar (`radar: true`), pas les deux ; l’afficheur d’essai (`tests/esphome/devices/testbed.yaml`) a `test_flights`.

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
