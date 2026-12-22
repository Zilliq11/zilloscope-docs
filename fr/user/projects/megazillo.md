# Megazillo

Megazillo est un afficheur mural de 192 × 64 pixels, fait de six dalles de LED HUB75, pour Home Assistant. C’est
l’afficheur de référence de ce site : les images de tous les guides viennent de lui.

![Le coucher de soleil de Megazillo](/media/megazillo/effects/sunset.webp)

| | |
|---|---|
| **Créateur** | DrZoid |
| **Écran** | 192 × 64 pixels (12 288 LED), 480 × 160 mm |
| **LED** | six dalles HUB75 de 64 × 32 au pas de 2,5 mm |
| **Carte** | Waveshare ESP32-S3-RGB-Matrix (ESP32-S3, 32 Mo de flash, 16 Mo de PSRAM octale) |
| **Boîtier** | 502 × 182 × 48 mm, imprimé en 3D, accroché au mur par deux trous de serrure |
| **Alimentation** | 5 V pris sur l’alimentation d’un PC, environ 40 W au pire |
| **Matériel et boîtier** | [docteurzoidberg/megazillo](https://github.com/docteurzoidberg/megazillo) |
| **Firmware** | [zilloscope-sdk, `projects/megazillo/`](https://github.com/docteurzoidberg/zilloscope-sdk/tree/main/projects/megazillo) |

## Son histoire

::: info À compléter
L’histoire de l’afficheur, racontée par son créateur.
:::

## Le matériel

Les six dalles forment trois colonnes sur deux rangées. La carte est placée derrière la dalle en haut à droite, et
une seule chaîne de nappes relie les dalles, en serpentin :

```
  haut gauche ◄── haut milieu ◄── haut droite ◄── carte
       │
       ▼
  bas gauche  ──► bas milieu  ──► bas droite
```

La rangée du bas est montée à l’envers. Ainsi, chaque nappe va d’une dalle à sa voisine, et des nappes courtes
suffisent. Le firmware remet l’image à l’endroit.

Deux particularités de ces dalles sont réglées dans le YAML de l’appareil :

- le vert et le bleu y sont échangés (ordre RBG) : les broches du vert et du bleu le sont aussi ;
- l’horloge HUB75 est à 16 MHz, soit 77 rafraîchissements par seconde. À 20 MHz, les effets les plus lourds
  laissaient les dalles noires jusqu’au redémarrage.

La carte apporte aussi des fonctions que Megazillo utilise :

| Fonction | Ce que Megazillo en fait |
|---|---|
| **Horloge sauvegardée** (puce RTC) | l’heure juste dès le démarrage, avant le réseau, quand sa pile est en place |
| **Carte microSD** | de la place pour les images de la page de l’afficheur |
| **Capteur de mouvement** (IMU) | les billes de l’effet `marbles` roulent quand on penche l’afficheur ; une tape sur le cadre passe à l’effet suivant |
| **Haut-parleur** | un son pour les notifications d’avertissement et d’alerte, sauf entre 22 h et 8 h |
| **Microphones** | le niveau sonore de la pièce, pour les effets et pour Home Assistant |

## Le boîtier

![Megazillo accroché au mur : cadre kaki, façade fumée](https://raw.githubusercontent.com/docteurzoidberg/megazillo/main/docs/images/render-hero.webp)

Le boîtier est imprimé en 3D sur une Snapmaker U1, dans un style rétro militaire :

- un cadre en PETG kaki, en quatre pièces assemblées par des languettes et des clés en queue d’aronde, sans aucune
  vis visible en façade ;
- une façade en acrylique fumé, posée contre les LED ;
- les dalles vissées sur un fond en PETG noir, en trois pièces, lui-même vissé au cadre ;
- l’entrée de l’alimentation sur le flanc droit, une embase LP-16 à quatre pôles.

Il a été conçu dans Fusion. Sa description technique (cotes, pièces, montage) et les fichiers d’impression sont
dans le [dépôt de Megazillo](https://github.com/docteurzoidberg/megazillo).

La [maquette 3D du boîtier](https://docteurzoidberg.github.io/megazillo/?lang=fr) se regarde dans le navigateur,
assemblée ou éclatée, chaque pièce nommée.

![Vue éclatée du boîtier, depuis l’arrière](https://raw.githubusercontent.com/docteurzoidberg/megazillo/main/docs/images/render-exploded.webp)

*Rendus Blender du design Fusion : « Megazillo » par DrZoid,
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr), tirés du
[dépôt de Megazillo](https://github.com/docteurzoidberg/megazillo).*

## L’alimentation

Megazillo prend son 5 V sur deux câbles Molex de l’alimentation d’un PC, par l’embase LP-16. Un fusible protège
chaque paire de fils, puis deux borniers WAGO répartissent le courant en étoile : trois câbles en Y vers les dalles,
deux dalles par câble, et un vers la carte. Il consomme environ 40 W au pire. Son YAML plafonne la luminosité à
60 % (`max_brightness`), et le pourcentage réglé dans Home Assistant s’applique à ce plafond.

## Sa configuration ESPHome

Megazillo est décrit par deux fichiers YAML, dans le dépôt zilloscope-sdk :

| Fichier | Ce qu’il contient |
|---|---|
| [`megazillo.yaml`](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/projects/megazillo/esphome/devices/megazillo.yaml) | ce que l’appareil et son simulateur partagent : les écrans, les modes, les 26 effets, les fonctions de la carte utilisées, les noms vus par Home Assistant |
| [`megazillo-waveshare.yaml`](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/projects/megazillo/esphome/devices/megazillo-waveshare.yaml) | le matériel : l’ESP32-S3 et sa PSRAM, les dalles HUB75, le Wi-Fi, l’API, la mise à jour par le réseau, les puces de la carte ; il inclut le premier fichier |

On compile et on flashe le second : voir [Flasher l’afficheur](/fr/user/firmware/flash).

Les dalles, dans `megazillo-waveshare.yaml` :

```yaml
display:
  - platform: hub75
    id: matrix
    panel_width: 64
    panel_height: 32
    layout_cols: 3
    layout_rows: 2
    layout: TOP_RIGHT_DOWN   # serpentin, rangée du bas à l’envers
    double_buffer: true
    bit_depth: 8
    clock_speed: 16MHZ       # pas 20 : les effets lourds éteignaient les dalles
    r1_pin: 4
    g1_pin: 6                # vert et bleu échangés (dalles RBG)
    b1_pin: 5
    r2_pin: 7
    g2_pin: 16
    b2_pin: 15
    a_pin: 18
    b_pin: 8
    c_pin: 3
    d_pin: 42
    e_pin: 9
    lat_pin: 40
    oe_pin: 2
    clk_pin: 41
    # …
```

Le cœur de `megazillo.yaml`, l’afficheur et ses fonctions :

```yaml
zilloscope:
  project: megazillo
  display_id: matrix
  width: 192
  height: 64
  default_mode: clock
  max_brightness: 60%
  capabilities:
    rtc: {}                       # l’horloge sauvegardée
    motion:
      on_tap: next_effect         # une tape : l’effet suivant
    sd: {}                        # la carte microSD
    speaker:
      notifications: [warning, alert]
      quiet_hours: { from: "22:00", to: "08:00" }
    mic: {}                       # les microphones
  # … les écrans, les noms des entités
```

Les fichiers complets sont commentés : la plupart des réglages y disent pourquoi ils sont là.

## Ses écrans

| L’horloge | La météo |
|---|---|
| ![L’horloge](/media/megazillo/views/clock.webp) | ![La météo](/media/megazillo/views/weather.webp) |

| Ce qui joue | Les avions autour de la maison |
|---|---|
| ![Ce que jouent les lecteurs de Home Assistant](/media/megazillo/views/media.webp) | ![Le radar et les fiches des avions](/media/megazillo/views/flights.webp) |

| Le démarrage | Une mise à jour |
|---|---|
| ![Le titre qui tombe au démarrage](/media/megazillo/screens/splash.webp) | ![La mise à jour par le réseau](/media/megazillo/screens/ota.webp) |

Les modes de Megazillo sont l’horloge (`clock`, au démarrage), la météo (`weather`), les effets (`effects`), le
dessin (`paint`), les valeurs de Home Assistant (`tiles`), ce que jouent ses lecteurs multimédias (`media`) et les avions autour de la maison (`flights`). Les modes communs à tous les afficheurs sont décrits dans [Les modes](/fr/user/customize/modes).

## Ses effets

Megazillo a 33 effets, tirés de 16 types d’effets. Un même type donne plusieurs effets avec des options
différentes : `sunset` donne par exemple un coucher de soleil derrière une ville, au-dessus de la mer, ou un soleil
qui se couche et se lève en boucle.

<div class="zs-effects">

![L’effet fire](/media/megazillo/effects/fire.webp) `fire`

![L’effet fire_fine](/media/megazillo/effects/fire-fine.webp) `fire_fine`

![L’effet fire_coarse](/media/megazillo/effects/fire-coarse.webp) `fire_coarse`

![L’effet bubbles](/media/megazillo/effects/bubbles.webp) `bubbles`

![L’effet aquarium](/media/megazillo/effects/aquarium.webp) `aquarium`

![L’effet aquarium_full](/media/megazillo/effects/aquarium-full.webp) `aquarium_full`

![L’effet snow](/media/megazillo/effects/snow.webp) `snow`

![L’effet crystals](/media/megazillo/effects/crystals.webp) `crystals`

![L’effet matrix](/media/megazillo/effects/matrix.webp) `matrix`

![L’effet matrix_origin](/media/megazillo/effects/matrix-origin.webp) `matrix_origin`

![L’effet trees](/media/megazillo/effects/trees.webp) `trees`

![L’effet aliens](/media/megazillo/effects/aliens.webp) `aliens`

![L’effet aurora](/media/megazillo/effects/aurora.webp) `aurora`

![L’effet warp](/media/megazillo/effects/warp.webp) `warp`

![L’effet hyperspace](/media/megazillo/effects/hyperspace.webp) `hyperspace`

![L’effet warp_tunnel](/media/megazillo/effects/warp-tunnel.webp) `warp_tunnel`

![L’effet warp_rainbow](/media/megazillo/effects/warp-rainbow.webp) `warp_rainbow`

![L’effet sunset](/media/megazillo/effects/sunset.webp) `sunset`

![L’effet sunset_cycle](/media/megazillo/effects/sunset-cycle.webp) `sunset_cycle`

![L’effet sunset_city](/media/megazillo/effects/sunset-city.webp) `sunset_city`

![L’effet sunset_sea](/media/megazillo/effects/sunset-sea.webp) `sunset_sea`

![L’effet sunset_all](/media/megazillo/effects/sunset-all.webp) `sunset_all`

![L’effet plasma](/media/megazillo/effects/plasma.webp) `plasma`

![L’effet plasma_lava](/media/megazillo/effects/plasma-lava.webp) `plasma_lava`

![L’effet plasma_neon](/media/megazillo/effects/plasma-neon.webp) `plasma_neon`

![L’effet marbles](/media/megazillo/effects/marbles.webp) `marbles`

![L’effet bricks](/media/megazillo/effects/bricks.webp) `bricks`

![L’effet bricks_duel](/media/megazillo/effects/bricks-duel.webp) `bricks_duel`

![L’effet bricks_pictures](/media/megazillo/effects/bricks-pictures.webp) `bricks_pictures`

</div>

L’effet `marbles` demande la capability motion : ici l’afficheur est penché à droite, puis à gauche, couché à plat et tourné en rond, redressé, puis tapoté.

Les trois effets `bricks` sont un casse-brique qui joue tout seul : un nouveau mur toutes les 45 secondes, toujours fini à temps.

![L’effet life](/media/megazillo/effects/life.webp) `life`

![L’effet life_mandala](/media/megazillo/effects/life-mandala.webp) `life_mandala`

![L’effet life_machines](/media/megazillo/effects/life-machines.webp) `life_machines`

Les trois effets `life` sont le jeu de la vie de Conway, un nouveau plateau toutes les 22 secondes : des colonies qui se
prennent du terrain, un kaléidoscope, et les motifs célèbres (canons à planeurs, vaisseaux, pulsars).

![L’effet plumber](/media/megazillo/effects/plumber.webp) `plumber`

L’effet `plumber` est un jeu de plateforme qui joue tout seul : un nouveau niveau toutes les 48 secondes, toujours
gagné, dans quatre mondes à tour de rôle (jour, grotte, forêt et château).

| Type | Effets |
|---|---|
| `fire` | `fire`, `fire_fine`, `fire_coarse` |
| `bubbles` | `bubbles` |
| `aquarium` | `aquarium`, `aquarium_full` |
| `snow` | `snow` |
| `crystals` | `crystals` |
| `matrix` | `matrix`, `matrix_origin` |
| `trees` | `trees` |
| `aliens` | `aliens` |
| `aurora` | `aurora` |
| `warp` | `warp`, `hyperspace`, `warp_tunnel`, `warp_rainbow` |
| `sunset` | `sunset`, `sunset_cycle`, `sunset_city`, `sunset_sea`, `sunset_all` |
| `plasma` | `plasma`, `plasma_lava`, `plasma_neon` |
| `marbles` | `marbles` |
| `bricks` | `bricks`, `bricks_duel`, `bricks_pictures` |
| `life` | `life`, `life_mandala`, `life_machines` |
| `plumber` | `plumber` |

Choisir, ajouter ou régler un effet : [Les effets](/fr/user/customize/effects).
