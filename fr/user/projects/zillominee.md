# Zillominee

La Zillominee est un petit afficheur de 35 × 25 LED pour Home Assistant, le premier de la famille Zilloscope. Son
firmware d’origine a été repris sur le socle Zilloscope : ses modes et ses effets gardent leurs noms d’origine
(`time`, `meteo`, `feu`, `neige`…).

![L’heure sur la Zillominee](/media/zillominee/cover.webp)

| | |
|---|---|
| **Créateur** | DrZoid |
| **Écran** | 35 × 25 pixels (875 LED) |
| **LED** | une bande WS2815 en 12 V, câblée en serpentin |
| **Carte** | ESP32 DOIT DevKit v1, sans PSRAM |
| **Alimentation** | 12 V, coupée par un relais quand l’écran s’éteint |
| **Firmware** | [zilloscope-sdk, `projects/zillominee/`](https://github.com/docteurzoidberg/zilloscope-sdk/tree/main/projects/zillominee) |

## Son histoire

::: info À compléter
L’histoire de l’afficheur, racontée par son créateur.
:::

## Le matériel

Les 875 LED forment une seule bande, repliée en 35 colonnes de 25 LED. Elle est câblée en serpentin par colonnes :
une colonne monte, la suivante descend. L’image est aussi tournée de 180°. Le YAML de l’appareil remet les pixels à
leur place ; le simulateur et la carte de Home Assistant dessinent l’image telle quelle.

Quelques particularités de la Zillominee, réglées dans son YAML :

- les WS2815 se pilotent avec le protocole des WS2812 ;
- l’alimentation suit l’écran : un relais l’allume avec la lumière et la coupe avec elle, et elle reste coupée au
  démarrage ;
- la luminosité de l’appareil est celle de sa lumière ESPHome (`light.zillominee_matrix`), et non le réglage de
  luminosité du socle ;
- une image toute blanche est plafonnée à environ 37 % de sa lumière, les images plus sombres ne sont pas touchées ;
- une correction gamma de 1,8, plus douce que celle d’ESPHome (2,8) : les couleurs sombres des écrans restent
  allumées.

## Sa configuration ESPHome

La Zillominee est décrite par deux fichiers YAML, dans le dépôt zilloscope-sdk :

| Fichier | Ce qu’il contient |
|---|---|
| [`zillominee.yaml`](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/projects/zillominee/esphome/devices/zillominee.yaml) | ce que l’appareil et son simulateur partagent : les écrans et leurs styles, les modes, les 24 effets, le dessin, les noms vus par Home Assistant |
| [`zillominee-esp32.yaml`](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/projects/zillominee/esphome/devices/zillominee-esp32.yaml) | le matériel : l’ESP32, la bande de LED, le relais, le Wi-Fi, l’API, la mise à jour par le réseau ; il inclut le premier fichier |

On compile et on flashe le second : voir [Flasher l’afficheur](/fr/user/firmware/flash).

La bande et la matrice, dans `zillominee-esp32.yaml` :

```yaml
light:
  - platform: esp32_rmt_led_strip
    id: matrix_leds
    name: Matrix
    chipset: WS2812        # le protocole des WS2815
    pin: GPIO25
    num_leds: 875
    gamma_correct: 1.8
    power_estimation:
      max_current_ma: 20000  # une image blanche à environ 37 %
    on_turn_on:
      - switch.turn_on: relay
    on_turn_off:
      - switch.turn_off: relay

display:
  - platform: addressable_light
    id: matrix
    addressable_light_id: matrix_leds
    width: 35
    height: 25
    rotation: 180
    # serpentin par colonnes : paires vers le haut, impaires vers le bas
    pixel_mapper: |-
      return x % 2 == 0 ? x * 25 + (24 - y) : x * 25 + y;
```

Le cœur de `zillominee.yaml`, l’afficheur et le style de ses écrans :

```yaml
zilloscope:
  project: zillominee
  display_id: matrix
  width: 35
  height: 25
  default_mode: time
  screens:
    notification: { type: zillominee_notification, style: banner }
    offline: { type: zillominee_offline, style: mast }
    # … le démarrage, l’attente, la mise à jour, le flux
```

Les fichiers complets sont commentés : la plupart des réglages y disent pourquoi ils sont là.

## Ses écrans et leurs styles

Plusieurs écrans de la Zillominee ont des styles au choix, réglés dans `zillominee.yaml`. L’heure, les notifications et
l’écran hors ligne gardent par défaut la ligne de couleurs de l’afficheur d’origine, le long du bord du bas ;
`scroller: false` la retire.

| Écran | Styles | Options |
|---|---|---|
| **L’heure** (mode `time`) | `digital` (par défaut) : les heures et les minutes, la barre des secondes, la date ; `analog` : un cadran et ses aiguilles, les chiffres empilés à droite | les couleurs des heures, des minutes, de la date et des secondes |
| **Une notification** | `banner` (par défaut) : une bande à la couleur du type de notification ; `icon` : une icône de 7 × 7 au-dessus du texte ; `big` : le texte en double taille, encadré | |
| **Hors ligne** (dans la carte de Home Assistant, quand l’appareil ne répond plus) | `mast` (par défaut) : une antenne qui cherche le signal ; `unplugged` : une prise débranchée ; `no_signal` : de la neige de télévision | |
| **La météo** (mode `meteo`) | un seul style | la vitesse des icônes, la couleur de la température par paliers |

Au démarrage, ZILLO puis MINEE tombent lettre par lettre, pendant 5 secondes.

Les modes de la Zillominee sont l’heure (`time`, au démarrage), la météo (`meteo`), les effets (`effects`), le
dessin (`paint`), ce que jouent les télévisions (`media`) et les avions autour de la maison (`flights` : le radar, et un avion qui passe au-dessus de la maison traverse l’écran). Les modes communs à tous les afficheurs sont décrits dans [Les modes](/fr/user/customize/modes).

## Ses effets

La Zillominee a 27 effets, tirés de 12 types d’effets dessinés pour sa taille. Deux viennent de l’afficheur
d’origine : `feu` et `matrice_origine`. Les autres sont nouveaux, souvent repris de Megazillo et
redessinés pour 35 × 25.

| Type | Effets |
|---|---|
| `fire` | `feu` |
| `aquarium` | `aquarium` |
| `sapin` | `sapin` |
| `snow` | `neige` |
| `aliens` | `aliens` |
| `aurora` | `aurora` |
| `matrix` | `matrice`, `matrice_glyphes`, `matrice_origine` |
| `plasma` | `plasma`, `plasma_arc_en_ciel`, `plasma_lave`, `plasma_neon` |
| `warp` | `warp`, `hyperespace`, `warp_tunnel`, `warp_arc_en_ciel` |
| `sunset` | `sunset`, `sunset_coucher`, `sunset_ville`, `sunset_mer` |
| `bricks` | `briques`, `briques_duel`, `briques_images` |
| `life` | `vie`, `vie_mandala`, `vie_machines` |

<div class="zs-effects">

![L’effet feu](/media/zillominee/effects/feu.webp) `feu`

![L’effet aquarium](/media/zillominee/effects/aquarium.webp) `aquarium`

![L’effet sapin](/media/zillominee/effects/sapin.webp) `sapin`

![L’effet neige](/media/zillominee/effects/neige.webp) `neige`

![L’effet aliens](/media/zillominee/effects/aliens.webp) `aliens`

![L’effet aurora](/media/zillominee/effects/aurora.webp) `aurora`

![L’effet matrice](/media/zillominee/effects/matrice.webp) `matrice`

![L’effet matrice_glyphes](/media/zillominee/effects/matrice-glyphes.webp) `matrice_glyphes`

![L’effet matrice_origine](/media/zillominee/effects/matrice-origine.webp) `matrice_origine`

![L’effet plasma](/media/zillominee/effects/plasma.webp) `plasma`

![L’effet plasma_arc_en_ciel](/media/zillominee/effects/plasma-arc-en-ciel.webp) `plasma_arc_en_ciel`

![L’effet plasma_lave](/media/zillominee/effects/plasma-lave.webp) `plasma_lave`

![L’effet plasma_neon](/media/zillominee/effects/plasma-neon.webp) `plasma_neon`

![L’effet warp](/media/zillominee/effects/warp.webp) `warp`

![L’effet hyperespace](/media/zillominee/effects/hyperespace.webp) `hyperespace`

![L’effet warp_tunnel](/media/zillominee/effects/warp-tunnel.webp) `warp_tunnel`

![L’effet warp_arc_en_ciel](/media/zillominee/effects/warp-arc-en-ciel.webp) `warp_arc_en_ciel`

![L’effet sunset](/media/zillominee/effects/sunset.webp) `sunset`

![L’effet sunset_coucher](/media/zillominee/effects/sunset-coucher.webp) `sunset_coucher`

![L’effet sunset_ville](/media/zillominee/effects/sunset-ville.webp) `sunset_ville`

![L’effet sunset_mer](/media/zillominee/effects/sunset-mer.webp) `sunset_mer`

![L’effet briques](/media/zillominee/effects/briques.webp) `briques`

![L’effet briques_duel](/media/zillominee/effects/briques-duel.webp) `briques_duel`

![L’effet briques_images](/media/zillominee/effects/briques-images.webp) `briques_images`

![L’effet vie](/media/zillominee/effects/vie.webp) `vie`

![L’effet vie_mandala](/media/zillominee/effects/vie-mandala.webp) `vie_mandala`

![L’effet vie_machines](/media/zillominee/effects/vie-machines.webp) `vie_machines`

</div>

Le sapin est propre à la Zillominee : un sapin illuminé dans la neige, que le traîneau du père Noël traverse toutes
les 18 secondes, avec les sprites du firmware d’origine.

Les trois effets `vie` sont le jeu de la vie de Conway, un nouveau plateau toutes les 15 secondes : trois colonies qui
se prennent du terrain, une rosace, et les motifs célèbres (un canon à planeurs, des vaisseaux, un pulsar).

Choisir, ajouter ou régler un effet : [Les effets](/fr/user/customize/effects).
