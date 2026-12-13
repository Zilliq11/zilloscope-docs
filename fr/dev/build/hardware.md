# Le matériel

Un afficheur Zilloscope est une matrice de LED pilotée par un ESP32 sous ESPHome. Le socle ne suppose ni une taille ni
un type de LED : le projet les déclare, et le YAML du matériel les relie. Les deux afficheurs du dépôt servent
d’exemples :

| | Zillominee | Megazillo |
|---|---|---|
| Taille | 35 × 25 | 192 × 64 |
| LED | 875 WS2815 (12 V, le protocole des WS2812), en serpentin | 6 dalles HUB75 64 × 32, P2,5 |
| Carte | ESP32 DevKit (`esp32doit-devkit-v1`) | Waveshare ESP32-S3-RGB-Matrix (ESP32-S3, 32 Mo de flash et 16 Mo de PSRAM octales) |
| Sortie ESPHome | `esp32_rmt_led_strip` + `addressable_light` | `hub75` ([La sortie HUB75](/fr/dev/build/hub75)) |
| Capabilities | aucune | horloge (RTC), son, micro, mouvement (IMU), carte SD |

## Des bandes de LED adressables

Une matrice de bandes WS2812 (ou compatibles) est une **lumière adressable** d’ESPHome, puis un **affichage**
`addressable_light` de la taille de l’afficheur :

```yaml
light:
  - platform: esp32_rmt_led_strip
    id: matrix_leds
    chipset: WS2812
    pin: GPIO25
    num_leds: 875
display:
  - platform: addressable_light
    id: matrix
    addressable_light_id: matrix_leds
    width: 35
    height: 25
    rotation: 180
    auto_clear_enabled: false   # the core writes whole frames
    update_interval: 60s        # the core pushes a frame at each step
    pixel_mapper: |-
      return x % 2 == 0 ? x * 25 + (24 - y) : x * 25 + y;
```

**Le câblage reste dans le matériel.** Le serpentin (`pixel_mapper`) et la rotation ne concernent que l’appareil : le
simulateur et les miroirs dessinent l’image telle quelle. C’est la seule lambda admise, dans le YAML du matériel, que
le simulateur ne lit pas.

**Combien de LED par sortie.** Une sortie envoie une LED en 30 µs (24 bits à 800 kbit/s), et termine l’image par un
reset de 0,28 ms. Le pas du socle dure 33 ms (30 images par seconde), et une image ne part qu’une fois la précédente
sortie : une sortie porte donc **environ 900 LED avec de la marge**. La Zillominee, 875 LED, soit 26,5 ms sur le fil,
tient ses 30 images. Le plafond est d’environ 1 090 LED, mais sans marge : un pas en retard fait attendre l’image.

Le fil et le processeur travaillent en même temps : ESPHome copie l’image, le RMT l’envoie en arrière-plan, et le
processeur dessine déjà la suivante. À cette taille, le dessin compte peu : de 0,04 à 0,6 µs par pixel pour les effets
de Megazillo sur l’ESP32-S3 ([Rapide sur l’ESP32](/fr/dev/custom/component-performance)). Pour plus de LED, l’image
se partage entre plusieurs sorties, qui envoient en même temps (un canal RMT chacune) et qu’une lumière `partition`
d’ESPHome réunit en une seule. ESPHome accepte au plus 65 535 LED par sortie, mais une image prendrait alors 1,97 s
sur le fil, et son dessin plusieurs dizaines de millisecondes : c’est une limite du logiciel, pas une taille utilisable.

La carte conseillée : la Waveshare ESP32-S3-RS485-WLED ([La carte](#la-carte)).

## Des dalles HUB75

Des dalles HUB75 en chaîne, pilotées par le composant `hub75` d’ESPHome : voir [La sortie HUB75](/fr/dev/build/hub75).
La carte conseillée : la Waveshare ESP32-S3-RGB-Matrix ([La carte](#la-carte)).

## La carte

### Les cartes conseillées

Une carte par sorte d’afficheur, toutes deux en ESP32-S3 avec de la PSRAM octale :

| Afficheur | Carte | Pourquoi |
|---|---|---|
| des dalles HUB75 | [Waveshare ESP32-S3-RGB-Matrix](https://www.waveshare.com/esp32-s3-rgb-matrix.htm) | celle de Megazillo : elle s’enfiche sur la dalle et porte une horloge sur pile, une IMU, un lecteur microSD, un haut-parleur et des micros ; 32 Mo de flash, 16 Mo de PSRAM |
| des bandes ou des matrices de LED adressables (WS2812, WS2815…) | [Waveshare ESP32-S3-RS485-WLED](https://www.waveshare.com/esp32-s3-rs485-wled.htm) | prête à monter : bornier 5–24 V, deux sorties de données en 5 V, fusible, boîtier pour rail (82 × 54 × 32 mm) ; 16 Mo de flash, 8 Mo de PSRAM |
| un petit afficheur à LED adressables | variante compacte : [Seeed XIAO ESP32S3 Sense](https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/) sur sa [LED Driver Board](https://www.seeedstudio.com/LED-Driver-Board-for-Seeed-Studio-XIAO-p-6451.html) | 63 × 30 mm, entrée 12 V, mais 2 A au plus en 12 V ; lecteur microSD et micro sur la Sense ; 8 Mo de PSRAM |

Les contrôleurs WLED courants (Gledopto, Athom, QuinLED) sont en ESP32 classique ou en ESP32-C3 : ils conviennent à
un petit afficheur (voir la puce, plus bas).

### La Waveshare ESP32-S3-RS485-WLED

Waveshare ne publie pas de schéma de cette carte : ses broches viennent de sa documentation et de son code d’exemple.

| Broche | Rôle |
|---|---|
| GPIO2, GPIO16 | les deux sorties de données, décalées à 5 V (`GPIO2'`, `GPIO16'` sur le bornier) : le `pin:` de `esp32_rmt_led_strip` |
| GPIO6 | l’alimentation des bandes (`VOUT−`) : **à 1**, sinon elles restent éteintes ; un `switch` lié à la lumière, comme le relais de la Zillominee |
| GPIO14, GPIO15 | le bus I²C de la carte (SCL, SDA) : codec ES8389 (0x10), micros ES7210 (0x40) |
| IO3, IO4 | libres, sur un connecteur SH1.0 en 3,3 V : un second bus I²C, pour une horloge ou un capteur ; IO3 est une broche de démarrage |
| GPIO7, 9, 45, 8, 10 | l’I²S de l’audio (MCLK, BCLK, WS, sortie vers l’ES8389, entrée depuis l’ES7210) ; GPIO46 allume l’ampli. GPIO45 et 46 sont des broches de démarrage |

- **Deux sorties** : environ 1 800 LED à 30 images par seconde avec de la marge (2 180 au plus).
- **8 A au plus** passent par les bornes `VOUT+` et `VOUT−` : au-delà, voir L’alimentation, plus bas.
- Ses capabilities sont **à confirmer sur la carte** :
  - `mic` : les micros de l’ES7210, par le composant `es7210` d’ESPHome ;
  - `speaker` : il attend un composant ESPHome pour l’ES8389, qui n’existe pas encore ;
  - `rtc`, `light`, `motion`, `presence` : un module I²C sur IO3 et IO4 ;
  - pas de lecteur microSD.

### La puce

| Puce | Pour |
|---|---|
| ESP32 | un petit afficheur (quelques centaines de LED) ; le firmware tient en 1,5 Mo par partition |
| ESP32-S3 avec PSRAM | un grand afficheur, des dalles HUB75 ; la PSRAM tient les images |

**Avec la PSRAM** (`psram:` dans le YAML), le socle y place de lui-même les blocs de 16 Ko et plus : ses images (un
canevas de 192 × 64 fait 36 Ko), les gros effets, la copie de l’image pour les dalles. La mémoire interne reste aux
pilotes, au Wi-Fi et au son. Le budget de dessin de chaque puce : [Rapide sur l’ESP32](/fr/dev/custom/component-performance).

Les fonctions matérielles optionnelles (horloge, lumière, micro, mouvement, présence, carte SD, haut-parleur) se
branchent comme **capabilities** ([Extensions et capabilities](/fr/dev/architecture/extensions)).

## L’alimentation

Le bloc `zilloscope:` estime la puissance tirée par chaque image, et borne la luminosité :

| Option | Rôle |
|---|---|
| `max_brightness` | la luminosité des dalles à 100 % dans Home Assistant (100 % = 255, le maximum du pilote) |
| `full_white_watts` | la puissance estimée d’une image blanche à pleine luminosité ; 0 : pas d’estimation |
| `power_gamma` | le gamma qu’applique le pilote des LED (1 : aucun), pour l’estimation |
| `max_watts` | le plus que le pilote laisse tirer, en watts (une limite de courant ; 0 : aucune) |

L’estimation de chaque image (`power_w` dans le simulateur) aide à choisir l’alimentation et `max_brightness` avant de
câbler. Mesurez ensuite la consommation réelle : Megazillo garde `max_brightness: 60%` en attendant la sienne. Côté
ESPHome, une limite de courant du pilote (`power_estimation` de la Zillominee) s’ajoute à celle du socle.

**Le courant des LED ne passe pas par la carte.** Une WS2815 tire environ 15 mA en 12 V en blanc plein : 875 LED, environ
13 A. La RS485-WLED en laisse passer 8 ; au-delà, l’alimentation va directement aux LED (aux deux bouts d’une longue
bande), et seules la donnée et la masse passent par la carte, masses reliées. Les dalles HUB75 se branchent de même sur
l’alimentation, pas sur la RGB-Matrix.

Le YAML du matériel d’un afficheur : [Les fichiers YAML](/fr/dev/build/yaml-layout).
