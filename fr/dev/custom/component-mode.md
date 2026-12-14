# Un mode et sa vue

Un mode a deux parties. Dans le **socle**, la **plateforme** du mode tient ses données : l’heure, des valeurs de Home
Assistant. Dans chaque **projet**, une **vue** les dessine pour la taille de l’afficheur. Cette page suit le mode
`weather` du socle et la vue `megazillo_weather` de Megazillo. Le principe : [Écrans, modes et vues](/fr/dev/architecture/screens-modes-views).

| Partie | Où | Exemple |
|---|---|---|
| l’interface de la vue et les données | `components/zilloscope_mode_<nom>/<nom>_mode.h` | `WeatherView`, `WeatherData` |
| la classe du mode | `<nom>_mode.h`, `<nom>_mode.cpp` | `WeatherMode` |
| la plateforme ESPHome | `components/zilloscope_mode_<nom>/zilloscope_mode.py` | les options `entity_id`, `low_entity_id`, `high_entity_id` |
| la vue de chaque projet | `projects/<projet>/esphome/components/<projet>_screens/` | `megazillo::WeatherView` |

Un nouveau type de mode est donc un composant du socle et une vue dans **chaque** projet qui s’en sert.

## Avec l’agent

```text
Refais la vue de la météo de Megazillo, avec la prévision sur trois jours.
Un mode compte à rebours, réglé depuis Home Assistant.
```

Pour un nouveau mode, l’agent propose d’abord une étude, puis écrit ce que décrit cette page :
[Un mode, une vue, un écran](/fr/dev/agent/modes-and-screens). Cette page sert à relire son travail, ou à l’écrire
vous-même.

## 1. Les données et l’interface de la vue

Le mode définit ce qu’il passe à la vue, et l’interface que chaque projet implémente :

```cpp
struct WeatherData {
  std::string condition;   // Home Assistant condition ("sunny", "partlycloudy"...), empty if unknown
  float temperature{NAN};  // NAN if unknown, like low and high
  float low{NAN};
  float high{NAN};
};

class WeatherView {
 public:
  static constexpr const char *kViewKind = "weather";
  virtual ~WeatherView() = default;
  virtual void render(Canvas &canvas, const WeatherData &weather, const ViewContext &ctx) = 0;
};
```

`kViewKind` est le genre des vues de ce mode, celui de `register_view` côté Python. Une donnée inconnue a une valeur
qui le dit (`NAN`, une chaîne vide) : la vue montre alors autre chose (« NO WEATHER DATA »), jamais une valeur
inventée.

## 2. La classe du mode

```cpp
class WeatherMode : public Mode {
 public:
  WeatherMode(std::unique_ptr<WeatherView> view, const Params &params);
  const char *type() const override { return "weather"; }
  void render(Canvas &canvas, const ModeContext &ctx) override;
  std::vector<InputSpec> inputs() const override;
 private:
  void named() override;  // makes keys_
  std::unique_ptr<WeatherView> view_;
  std::string entity_, low_entity_, high_entity_;
  enum Key { CONDITION, TEMPERATURE, LOW, HIGH, KEY_COUNT };
  std::string keys_[KEY_COUNT];  // "<name>.condition"...
};
```

| Méthode | Rôle |
|---|---|
| le constructeur | reçoit sa vue, déjà créée, et lit ses options (`param_text(params, "entity")`…) |
| `named()` | son nom est donné (juste après sa création) : il y fait ses clés d’entrée, une fois |
| `inputs()` | déclare les valeurs de Home Assistant qu’il lit |
| `render(canvas, ctx)` | à chaque pas : lit ses entrées dans `ctx.inputs`, remplit ses données, appelle la vue |
| `mirrored()` | `true` par défaut ; `false` pour un mode que les miroirs ne peuvent pas calculer (le dessin de `paint`) |

**Les entrées.** Chaque `InputSpec` relie une clé `<nom du mode>.<champ>` à une entité, et éventuellement à un de ses
attributs. Les clés sont faites une fois, quand le mode reçoit son nom :

```cpp
void WeatherMode::named() {
  keys_[CONDITION] = name() + ".condition";
  keys_[TEMPERATURE] = name() + ".temperature";
  // LOW, HIGH...
}

std::vector<InputSpec> WeatherMode::inputs() const {
  std::vector<InputSpec> specs;
  if (!entity_.empty()) {
    specs.push_back({keys_[CONDITION], entity_, ""});               // its state
    specs.push_back({keys_[TEMPERATURE], entity_, "temperature"});  // its attribute
  }
  // low_entity, high_entity...
  return specs;
}
```

La liaison ESPHome s’abonne à ces valeurs ; le simulateur les propose dans sa page, avec leurs valeurs de départ dans
`inputs` de son `simulator.json`. Le mode les lit dans `ctx.inputs` : `usable(clé)` (le texte, ou rien pour
`unavailable` et `unknown`), `number(clé)` (`NAN` si ce n’est pas un nombre).

**Le déterminisme.** Un mode dessine depuis le `ModeContext` seul : le temps du pas (`now_ms`), l’heure
(`clock`), les entrées, et un générateur tiré de (graine, nom du mode, pas). Il ne garde **pas d’état** d’un pas à
l’autre : un miroir qui arrive en route dessine la même image.

**L’enregistrement C++.** `add_view_mode` (`registry.h`) crée la vue nommée par l’option `view`, puis le mode (depuis
sa vue, sa vue et ses options, ou sa vue, ses options et les icônes du registre, selon ce que prend son constructeur) :

```cpp
void zilloscope_mode_weather_register(Registry &registry) {
  add_view_mode<WeatherMode, WeatherView>(registry, "weather");
}
```

## 3. La plateforme ESPHome

`zilloscope_mode.py`, dans le composant du mode, le déclare comme une plateforme de `zilloscope_mode:` :

```python
registry.register_mode_platform(
    platform_name(__name__), "weather", "zilloscope::zilloscope_mode_weather_register", _params
)

CONFIG_SCHEMA = mode_schema(
    "weather",
    {
        cv.Required(CONF_ENTITY_ID): cv.entity_id,
        cv.Optional(CONF_LOW_ENTITY_ID): cv.entity_id,
        cv.Optional(CONF_HIGH_ENTITY_ID): cv.entity_id,
    },
)


async def to_code(config):
    await add_mode(config)
```

| Élément | Rôle |
|---|---|
| `register_mode_platform(plateforme, type, fonction, params)` | la plateforme, le type du mode, la fonction C++ qui l’enregistre, et la fonction qui fait ses options (`_params` : les clés du YAML vers celles que lit le C++) |
| `mode_schema(type, options)` | le schéma commun (`name`, `view`, qui doit être une vue de ce genre) plus les options du mode |
| `add_mode(config)` | le code généré : enregistre le type et sa vue, puis ajoute le mode au contrôleur |

## 4. La vue du projet

La vue implémente l’interface pour la taille du projet, et ne garde rien d’un pas à l’autre :

```cpp
void WeatherView::render(Canvas &canvas, const WeatherData &weather, const ViewContext &ctx) {
  canvas.clear();
  draw_weather_icon(canvas, 32, 30, weather.condition, ctx.now_ms);
  if (std::isnan(weather.temperature)) {
    canvas.text(128, 18, fonts::PIXELMIX_8, "NO WEATHER DATA", kDimKhaki, 1, Align::CENTER);
  } else {
    // the temperature, large, in amber...
  }
  // the condition, the day's low and high, the colour line
}
```

Elle s’enregistre deux fois, comme un effet :

```cpp
registry.views<zilloscope::WeatherView>().add<WeatherView>("megazillo_weather");
```

```python
registry.register_view("weather", "megazillo_weather", _REGISTER, sizes=_SIZE)
```

Une vue peut avoir ses propres options (`schema=`) : les couleurs de la vue d’horloge de la Zillominee, par exemple
([Les options](/fr/dev/custom/component-options)).

## 5. Dans le YAML

```yaml
zilloscope_mode:
  - platform: zilloscope_mode_weather
    name: weather            # le nom vu par Home Assistant
    entity_id: weather.home
    view: megazillo_weather
```

Le composant qui apporte la vue ne se déclare pas : `zilloscope_mode` le charge d’après le nom de la vue. Ensuite,
comme pour un effet : le banc du simulateur (la vue s’y essaie seule), les tests, le tableau de bord
([Tester](/fr/dev/custom/component-testing)).
