# La sortie HUB75

Megazillo pilote six dalles HUB75 de 64 × 32 (192 × 64 en tout) à **30 images par seconde** depuis un ESP32-S3. Cette
page dit comment, et ce qu’il en reste pour les effets.

## Le pilote

Le composant `hub75` d’ESPHome s’appuie sur la bibliothèque **esp-hub75**. ESPHome 2026.11.3 fournit la version 0.3.5,
dont les images ne peuvent vivre qu’en mémoire interne. La 0.4.0 peut les mettre en **PSRAM** (deux images, en double
tampon : 96 Ko chacune en 8 bits, 120 Ko en 10), à condition d’une PSRAM octale à 80 MHz.

Megazillo demande au moins la **0.4.2**, qui dessine les images entières dans l’ordre des tampons du DMA (un changement venu du
fork de Megazillo, fusionné en amont : [esp-hub75 #201](https://github.com/esphome-libs/esp-hub75/pull/201)) : en 8 bits, une image passe aux dalles en **13,7 ms** au lieu de 29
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
        ref: f999651036e8b788893fb21ee468c7519bde1923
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

Avec l’option, plus de bits par couleur donnent plus de niveaux, surtout dans le sombre. Megazillo tourne en
**10 bits** :

| Par couleur, avec l’option | 8 bits | 10 bits (Megazillo) | 12 bits |
|---|---|---|---|
| niveaux, sur 256 valeurs, à la luminosité habituelle de Megazillo (30 %) | 174 | **236** | 253 |
| dont pour les valeurs 0 à 63 | 12 | **44** | 61 |
| rafraîchissements par seconde, à 16 MHz | 77 | 72 | 69 |
| blanc moins lumineux d’environ (calculé) | 6 % | 11 % | 16 % |

Les niveaux et les rafraîchissements en 8 et 10 bits viennent du signal de sortie mesuré sur la carte, ceux en 12 bits
sont calculés ; la lumière elle-même n’a pas été mesurée. À l’œil, les traînées sombres des feux d’artifice sont
nettement mieux en 10 bits qu’en 8, et seulement un peu mieux en 12. À la luminosité la plus basse, les bits les plus
courts ne se distinguent plus : 210 niveaux en 10 bits à 10 %.

Au-dessus de 8 bits, esp-hub75 quitte son dessin rapide des images entières et revient au dessin pixel par pixel : sur
un banc sans le socle, une image en 10 bits mettait 35 ms à atteindre les dalles, trop pour 30 images par seconde. Le
fork de Megazillo dessine les images entières de la façon rapide jusqu’à 12 bits : 12 ms en 10 bits, contre 9 en 8.

Ni l’option ni ce dessin ne sont encore dans esp-hub75. **Pour l’instant**, Megazillo prend le pilote dans son fork (la
0.4.2, les changements fusionnés depuis et ces deux-là) ; il reviendra à une version d’esp-hub75 une fois qu’ils seront
fusionnés en amont.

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
    bit_depth: 10
    clock_speed: 16MHZ
    auto_clear_enabled: false      # the core writes whole frames
    update_interval: never         # the core pushes a frame at each step
```

| Réglage | Pourquoi |
|---|---|
| `update_interval: never`, `auto_clear_enabled: false` | le socle pousse une image entière à chaque pas |
| pas de `brightness:` | le socle règle la luminosité (`max_brightness` × le pourcentage de Home Assistant, 0 éteint) |
| `double_buffer: true`, `bit_depth: 10` | pas de déchirure ; 10 bits par couleur, 236 niveaux (plus haut) |

## L’horloge et ses limites

L’horloge HUB75 règle la vitesse de rafraîchissement des dalles, et ce que le DMA lit en PSRAM :

| Horloge | Rafraîchissements par seconde | Image vers les dalles | Résultat |
|---|---|---|---|
| 20 MHz | 96 | 11,6 ms | un effet qui travaille beaucoup la PSRAM (plasmas, bulles) affamait le DMA : la sortie s’arrêtait, les dalles restaient noires jusqu’au redémarrage |
| **16 MHz** | 77 en 8 bits, 72 en 10 | 13,7 ms en 8 bits | la sortie ne s’est jamais arrêtée |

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

Dans la boucle de l’appareil, par image, mesuré en 8 bits : la sortie HUB75 13,7 ms (15,4 au pire), le tick du socle
environ 3 ms, les autres composants environ 1,5 ms (dont la lecture de la centrale inertielle, 0,64 ms). Il reste
environ 14 ms pour un effet : visez **moins de 12 ms** ([Rapide sur l’ESP32](/fr/dev/custom/component-performance)). La
boucle tourne en continu, sans la pause d’ESPHome ([Pas et déterminisme](/fr/dev/architecture/steps-and-determinism)).

En 10 bits la sortie est plus longue (environ 3 ms de plus sur le banc ; pas mesurée dans la boucle), et c’est la
**pire** image d’un effet qui compte. Deux effets de Megazillo rataient des pas en 10 bits et ont été allégés, à pixels
identiques : `life`, à 9 ms en moyenne mais dont la pire image prenait 17 ms (0,4 % de ses pas en retard ; 5,5 ms et 9
depuis), et la Terre d’`orrery_orbit`, à 12,5 ms par image (1,3 % en retard ; 11,9 ms depuis, et plus aucun). La Terre
est l’image la plus lourde de l’afficheur, avec peu de marge ; les autres effets mesurés, dont la pire image reste sous
13 ms, ne ratent aucun pas.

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

En 10 bits, comme tourne Megazillo, le rafraîchissement est 6 % plus bas (72 par seconde pour 12 288 pixels) et la
sortie plus longue : les deux limites arrivent un peu plus tôt.

Au-delà : `bit_depth: 6` ou `7` fait remonter fortement le rafraîchissement, au prix de dégradés moins fins.

Le fork et la demande de fusion vers esp-hub75 : [Ce qui vient d’ailleurs](/fr/dev/appendix/upstream).
