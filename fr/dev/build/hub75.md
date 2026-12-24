# La sortie HUB75

Megazillo pilote six dalles HUB75 de 64 × 32 (192 × 64 en tout) à **30 images par seconde** depuis un ESP32-S3. Cette
page dit comment, et ce qu’il en reste pour les effets.

## Le pilote

Le composant `hub75` d’ESPHome s’appuie sur la bibliothèque **esp-hub75**. ESPHome 2026.11.3 fournit la version 0.3.5,
dont les images ne peuvent vivre qu’en mémoire interne. La 0.4.0 peut les mettre en **PSRAM** (deux images de 96 Ko en
8 bits, double tampon), à condition d’une PSRAM octale à 80 MHz.

Megazillo demande au moins la **0.4.2**, qui dessine les images entières dans l’ordre des tampons du DMA (un changement venu du
fork de Megazillo, fusionné en amont : [esp-hub75 #201](https://github.com/esphome-libs/esp-hub75/pull/201)) : une image passe aux dalles en **13,7 ms** au lieu de 29
à l’horloge de 16 MHz.

```yaml
esp32:
  variant: esp32s3
  flash_mode: opi
  framework:
    type: esp-idf
    components:
      - name: esphome/esp-hub75
        source: https://github.com/docteurzoidberg/esp-hub75.git   # temporary, see below
        path: components/hub75
        ref: 6c7311cc96c28b9af4b9ff90c087ab8863d598c7
    sdkconfig_options:
      CONFIG_HUB75_EXTERNAL_FRAMEBUFFERS: y
      CONFIG_HUB75_LSB_OE_WEIGHTING: y

psram:
  mode: octal
  speed: 80MHz
```

ESPHome signale un conflit de version : il est attendu, jusqu’à ce qu’ESPHome fournisse lui-même une version assez
récente.

### Le nombre de couleurs

Pour rafraîchir les dalles assez souvent, le pilote n’envoie qu’une fois les bits les plus faibles de chaque couleur, et
les allume tous aussi longtemps : des 256 valeurs d’une couleur, il reste **33** niveaux sur Megazillo, et les dégradés
montrent des bandes. L’option `HUB75_LSB_OE_WEIGHTING` allume chacun de ces bits deux fois moins longtemps que le
suivant : **174** niveaux, au même rafraîchissement et avec le même temps de sortie, pour un blanc environ 6 % moins
lumineux.

L’option n’est pas encore dans esp-hub75. **Pour l’instant**, Megazillo prend le pilote dans son fork (la 0.4.2, les
changements fusionnés depuis et cette option) ; il reviendra à une version d’esp-hub75 une fois le changement fusionné en amont.

## L’affichage

```yaml
display:
  - platform: hub75
    id: matrix
    panel_width: 64
    panel_height: 32
    layout_cols: 3
    layout_rows: 2
    layout: TOP_RIGHT_DOWN
    double_buffer: true
    bit_depth: 8
    clock_speed: 16MHZ
    auto_clear_enabled: false      # the core writes whole frames
    update_interval: never         # the core pushes a frame at each step
```

| Réglage | Pourquoi |
|---|---|
| `update_interval: never`, `auto_clear_enabled: false` | le socle pousse une image entière à chaque pas |
| pas de `brightness:` | le socle règle la luminosité (`max_brightness` × le pourcentage de Home Assistant, 0 éteint) |
| `double_buffer: true`, `bit_depth: 8` | pas de déchirure ; 8 bits par couleur |

## L’horloge et ses limites

L’horloge HUB75 règle la vitesse de rafraîchissement des dalles, et ce que le DMA lit en PSRAM :

| Horloge | Rafraîchissements par seconde | Image vers les dalles | Résultat |
|---|---|---|---|
| 20 MHz | 96 | 11,6 ms | un effet qui travaille beaucoup la PSRAM (plasmas, bulles) affamait le DMA : la sortie s’arrêtait, les dalles restaient noires jusqu’au redémarrage |
| **16 MHz** | 77 | 13,7 ms | les 33 effets tiennent |

Megazillo tourne à 16 MHz. Un effet qui déplace beaucoup de mémoire se regarde sur les dalles, pas seulement au
chronomètre : la boucle ne voit rien quand la sortie s’arrête.

## La chaîne des dalles

La chaîne, vue de face, part de la dalle en haut à droite, passe en haut au milieu, en haut à gauche, puis en bas à
gauche, en bas au milieu, en bas à droite ; la rangée du bas est montée **à l’envers** (des nappes courtes). C’est
`layout: TOP_RIGHT_DOWN`. Si la rangée du bas était droite, alimentée de haut à gauche vers bas à droite :
`TOP_LEFT_DOWN_ZIGZAG`.

**Les couleurs.** Les dalles de Megazillo prennent le vert et le bleu inversés (ordre RBG : l’ambre `#ffb000`
s’affichait rose) : les broches G de la carte vont au bleu, les B au vert, dans le YAML.

## Le budget qui reste

Dans la boucle de l’appareil, par image : la sortie HUB75 13,7 ms (15,4 au pire), le tick du socle environ 3 ms, les
autres composants environ 1,5 ms (dont la lecture de la centrale inertielle, 0,64 ms). Il reste environ 14 ms pour un
effet : visez **moins de 12 ms** ([Rapide sur l’ESP32](/fr/dev/custom/component-performance)). La boucle tourne en
continu, sans la pause d’ESPHome ([Pas et déterminisme](/fr/dev/architecture/steps-and-determinism)).

## Combien de dalles

Sur la Waveshare ESP32-S3-RGB-Matrix, en 8 bits à 16 MHz, avec des dalles 64 × 32 en balayage 1/16, deux limites
tombent au même endroit : **environ 16 000 pixels, soit 8 dalles** (256 × 64). Megazillo, avec ses 6, garde de la
marge. Ce sont des estimations, tirées des mesures de Megazillo :

- **Le rafraîchissement.** Le DMA envoie en continu un nombre fixe de pixels par seconde, à horloge, profondeur et
  balayage donnés : 77 rafraîchissements par seconde pour 12 288 pixels à 16 MHz, 96 à 20 MHz. Chaque dalle de plus
  les fait baisser d’autant. Vers 15 800 pixels à 16 MHz, ou 19 700 à 20 MHz, on passe sous 60 Hz, et les dalles
  commencent à scintiller (8 dalles : 58 Hz ; 12 dalles : 38 Hz). Ce que le DMA lit en PSRAM dépend de l’horloge, pas
  du nombre de dalles.
- **Le processeur, à chaque pas de 33 ms.** La sortie HUB75 coûte environ 1,1 µs par pixel (13,7 ms pour 12 288) :
  c’est la copie de l’image et sa conversion en plans de bits. S’y ajoutent l’effet (de 0,04 à 0,6 µs par pixel), le
  tick du socle et les autres composants (environ 4,5 ms). Tous les effets tiennent donc jusqu’à environ 16 000
  pixels, et les plus légers jusqu’à 21 000 à 25 000. C’est à mesurer : le tick du socle peut grandir avec l’image.

Au-delà : `bit_depth: 6` ou `7` fait remonter fortement le rafraîchissement, au prix de dégradés moins fins.

Le fork et la demande de fusion vers esp-hub75 : [Ce qui vient d’ailleurs](/fr/dev/appendix/upstream).
