# Écrans, modes et vues

Ce que montre l’afficheur se range en trois sortes : les **écrans**, montrés hors des modes ; les **modes**, ce qu’il
montre la plupart du temps ; et les **vues**, qui dessinent un mode pour un projet.

## Les écrans

Un écran par **emplacement**, et chaque projet les apporte tous, dessinés pour sa taille : sans l’un d’eux, la
configuration est refusée.

| Emplacement | Montré |
|---|---|
| `splash` | au démarrage, joué en entier ; sa durée vient de l’écran (`duration_ms()`) |
| `waiting` | tant que l’heure n’est pas connue ; `status` : `STARTING` ou `SYNCING TIME` |
| `notification` | une notification (un `NotificationScreen`) |
| `ota` | pendant une mise à jour ; `progress` de 0 à 1, `status` : vide, `DONE` ou `ERROR` |
| `stream_waiting` | en mode stream, tant qu’aucune source n’envoie |
| `stream_remote` | dans un miroir, en mode stream, quand les images du flux ne lui arrivent pas |
| `offline` | dans un miroir, quand l’appareil ne publie plus ; `status` : `SINCE 14:32` |

```cpp
class Screen {
 public:
  virtual void start(Canvas &canvas, Rng &rng) {}
  virtual void render(Canvas &canvas, const ScreenContext &ctx) = 0;
  virtual uint32_t duration_ms() const { return 0; }  // splash
};
```

`ScreenContext` donne le temps écoulé, l’heure (`WallClock`), le générateur, le texte d’état et la progression. Les
écrans de démarrage et d’attente peuvent garder un état : ils sont recréés à leur pas de départ, et un miroir les
rejoue. Les autres ne gardent rien d’un pas à l’autre.

Un **écran de notification** reçoit la notification (son type, son texte, sa durée) et rend `false` quand elle est
finie. Les quatre types sont `info`, `warning`, `alert` et `text`.

## Les modes

Un mode tient des **données et un comportement** : l’heure, des valeurs de Home Assistant. Il ne dessine pas lui-même
pour une taille : sa vue s’en charge.

```cpp
class Mode {
 public:
  virtual const char *type() const = 0;
  virtual void render(Canvas &canvas, const ModeContext &ctx) = 0;
  virtual std::vector<InputSpec> inputs() const { return {}; }
  virtual bool mirrored() const { return true; }
};
```

| Mode | Composant | Ce qu’il tient |
|---|---|---|
| `clock` | `zilloscope_mode_clock` | l’heure |
| `weather` | `zilloscope_mode_weather` | la météo de Home Assistant |
| `effects` | `zilloscope_mode_effects` | rien : le contrôleur montre l’effet courant |
| `paint` | `zilloscope_mode_paint` | un dessin envoyé par la page ; pas suivi par les miroirs (`mirrored()` faux) |
| `stream` | le contrôleur | le pseudo-mode du flux E1.31 |

Un mode dessine à chaque pas sur un canevas effacé, depuis le seul `ModeContext` : le temps du pas, l’heure, les
entrées, un générateur amorcé par (graine, nom du mode, pas). Il ne garde pas d’état à lui (sauf `paint`).

**Les entrées Home Assistant.** Un mode déclare les valeurs qu’il lit (`InputSpec` : une clé `<mode>.<champ>`, une
entité, un attribut). La liaison ESPHome s’y abonne ; le simulateur les propose sur sa page. Le mode les lit dans
`Inputs`, qui écarte les valeurs `unavailable` et `unknown`.

**Le changement d’une valeur.** `Inputs` garde aussi, pour chaque valeur, celle d’avant son dernier changement
(`previous`) et le pas où elle a changé (`changed_ms`, sur l’horloge du `now_ms` que reçoit un mode) : l’âge d’un
changement est `now_ms − changed_ms`, de quoi l’animer sans état. Celui qui reçoit la valeur la date, au pas d’où elle
s’applique : l’appareil, le simulateur et chaque miroir. La première valeur reçue n’a pas de valeur précédente : un
miroir qui arrive après un changement ne le joue pas, et les animations sont courtes. La carte et l’appareil reçoivent
une valeur de Home Assistant à quelques centaines de millisecondes d’écart : une animation de changement peut montrer
cet écart tant qu’elle dure.

## Les vues

Chaque type de mode a **une interface de vue** (`ClockView`, `WeatherView`…), et chaque projet en apporte une, pour sa
taille, enregistrée par `register_view(mode_type, name, …)`. Une vue ne garde rien d’un pas à l’autre : elle dessine
les données du mode à partir du temps du pas (`ViewContext`).

```text
mode weather (socle)  ──données──►  vue megazillo_weather (projet)  ──►  canevas 192 × 64
```

Un nouveau type de mode est donc une plateforme de mode dans le socle (`register_mode_platform`) et une vue dans
chaque projet qui l’utilise.

**Ce qu’une vue déclare.** Une vue peut déclarer ce qu’elle sait dessiner (`register_view(..., traits={...})`), pour
que sa plateforme de mode refuse le reste à `esphome config`. Les vues du mode `tiles` déclarent la taille de leurs
icônes, les lignes d’un élément qu’elles montrent, leurs styles, leurs animations de changement et leur durée. Le mode
`tiles` dessine un élément à la fois par sa vue ; le mode `media` un lecteur multimédia à la fois (`MediaView` :
`render` pour un lecteur, `render_idle` pour l’écran « rien en lecture »), sa progression calculée à chaque pas
(`zilloscope_mode_media/media_position.h`), et avec `cover: true` la pochette de chaque lecteur à la taille que demande
la vue (`cover_size()`), donnée dans `MediaItem::cover` (une `Picture`, `zilloscope_gfx/picture.h`, dessinée par
`draw_picture`). Un mode demande ces images à chaque pas (`Mode::pictures`, leurs adresses tirées de ses entrées) ; le
socle les télécharge comme les icônes (`zilloscope/remote_icons.h`), sur l’appareil et dans chaque miroir, et le mode
les trouve dans `ModeContext::images`. Ce que partagent tous les modes montrés élément par élément est au
socle (la base `RotatedMode`, `zilloscope/rotated_mode.h`, sur `zilloscope/item_rotation.h`, ses options YAML dans
`item_rotation.py` ; le mode ne dit que les éléments qu’il peut montrer et en dessine un) : la rotation (chaque élément pendant
sa durée, à tour de rôle, depuis l’époque, parmi ceux que le mode peut montrer), le choix de Home Assistant (le
service item, Current Item, suivant et précédent, Item Rotation) et la transition d’un élément au suivant
(`zilloscope_gfx/transition.h`), la même pour tous les projets : les deux éléments dessinés chacun sur son canevas,
puis composés. Le mode `flights` donne à sa vue tout le ciel d’un coup (`FlightsView::render` avec un `FlightsSky`,
`zilloscope_mode_flights/flights_mode.h`) : l’état de la source, chaque avion à l’heure du pas avec sa distance, sa
direction et sa plus courte approche, l’avion suivi, et les fiches à tour de rôle avec leur transition : la même
rotation que les éléments (`ItemRotation`), dessinée par la vue dans son propre cadre par les `TransitionCanvases` du
socle (`item_rotation.h`) ; ses dessins viennent du kit radar du mode (`zilloscope_mode_flights/radar.h`, compilé seulement avec un mode flights : anneaux,
balayage et sa traînée, rémanence, avion en huit caps et sa traînée ; `zilloscope_gfx/angle.h` : sinus et directions
en entiers). Ce qu’un avion montre est aussi au mode, le même sur tous les afficheurs (`flights::display_name`,
`altitude_band`, `airline_band`, `light_aircraft`, `FlightsSky::live`) : une vue ne choisit que ses couleurs et sa mise
en page.

Les écrire : [Un mode et sa vue](/fr/dev/custom/component-mode), [Un écran](/fr/dev/custom/component-screen).
