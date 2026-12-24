# Les modes

Les modes d’un afficheur se choisissent dans le YAML partagé de son projet, sans écrire de code :
`projects/megazillo/esphome/devices/megazillo.yaml` pour Megazillo. Après un changement, [mettez à
jour](../firmware/update) l’afficheur, puis copiez le nouveau module de la carte dans Home Assistant.

## Choisir les modes

```yaml
zilloscope:
  default_mode: clock

zilloscope_mode:
  - platform: zilloscope_mode_clock
    name: clock
    view: megazillo_clock
  - platform: zilloscope_mode_weather
    name: weather
    entity_id: weather.home
    view: megazillo_weather
  - platform: zilloscope_mode_effects
    name: effects
```

| Réglage | Rôle |
|---|---|
| l’ordre de la liste | l’ordre de `mode_next` et `mode_prev` |
| `name` | le nom du mode dans Home Assistant (services, entité **Current Display Mode**) |
| `default_mode` | le mode montré au démarrage ; sans lui, le premier de la liste |
| `view` | le dessin du mode, propre au projet |

Un nom s’écrit en minuscules, chiffres et `_`, 24 caractères au plus. `stream` et `none` sont réservés. Retirer un
mode de la liste le retire de l’afficheur ; il en faut au moins un.

## L’horloge

Le mode `zilloscope_mode_clock` n’a pas d’option à lui : l’heure vient de Home Assistant, et sa vue la dessine. La
vue de Megazillo n’a pas d’option non plus :

![L’horloge de Megazillo : l’heure, la ligne des secondes, la date](/media/megazillo/views/clock.webp)

Celle de la Zillominee en a :

```yaml
  - platform: zilloscope_mode_clock
    name: time
    view: { type: zillominee_clock, style: analog }
```

| Option de `zillominee_clock` | Rôle |
|---|---|
| `style` | `digital` (par défaut) ou `analog` |
| `hour_color`, `min_color`, `date_color`, `second_color` | les couleurs, en `"#RRGGBB"` (entre guillemets : `#` commence un commentaire en YAML) ; `date_color` pour le style `digital` |
| `scroller` | la ligne de couleurs en bas de l’écran (oui par défaut) |

## La météo

Le mode `zilloscope_mode_weather` montre le temps qu’il fait et la température, avec une icône animée pour chaque
temps. Sur Megazillo :

![La vue météo de Megazillo : soleil, pluie, orage, neige, brouillard, puis nuit claire](/media/megazillo/views/weather-conditions.webp)

| Option | Rôle |
|---|---|
| `entity_id` | l’entité météo de Home Assistant (`weather.…`) : le temps et la température |
| `low_entity_id`, `high_entity_id` | en option, deux capteurs pour la température la plus basse et la plus haute du jour |

L’entité doit exister dans votre Home Assistant, sinon le mode affiche « -- ». La vue de la Zillominee règle en plus
la vitesse des icônes (`speed`) et la couleur de la température par paliers (`temp_colors`).

## Les tuiles

Le mode `zilloscope_mode_tiles` montre des valeurs de Home Assistant à tour de rôle, chaque élément avec son icône :
les vues YouTube, les étoiles GitHub, l’usage de Claude, l’avancement d’une impression 3D, le Wi-Fi de l’afficheur. Megazillo l’a (vue
`megazillo_tiles`) : l’icône à gauche, la valeur aussi grande qu’elle tient à droite, ou deux lignes avec leurs jauges ;
une valeur qui change est animée.

![Les tuiles de Megazillo, avec des valeurs inventées : vues YouTube, étoiles GitHub, usage de Claude, impression 3D](/media/megazillo/views/tiles.webp)

```yaml
  - platform: zilloscope_mode_tiles
    name: tiles
    view: megazillo_tiles
    items:
      - label: YouTube
        entity_id: sensor.youtube_views
        icon: youtube_views_48.gif
        unit: views
        format: { thousands: true, locale: fr }
      - label: U1 printing
        icon: print_progress_48.gif
        show_if: { entity_id: sensor.u1_state, states: [printing, paused] }
        rows:
          - label: Progress
            entity_id: sensor.u1_progress
            format: { decimals: 0, suffix: "%" }
            style: gauge
            min: 0
            max: 100
            detail: { entity_id: sensor.u1_time_left, format: { duration: units } }
      - label: Wi-Fi
        entity_id: sensor.megazillo_wifi_signal
        icon: { name: wifi_signal, source: storage }   # sent from the display's page
        format: { decimals: 0, suffix: " dBm" }
```

| Réglage | Rôle |
|---|---|
| `items` | les valeurs montrées à tour de rôle ; un élément dont les valeurs sont indisponibles est sauté |
| `icon` | l’icône de l’élément, par le nom de son fichier dans le `assets/icons/` du projet (`youtube_views_48.gif`, à la taille de la vue : 48 × 48 sur Megazillo) ; ou téléchargée depuis une adresse, `{ name: my_logo.gif, source: url, file: http://homeassistant.local:8123/local/icons/my_logo.gif }`, par l’afficheur et par chaque carte, de nouveau quand `reload_entity_id` change ; ou gardée sur l’afficheur, `{ name: my_logo, source: storage }` (ou `sd`, la carte mémoire), envoyée depuis la section **Icons** de l’onglet Home de sa page |
| `format` | la façon d’écrire la valeur : `thousands`, `decimals`, `compact` (`1,23 M`), `locale` (`fr` : une virgule), `duration`, `countdown` |
| `rows` | deux valeurs dans un élément, chacune avec son libellé, sa jauge et un détail plus petit |
| `on_change` | l’animation d’une valeur qui change : `roll` (ses chiffres roulent comme un compteur, par défaut), `count` (elle compte de l’ancienne valeur à la nouvelle, sa jauge avec elle), `flash`, `bounce` (l’icône saute), `celebrate` avec `milestone` (des confettis quand elle passe un multiple : `milestone: 1000000` pour le million de vues), `none` |
| `show_if` | l’élément seulement quand une entité est dans l’un de ces états |
| `dwell`, `transition` | le temps de chaque élément à l’écran (`8s`), et la façon dont le suivant arrive (`slide_left`, `fade`, `dissolve`…) |

Avec `on_change: celebrate` et `milestone: 1000000`, le compteur qui passe son million :

![Un compteur sur Megazillo : ses chiffres roulent, puis des confettis au passage du million](/media/megazillo/views/tiles-change.webp)

Home Assistant peut montrer un élément et arrêter la rotation : le capteur **Current Item**, l’interrupteur
**Item Rotation**, le service `item` avec le `label` de l’élément (ou son `name:`, quand deux éléments ont le même
`label`) ([Les services](../home-assistant/services#les-elements)).

La Zillominee a aussi une vue pour lui (`zillominee_tiles`), absente de sa propre configuration pour ménager la flash
de l’ESP32. Elle montre une valeur à la fois : l’icône 8 × 8 centrée en haut, la valeur dessous (dans la police 3 × 5 quand elle est trop large, défilante au-delà), son libellé et son détail en bas ; un
élément de deux lignes les montre à tour de rôle. Ses icônes sont les fichiers `_8.gif`. Un élément montré seulement
quand quelque chose ne va pas, ici l’alarme du poêle à granulés, avec un texte pour chacun de ses états :

```yaml
      - label: Stove
        icon: stove_alarm_8.gif
        show_if:
          entity_id: sensor.poele_salon_alarmes
          states: [failed_ignition, no_pellets, open_pellet_compartment, thermal_safety]
        rows:
          - label: Stove
            entity_id: sensor.poele_salon_alarmes
            color: "#ff2020"
            states: { failed_ignition: IGNITION, no_pellets: NO PELLETS, open_pellet_compartment: HATCH OPEN, thermal_safety: OVERHEAT }
```

Toutes les options : [la référence du YAML](/fr/dev/reference/yaml#le-mode-tiles). Les nouvelles icônes se dessinent
dans le style de la série (`tools/icons/`) ; l’icône Wi-Fi à envoyer depuis la page est `projects/megazillo/assets/icons/wifi_signal_48.gif`.

## Les médias

Le mode `zilloscope_mode_media` montre ce que jouent les lecteurs multimédias de Home Assistant : le titre, l’artiste,
l’album, l’état (en lecture, en pause, en chargement) et la progression, et le volume pendant 2 secondes quand il
change. Megazillo l’a (vue `megazillo_media`) : la pochette à gauche (avec `cover: true` ; sinon, ou pendant qu’elle se charge, une note), les textes
à droite, un titre long qui défile, puis le temps écoulé, la barre et la durée ; une radio, qui n’a pas de durée,
montre un petit égaliseur. La Zillominee l’a aussi (vue `zillominee_media`, sans pochette) : un disque qui tourne avec
le morceau (arrêté en pause), son étiquette d’une couleur tirée du titre, ses sillons extérieurs éclairés par le son ;
le titre traverse l’écran une fois, la dernière ligne montre la progression en ambre (un reflet qui la parcourt pour
une radio).

![La vue média de Megazillo : un morceau, puis une radio, chacun avec sa pochette](/media/megazillo/views/media.webp)

```yaml
  - platform: zilloscope_mode_media
    name: media
    view: megazillo_media
    cover: true
    players:
      - entity_id: media_player.tv_salon
      - entity_id: media_player.tv_chambre
```

Les lecteurs à montrer sont ceux d’autres pièces : ce que jouent les lecteurs de l’afficheur lui-même (le lecteur
DLNA de l’add-on, celui de Music Assistant qui passe par lui) arrive sur l’afficheur en flux de pixels, et le mode
`stream` prend alors la main. Son haut-parleur, lui, ne donne ni titre ni pochette :
[Le lecteur multimédia du haut-parleur](../home-assistant/media-player#voir-le-titre-et-la-pochette) dit comment les avoir.

| Réglage | Rôle |
|---|---|
| `players` | les lecteurs montrés, 8 au plus : ceux qui jouent sont montrés à tour de rôle, chacun pendant son `dwell` ; quand aucun ne joue, ceux en pause ; aucun en pause non plus, l’écran « rien en lecture » |
| `name` | le nom du lecteur à l’écran, et celui par lequel Home Assistant le choisit ; sans lui, l’écran montre son nom dans Home Assistant |
| `show_volume` | le volume pendant 2 secondes quand il change (`true`) |
| `cover` | la pochette du lecteur (`false`) : téléchargée à la taille de la vue, son carré central, montrée jusqu’à l’arrivée de celle du morceau suivant ; aucune quand le lecteur n’en donne pas. Megazillo : 48 × 48 à gauche ; la Zillominee : l’étiquette du disque (9 × 9), la lumière des sillons de la couleur de la pochette |
| `dwell`, `transition` | le temps de chaque lecteur à l’écran (`8s`) quand plusieurs jouent, et la façon dont le suivant arrive |
| `view: { type: megazillo_media, clock: true }` | Megazillo : l’heure sur l’écran « rien en lecture » (la vue `zillominee_media` de la Zillominee a la même option) |

La progression est calculée par l’afficheur d’après ce que publie Home Assistant (`media_position`, et l’heure où elle
a été lue) : elle avance par secondes entières, et un lecteur qui ne publie pas de position montre `-:--`. Home
Assistant choisit un lecteur comme il choisit un élément ([Services](../home-assistant/services#les-elements)). Le
mode ne vient pas seul quand la musique démarre : une automatisation s’en charge
([Automatisations](../home-assistant/automations#quand-la-musique-joue)).

L’afficheur va chercher la pochette chez Home Assistant, à l’adresse qu’il trouve seul (celle d’où Home Assistant se
connecte, port 8123) ; en HTTPS, sur un autre port ou derrière un proxy, donnez-la dans `homeassistant_url:` du bloc
`zilloscope:`. Une carte la prend aussi chez Home Assistant, et le simulateur à l’adresse de `ZS_HA_URL` (dans un
conteneur, d’où il ne voit pas celle de Home Assistant). Une pochette JPEG se décode au fil du téléchargement, quelques kilo-octets tenus : la Zillominee, qui n’a pas la
mémoire d’une photo entière, en montre une aussi (une image d’un autre format est lue en entier, et refusée si elle est
trop grande). La pochette est une photo : elle arrive une seconde ou deux
après le changement de morceau, et chaque écran (l’afficheur, une carte) la montre dès qu’il l’a.

Toutes les options : [la référence YAML](/fr/dev/reference/yaml#le-mode-media).

## Les avions

Le mode `zilloscope_mode_flights` montre les avions qui volent autour de la maison, lus par
[l’intégration Zilloscope Flights](../home-assistant/flights-integration) de Home Assistant. Chaque avion avance sur
sa route entre deux lectures, dans la couleur de son altitude : vert sous 3 000 ft, vert-jaune sous 10 000, orange
sous 25 000, rouge au-dessus, gris au sol ; une urgence est toujours en rouge. Les fiches passent à tour de rôle :
l’avion que suit l’intégration d’abord, puis les plus proches.

Megazillo l’a (vue `megazillo_flights`), en trois mises en page choisies par deux options, `radar` et `card` :

| Mise en page | Ce qu’elle montre |
|---|---|
| les deux (par défaut) | le radar à gauche, à droite les fiches : indicatif, type, compagnie, route, altitude avec une flèche quand l’avion monte ou descend, vitesse, distance et direction ; « OVERHEAD IN 40 S » clignote quand l’avion passera à moins de 2 km dans les 3 minutes. L’avion de la fiche montrée est cerclé sur le radar |
| `card: false` | le radar seul, sur toute la largeur : le cercle des lectures et d’autres anneaux autour, l’avion suivi nommé, le rayon et le nombre d’avions dans les coins |
| `radar: false` | la fiche seule, comme un tableau des départs : le bandeau de la compagnie, la route en grand, puis l’indicatif, l’altitude, la vitesse et la distance |

| Radar et fiches | Le radar seul | Le tableau des départs |
|---|---|---|
| ![Le radar et les fiches](/media/megazillo/views/flights.webp) | ![Le radar seul](/media/megazillo/views/flights-radar.webp) | ![Le tableau des départs](/media/megazillo/views/flights-board.webp) |

```yaml
  - platform: zilloscope_mode_flights
    name: flights
    view: megazillo_flights                       # le radar et les fiches
    # view: { type: megazillo_flights, card: false }   le radar seul
    # view: { type: megazillo_flights, radar: false }  le tableau des départs
```

| Réglage | Rôle |
|---|---|
| `entity_id` | le capteur Display Feed de l’intégration (`sensor.zilloscope_flights_display_feed`, par défaut) |
| `cards` | les avions qui ont une fiche (`3`) : l’avion suivi, puis les plus proches |
| `dwell`, `transition` | le temps de chaque fiche à l’écran (`6s`), et la façon dont arrive la suivante (`slide_up`) |
| `blend` | le temps que met un avion à glisser de là où il était à là où le met une nouvelle lecture (`1s` ; `0s` : il saute) |
| `view: { type: megazillo_flights, radar: …, card: … }` | Megazillo : la mise en page (les deux à `true` par défaut ; pas les deux à `false`) |

Sans rien à montrer, l’écran dit pourquoi : pas encore de lecture, aucun avion dans le rayon, la source injoignable
ou en pause jusqu’à une heure donnée (sa limite), l’interrupteur **Reading** de l’intégration coupé, ou une lecture
trop vieille (plus de 2 minutes 30). Quand la source a un problème, les derniers avions lus restent à l’écran et
continuent d’avancer, avec un mot dans un coin. La position de la maison ne va ni à l’afficheur ni à ses cartes :
l’intégration envoie la position des avions par rapport à la maison.

La Zillominee l’a aussi (vue `zillominee_flights`), avec trop peu de place pour les deux : la fiche ou le radar.

| Mise en page | Ce qu’elle montre |
|---|---|
| la fiche (par défaut) | un petit tableau des départs : le bandeau de la compagnie avec l’origine, la destination en grand, l’indicatif dessous ; sans route, l’indicatif en grand et l’altitude |
| `radar: true` | le radar sur toute la largeur, sans texte : un seul anneau, les avions en petites croix dans la couleur de leur altitude, chacun allumé au passage du bras et qui pâlit jusqu’au tour suivant, là où le bras l’a vu, comme sur un vrai écran radar ; l’avion suivi avec des coins dorés. Quand un avion passe à moins de 2 km de la maison, il prend l’écran : un grand avion vu de côté (un avion léger avec son aile haute), la dérive à la couleur de la compagnie, le traverse au rythme du passage réel, au-dessus de la maison au milieu ; son indicatif, sa route et son niveau défilent dessous |

```yaml
  - platform: zilloscope_mode_flights
    name: flights
    view: { type: zillominee_flights, radar: true }   # sans radar: true, la fiche
```

Toutes les options : [la référence YAML](/fr/dev/reference/yaml#le-mode-flights).

## Les effets

Le mode `zilloscope_mode_effects` montre la liste des effets : voir [Les effets](./effects).

## Le dessin

Le mode `zilloscope_mode_paint` montre un dessin que l’afficheur garde jusqu’à son redémarrage, dessiné depuis sa
[page web](../web/paint), ou une image qu’il garde, montrée par le service `paint_show`. Il vient avec
l’extension paint : le bloc `zilloscope_paint:` est nécessaire, sinon le mode est refusé. Dessiner depuis la page, ou
`paint_show`, fait passer l’afficheur dans ce mode.

![Le mode paint de Megazillo, pendant que se dessinent une maison, HELLO et la lune](/media/megazillo/views/paint.webp)
