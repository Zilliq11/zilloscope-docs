# Les options

Les options d’un type (un effet, une vue, un écran, une plateforme de mode) s’écrivent dans le YAML, sont validées
par un **schéma** ESPHome, puis arrivent au C++ **en texte**. Le même schéma donne au banc du simulateur ses
formulaires.

```text
YAML ──► schéma (Python) ──► texte ──► Params (C++) ──► param_float, param_int…
             │
             └──► catalogue (config.json) ──► formulaires du banc
```

## Le schéma

Le schéma se passe à la déclaration du type (`schema=`) :

```python
registry.register_effect("sweep", "megazillo::register_sweep", sizes=_SIZE,
                         schema=cv.Schema({cv.Optional("speed"): registry.SPEED}),
                         sources=["sweep.cpp"], component=__name__)
```

Les options sont **facultatives** (`cv.Optional`), sans valeur par défaut dans le schéma de préférence : le C++ a la
sienne (`param_float(params, "speed", 1.0f)`), la même pour l’appareil, le simulateur et le banc. Une option donnée
avec `default=` passe quand même, en texte.

## Ce que le banc en comprend

`describe_options` de `components/zilloscope/catalog.py` lit le schéma et décrit chaque option pour le banc (`config.json`, `catalog`) :

| Validateur | Genre | Ce que le banc propose |
|---|---|---|
| `cv.boolean` | `bool` | une case |
| `cv.int_`, `cv.int_range(a, b)` | `int` | un nombre entier, avec ses bornes |
| `cv.float_`, `cv.float_range(a, b)` | `float` | un nombre, avec ses bornes |
| `cv.one_of(...)` | `choice` | une liste |
| autre chose | `text` | un champ de texte |

Un validateur maison se décrit par `@registry.option_kind` : son genre, et une aide pour le champ. Une couleur a son
validateur dans le socle, `registry.color`, déjà marqué : la seule forme d’une couleur dans un YAML, `"#RRGGBB"` entre
guillemets (`#` commence un commentaire en YAML), donnée au C++ en `#rrggbb`.

```python
@registry.option_kind("text", hint="below:#rrggbb;...;:#rrggbb (ascending, the last one without below)")
def _temp_colors(value):
    ...
```

Ces deux exemples viennent de la Zillominee (`zillominee_screens/__init__.py`) : les couleurs de sa vue d’horloge, et
les couleurs de sa température par paliers, qu’un validateur transforme en une ligne de texte que lit la vue.

## Une option qui a besoin d’une capability

Une option qui n’a de sens qu’avec une extension passe par `registry.needs` :

```python
schema=cv.Schema({cv.Optional("tilt"): registry.needs("motion", cv.boolean)})
```

Écrite dans le YAML d’un afficheur sans la capability `motion`, l’option est refusée par `esphome config`, avec ce
qu’il faut ajouter. Sa valeur par défaut, elle, ne demande rien. Le banc marque l’option (`needs`).

## Une option qui nomme une icône

Une option qui nomme une icône dessinée à une taille donnée passe par `registry.icon` :

```python
schema=cv.Schema({cv.Required("icon"): registry.icon(48)})
```

Le YAML donne un nom (`icon: youtube_views`) ; le fichier `youtube_views_48.gif` ou `.png` du dossier d’icônes de
l’afficheur (`icons_dir`, par défaut le `assets/icons/` du projet) est lu à la compilation, refusé par
`esphome config` s’il manque, s’il ne fait pas 48 × 48 ou s’il dépasse les limites (64 images, 255 couleurs, 64 Ko de
pixels), puis compilé : les mêmes tableaux pour l’appareil, le simulateur et les miroirs, leur condensé dans
l’empreinte. Le C++ reçoit le nom de l’icône (`youtube_views_48`) et la retrouve dans le registre ; `draw_icon`
dessine l’image d’un instant donné (`components/zilloscope_gfx/icon.h`) :

```cpp
const Icon *icon = registry.icons().find(param_text(params, "icon"));  // dans la fabrique
draw_icon(canvas, x, y, *icon, now_ms);                                 // dans render
```

## Des valeurs en texte

Le C++ reçoit les options en `Params` (`components/zilloscope/params.h`), une table de textes : le code généré pour
l’appareil et la configuration du simulateur passent le même texte, lu de la même façon.

| Fonction | Lit | Une valeur illisible |
|---|---|---|
| `param_text(params, clé, défaut)` | le texte | — |
| `param_int` | un entier décimal, ou hexadécimal après `0x` | le défaut |
| `param_float` | un flottant ; `nan` et `inf` sont refusés | le défaut |
| `param_bool` | `true`, `1`, `yes`, `on` et leurs contraires | le défaut |
| `param_color` | `#RRGGBB` (comme le YAML le donne), `0xRRGGBB` ou un nombre décimal (le banc d’essai) | le défaut |

Le banc envoie du texte libre : chaque lecture **retombe sur le défaut** plutôt que d’accepter une valeur que le
schéma n’aurait pas laissée passer. Un constructeur borne aussi ce qu’il lit quand une valeur hors bornes casserait
le dessin (`std::max(1L, …)`).

## Les options et l’empreinte

Les options font partie de la configuration : en changer une dans le YAML change l’empreinte de l’afficheur, et le
module miroir de la carte doit être reconstruit. Les essais du banc, eux, restent hors de la configuration et de
l’empreinte.
