# Une extension

Une **extension** est ce qu’un composant apporte au socle en plus des types (effets, modes, vues, écrans) : des
entités et des services pour Home Assistant, des réglages, des règles appliquées à chaque pas, un onglet de la page
de l’afficheur. Les **capabilities** (`light`, `mic`, `motion`, `presence`, `rtc`, `sd`, `speaker`) sont des
extensions liées à un matériel. Cette page suit l’écriture d’une extension avec des exemples réels :

- `presence`, une capability : `components/zilloscope_presence/` ;
- `test`, une extension sans matériel, celle des essais : `tests/esphome/components/zilloscope_test_extension/` ;
- `paint`, une extension sans matériel complète (un mode, une fonction du canal web, des entités, des services, un
  onglet) : `components/zilloscope_paint/`, et le socle lui-même, l’extension `core` ([Deux extensions du
  socle](#deux-extensions-du-socle)).

| Étape | Où | Ce qu’on obtient |
|---|---|---|
| 1. La déclaration | `__init__.py` du composant | le nom, les options, les entités, les services, les réglages, l’onglet |
| 2. Le C++ de l’extension | `<nom>_extension.h`, `.cpp` | ce qu’elle fait, sans aucune plateforme |
| 3. La liaison (capability) | `<nom>_esphome.h`, YAML du matériel | la présence et les valeurs du matériel |
| 4. Le YAML | YAML partagé | l’extension compilée, ses entités nommées |
| 5. Les essais | tests natifs, simulateur, `api_check.py` | la même extension partout |

Les commandes de cette page se lancent à la racine du dépôt `zilloscope-sdk`.

## Avec l’agent

```text
Ajoute un capteur de luminosité BH1750 à la Zillominee.
Une extension qui compte les notifications du jour.
```

Pour du matériel nouveau, l’agent propose d’abord une étude, puis écrit ce que décrit cette page, en suivant la règle
des extensions du `CLAUDE.md` : [Une capability ou une extension](/fr/dev/agent/extensions).

## Ce qu’une extension apporte

Une extension est **déclarée une fois, en Python**, dans le composant qui l’apporte. Le code généré la donne au C++ de
l’appareil, `tools/gen_config.py` la donne au simulateur et aux miroirs : rien n’est recopié à la main d’un côté à
l’autre.

| Elle déclare | Ce que ça devient |
|---|---|
| ses options | un bloc du YAML partagé, que le simulateur lit aussi |
| ses réglages (`settings=`) | des `Params` donnés à son C++ quand le contrôleur la crée ; ils entrent dans l’empreinte |
| ses entités (`registry.Entity`) | des entités Home Assistant, faites par le socle, une classe générique par plateforme |
| ses réglages déclarés (`Entity(setting=True)`) | des entités dont l’afficheur garde la valeur (NVS sur l’appareil) |
| ses services (`registry.Service`) | des actions Home Assistant, par l’adaptateur générique de services |
| son onglet (`registry.Tab`) | un onglet de la page de l’afficheur |
| ses dépendances (`requires=`) | un YAML refusé s’il lui manque une extension obligatoire |

Une **capability** est **compilée** quand elle est nommée dans `zilloscope: capabilities:`. Une extension **sans
matériel** l’est quand le bloc de son composant est dans le YAML partagé (`zilloscope_test_extension:`).

## 1. La déclaration

### Une capability

Chaque capability a son composant à plat, `components/zilloscope_<capability>/`. Il déclare l’extension par
`capability.declare`, qui ajoute pour elle l’entité `present` et le nom de son C++ :

```python
from esphome.components.zilloscope import capability, zilloscope_ns
import esphome.config_validation as cv

CONF_WHEN_ABSENT = "when_absent"
CONF_AFTER = "after"
CONF_ACTION = "action"

# Ses options dans le YAML partagé : zilloscope: capabilities: presence: { … }
OPTIONS = cv.Schema({
    cv.Optional(CONF_WHEN_ABSENT): cv.Schema({
        cv.Required(CONF_AFTER): cv.All(cv.positive_time_period_milliseconds,
                                        cv.Range(min=cv.TimePeriod(seconds=1))),
        cv.Optional(CONF_ACTION, default="screen_off"): cv.one_of("screen_off", lower=True),
    }),
})


def settings(presence):
    """Ce que son C++ reçoit de son bloc : l'absence qui éteint l'afficheur, rien sans règle."""
    absent = presence.get(CONF_WHEN_ABSENT)
    if not absent:
        return {}
    after = absent[CONF_AFTER]
    return {"absent_off_ms": int(getattr(after, "total_milliseconds", after))}


capability.declare("presence", label="PRESENCE", options=OPTIONS, settings=settings, component=__name__)
```

- `label` : le nom que montre l’écran d’indisponibilité quand un effet attend la capability.
- `options` : le schéma de son bloc dans le YAML partagé.
- `settings` : une fonction de ce bloc qui rend `{clé: valeur}`. Les valeurs passent en texte et arrivent au C++ en
  `Params`. Rien n’est rendu quand le YAML ne règle rien.
- `entities`, `services` : comme pour une extension sans matériel, plus bas.

Le C++ s’appelle `zilloscope::<nom>_extension_register`, dans `<nom>_extension.h` du même composant.

::: warning Une nouvelle capability
Les capabilities ont aussi leur bit dans un masque. `components/zilloscope/capabilities.h` en tient la liste, **dans
l’ordre des noms**, avec les valeurs qu’elles mesurent (`Sensed`). `tests/tools/test_core_tables.py` vérifie que cette
liste suit les déclarations. Le simulateur fournit son propre matériel : la carte Capabilities de sa page, et
`zs_sensed` dans `sim/port/sim.cpp`.
:::

### Une extension sans matériel

`registry.register_extension` déclare tout le reste. L’extension d’essai a deux capteurs, un nombre, un réglage
déclaré, un service et un onglet :

```python
from esphome.components.zilloscope import registry

EXTENSION = registry.register_extension(
    "test",
    register="zilloscope_test::test_extension_register",
    entities=(
        registry.Entity("echo", "text_sensor", icon="mdi:message-reply-text"),
        registry.Entity("level", "number", icon="mdi:counter", min=0, max=10, step=1),
        registry.Entity("echo_length", "sensor", icon="mdi:ruler", unit="bytes"),
        registry.Entity("threshold", "number", icon="mdi:tune-vertical", entity_category="config", min=0, max=100,
                        step=5, setting=True, initial=20),
    ),
    services=(registry.Service("test_echo", (("text", "string"),)),),
    tab=registry.Tab("Test", "The test extension's tab: an extension brings a tab to the display's page."),
)

CONFIG_SCHEMA = registry.extension_schema(EXTENSION)
```

- Le nom : des minuscules, des chiffres et `_`, 24 caractères au plus.
- `registry.extension_schema` fait le schéma du bloc : ses options, et une option par entité.
- `to_code` n’a rien à faire : le socle enregistre l’extension, l’ajoute au contrôleur et fait ses entités et ses
  services.

### Les entités

`registry.Entity(clé, plateforme, …)` : la clé nomme l’entité dans le YAML, et le C++ la publie sous ce nom.

| Plateformes | Sens | Le C++ reçoit |
|---|---|---|
| `binary_sensor`, `sensor`, `text_sensor`, `event` | l’extension publie | rien |
| `number`, `switch`, `select`, `text` | Home Assistant règle | la valeur en texte (`on_control`) |
| `button` | Home Assistant appuie | `"press"` |

Les valeurs par défaut de la déclaration (`icon`, `entity_category`, `device_class`, `unit`, `accuracy_decimals`,
`min`, `max`, `step`, `options`, `max_length`, le `restore_mode` d’un interrupteur) se changent dans le YAML comme pour
n’importe quelle entité d’ESPHome. Une entité que le YAML ne nomme pas n’existe pas.

Le socle déclare ses propres entités de la même façon : l’extension `core` (`CORE_ENTITIES` dans
`components/zilloscope/__init__.py`), dont les entités sont les options du bloc `zilloscope:` (`mode_sensor`,
`brightness_number`, `display_switch`…). L’appareil les crée avec les mêmes classes génériques, le simulateur les
annonce avec celles des extensions, et tous deux passent les commandes de Home Assistant au même code sans plateforme
(`components/zilloscope/core_entities.h`).

### Les réglages déclarés

Une entité `number`, `switch`, `select` ou `text` avec `setting=True` est un **réglage déclaré** : l’afficheur garde sa
valeur et la rend à l’extension à chaque démarrage.

- Sa première valeur : l’`initial_value` que le YAML donne à son entité, sinon `initial=` de la déclaration, sinon
  celle de la plateforme (le minimum, `false`, la première option, `""`).
- Une valeur réglée par Home Assistant ou par la page de l’afficheur est gardée aussitôt : dans la NVS de l’appareil
  (les préférences d’ESPHome), dans `web/simulator/.state/<projet>/settings/<extension>.txt` au simulateur.
- Elle est gardée sous une **version** tirée de ses valeurs possibles (plateforme, bornes, pas, options). Changer ses
  bornes ou ses options fait oublier l’ancienne valeur : l’extension repart de la première.
- Un texte gardé fait 123 caractères au plus.

| Réglage (`settings=`) | Réglage déclaré (`setting=True`) |
|---|---|
| fixé à la compilation, par le YAML | changé à tout moment, par Home Assistant ou la page |
| dans l’empreinte : les miroirs le connaissent | hors de l’empreinte : ne doit pas changer les pixels |
| reçu par le constructeur (`Params`) | reçu par `on_control`, au démarrage puis à chaque changement |

### Les services

`registry.Service(nom, ((argument, type), …))`, un type parmi `bool`, `int`, `float` et `string`. Le nom est unique
parmi tous les services de l’afficheur, ceux du socle compris (`mode`, `notify`… : l’extension `core` les déclare de
la même façon, `CORE_SERVICES`, et le contrôleur les exécute). Home Assistant l’appelle `esphome.<appareil>_<nom>`.

### L’onglet

`registry.Tab(libellé, description, name=…)` donne à l’extension un onglet de la page de l’afficheur, au nom de
l’extension sauf si `name` en donne un autre (l’adresse de la page l’ouvre : `#<nom>`). `/zilloscope/info` liste les
onglets de la page dans `tabs`, dans leur ordre, et la page montre ceux-là et aucun autre : **Home** du socle
(`name="home"`), ceux des autres extensions par leur nom (**Paint** de paint), puis **Setup** quand une extension a
un assistant. Si la page a une vue pour un onglet (`VIEWS` dans `web/embed/src/views.ts`), elle la montre ;
sinon, elle montre une vue générique avec sa description.

### Les dépendances

| Qui | Comment | Si l’extension manque |
|---|---|---|
| une extension | `requires={"sd": registry.OPTIONAL}` | `REQUIRED` : le YAML est refusé ; `OPTIONAL` : accepté |
| un effet, une vue | `register_effect(…, extensions={"motion": registry.REQUIRED})` | pareil, à la compilation |
| une plateforme de mode | `register_mode_platform(…, extensions=…)` | pareil |
| une option d’un type | `registry.needs("light", cv.boolean)` | le YAML qui donne l’option est refusé |

Un effet ou un mode **se sert** des extensions, il n’en déclare pas. Un effet qui exige `motion` est refusé sur un
afficheur qui ne l’a pas ; une extension facultative absente laisse l’effet tourner sans elle.

## 2. Le C++ de l’extension

L’extension dérive de `zilloscope::Extension` (`components/zilloscope/extension.h`). Comme le reste du socle, ce code
ne dépend d’aucune plateforme : il tourne tel quel sur l’appareil, dans le simulateur et dans les tests.

```cpp
#pragma once
#include <cstdint>

#include "../zilloscope/extension.h"
#include "../zilloscope/params.h"

namespace zilloscope {

class Registry;

class PresenceExtension : public Extension {
 public:
  explicit PresenceExtension(const Params &params);
  void on_step(const StepContext &context, StepRequests &requests) override;
  void on_display_power(bool on, const StepContext &context) override;

 private:
  uint32_t absent_off_ms_{0};  // 0 : jamais
  bool off_{false};
  uint32_t last_seen_step_{0};
};

void presence_extension_register(Registry &registry);

}  // namespace zilloscope
```

La fonction d’enregistrement inscrit l’extension sous son nom. Le contrôleur la crée avec ses réglages :

```cpp
void presence_extension_register(Registry &registry) {
  registry.extensions().add<PresenceExtension>("presence");
}
```

| Méthode | Quand | Pour |
|---|---|---|
| constructeur | à la création par le contrôleur | lire ses réglages (`param_int`, `param_text`…) |
| `on_control(clé, valeur)` | Home Assistant ou la page règle une entité ; un réglage déclaré au démarrage | réagir à une valeur |
| `on_service(service, args)` | un de ses services est appelé | `true` s’il est à elle |
| `on_step(contexte, demandes)` | au début de chaque pas | ses règles |
| `on_display_power(allumé, contexte)` | l’interrupteur de Home Assistant | recompter après un allumage à la main |
| `sounds(type, contexte)` | une notification s’affiche | `true` : elle sonne (événement `SOUND`) |
| `correct(valeurs)` | chaque fois que la plateforme donne ses mesures | les corriger avant les effets (la rotation de `motion`) |
| `publish(clé, valeur)` | quand elle veut | l’état d’une de ses entités, en texte |

`publish` prend des valeurs en texte : `"true"`/`"false"` pour un `binary_sensor` ou un `switch`, un nombre décimal
pour un `sensor` ou un `number`, le texte pour les autres, le type d’événement pour un `event`.

### Les règles du pas

Au début de chaque pas, le contrôleur demande à chaque extension, dans son ordre (celles des capabilities, puis les
autres), ce qu’elle veut du pas :

- `StepContext` : le pas, les capabilities présentes à ce pas et au précédent, leurs valeurs (`Sensed`), l’heure
  affichée, l’interrupteur de Home Assistant, les capabilities dont se sert l’effet en cours.
- `StepRequests` : une limite de luminosité (la plus basse gagne), l’extinction, des événements, des actions
  (`StepAction::NEXT_EFFECT`).

Le contrôleur applique ensuite les demandes **dans un ordre fixe** : les limites, l’extinction, les événements, les
actions. Il garde la composition : la luminosité est la plus basse des limites et du nombre de Home Assistant. La
règle de `presence` :

```cpp
void PresenceExtension::on_step(const StepContext &context, StepRequests &requests) {
  if (absent_off_ms_ == 0)
    return;
  const CapabilityMask bit = capability_bit(Capability::PRESENCE);
  if (!(context.present & bit) || !(context.was_present & bit) || context.sensed.presence) {
    last_seen_step_ = context.step;
    off_ = false;
  } else if (uint64_t(context.step - last_seen_step_) * kStepMs >= absent_off_ms_) {
    off_ = context.display_on;  // éteint à la main : pas son extinction
  }
  requests.off = requests.off || off_;
}
```

::: tip Déterminisme
Une règle ne lit que son contexte : jamais l’horloge du système, jamais `millis()`. Un miroir n’en joue aucune : il lit
l’état que l’appareil publie (luminosité, capabilities présentes). La luminosité, l’extinction et l’effet en cours
arrivent donc aux miroirs sans rien de plus.
:::

### L’assistant de mise en place

Une extension peut proposer un assistant de quelques étapes, mené depuis l’onglet **Setup** de la page de
l’afficheur : mesurer, laisser l’utilisateur agir, puis garder un résultat (une calibration, par exemple). Elle le
déclare en Python (`register_extension(…, setup=True)`, ou `capability.declare(…, setup=True)`) : la page de
l’afficheur a alors l’onglet Setup, la fonction `setup` de son canal web (`components/zilloscope_web/setup_feature.h`).
Son C++ le rend par `setup()`, une `SetupProcedure` (`components/zilloscope/setup.h`) :

| Méthode | Pour |
|---|---|
| `info()` | la description, en données : titre, étapes (consigne, valeurs en direct, boutons et curseurs), clés du résultat, version |
| `begin(contexte)` | une session commence |
| `on_step(étape, contexte, valeurs)` | à chaque pas : mesurer, donner les valeurs en direct |
| `on_command(étape, clé, valeur)` | un bouton (`"press"`) ou un curseur de l’étape : sa valeur, un nombre déjà compris entre le `min` et le `max` du curseur (le contrôleur refuse toute autre) |
| `ready(étape)` | la condition de l’étape : la session ne va plus loin qu’une fois remplie |
| `result()` | après la dernière étape : le résultat, en texte par clé |
| `use(valeurs)` | le résultat en service : celui qui est gardé, sinon la `calibration:` du YAML, sinon rien ; `kept_number` (`setup.h`) en lit un nombre, dans des bornes |

Le contrôleur mène un assistant à la fois : commencer, commande, suivant, annuler (le résultat d’avant revient),
appliquer après la dernière étape, remettre à zéro (les valeurs du YAML reviennent). Il garde le résultat avec les
réglages déclarés, sous la **version** de la procédure : un résultat gardé sous une autre version n’est pas relu.
Pendant la session, l’afficheur montre l’écran de consigne du socle (le titre, l’étape, la consigne, une barre des
étapes) à la place du mode, et les miroirs le dessinent d’après l’état d’affichage.

L’onglet Setup dessine chaque assistant d’après sa description, sans code propre à l’extension : la consigne, les
valeurs en direct (environ quatre fois par seconde : un changement d’étape ou de condition arrive aussitôt), les
boutons et les curseurs de l’étape (un curseur part de la valeur en direct de même clé, quand
l’étape en donne une), puis « Cancel » et « Next », « Apply » à la dernière étape, accessible seulement une fois la
condition de l’étape remplie. Hors session, une carte par assistant dit d’où vient le résultat, et donne la ligne
`calibration:` à recopier dans la liaison pour le garder après un effacement de la flash. Un assistant sans clé de
résultat est une **vérification** : rien n’est gardé, sa carte le dit (« a check, nothing kept », sans « Reset ») et
son dernier bouton est « Done » ; celui de `rtc` (`components/zilloscope_rtc/rtc_setup.h`) en est l’exemple, qui
fait lire et écrire la puce par la liaison, dans sa boucle.

Un résultat agit dans l’extension, avant les valeurs que reçoivent les effets (`correct`), ou par ce que le
contrôleur publie déjà (la luminosité) : les miroirs n’ont jamais à le recalculer. L’assistant, lui, mesure les valeurs
d’avant la correction (`contexte.raw`) et les crêtes que la plateforme mesure plus vite que les pas
(`contexte.peaks`, comme `motion.jolt`, la plus forte secousse de la liaison ; `Controller::raw_peak`). L’assistant
de `motion` (`components/zilloscope_motion/motion_setup.h`) en est l’exemple complet. L’extension d’essai en a un de deux étapes
(`TestProcedure`).

## 3. La liaison d’une capability

Sur l’appareil, une capability se lie à un composant générique d’ESPHome dans le **YAML du matériel** : un capteur,
un `binary_sensor`, le composant `motion`… La puce derrière reste l’affaire d’ESPHome : changer de radar change le YAML
du matériel, jamais le socle.

```python
PresenceBinding = zilloscope_ns.class_("PresenceBinding", capability.CapabilityBinding)

CONFIG_SCHEMA = capability.binding_schema(
    PresenceBinding, {cv.Required(CONF_BINARY_SENSOR_ID): cv.use_id(binary_sensor.BinarySensor)}
)
FINAL_VALIDATE_SCHEMA = capability.final_validate("presence")


async def to_code(config):
    var = await capability.register_binding(config, "presence")
    cg.add(var.set_sensor(await cg.get_variable(config[CONF_BINARY_SENSOR_ID])))
```

- `binding_schema` ajoute l’id de l’afficheur et l’entité facultative `present`.
- `final_validate` refuse une liaison dont la capability n’est pas activée dans le YAML partagé.
- `register_binding` fait le composant, enregistre l’extension (c’est la liaison qui l’apporte : une capability activée
  mais sans liaison n’en a pas) et fait l’entité `present`.

Une capability dont l’extension a un assistant donne une calibration à sa liaison :
`capability.binding_schema(…, calibration={"offset": cv.float_})`, une clé du résultat et son validateur. La liaison
prend alors deux options :

- `calibration:` : les valeurs dont l’extension se sert tant qu’aucun résultat n’est gardé. Dans le YAML du matériel,
  elles survivent à un effacement de la flash ;
- `setup_state:` : un capteur texte de diagnostic, qui dit d’où vient le résultat : `set 2026-12-07`, `from YAML` ou
  `not set`.

Le C++ de la liaison (`<nom>_esphome.h`, hors du WebAssembly) dit si la capability est là et ce qu’elle mesure :

```cpp
class PresenceBinding : public CapabilityBinding {
 public:
  PresenceBinding() : CapabilityBinding(::zilloscope::Capability::PRESENCE) {}
  void set_sensor(binary_sensor::BinarySensor *sensor) { this->sensor_ = sensor; }
  void setup() override {
    this->sensor_->add_on_state_callback([this](bool someone) { this->update_(true, someone); });
    this->update_(this->sensor_->has_state(), this->sensor_->has_state() && this->sensor_->state);
  }

 protected:
  void update_(bool known, bool someone) {
    this->sensed_().presence = someone;  // pris au pas suivant
    this->set_present_(known);
  }
  binary_sensor::BinarySensor *sensor_{nullptr};
};
```

## 4. Le YAML

Dans le YAML partagé, une capability s’active avec ses options :

```yaml
zilloscope:
  capabilities:
    presence:
      when_absent: { after: 10min }
```

Une extension sans matériel, par le bloc de son composant, qui nomme aussi ses entités :

```yaml
zilloscope_test_extension:
  echo: { name: Test echo }
  level: { name: Test level }
  echo_length: { name: Test echo length }
  threshold: { name: Test threshold, initial_value: 25 }
```

La liaison d’une capability va dans le YAML du matériel, avec son entité `present` si on la veut :

```yaml
zilloscope_presence:
  binary_sensor_id: radar_presence
  present:
    name: Presence sensor present
```

## 5. Les essais

- **Test natif** : l’extension se crée dans un `Registry` de test, comme dans `tests/controller_test.cpp`
  (`test_extensions`, les règles des capabilities ; `test_setup`, l’assistant) et `tests/settings_store_test.cpp` (les
  réglages déclarés, le résultat d’un assistant gardé dans le fichier du simulateur).
  `python3 tools/run_tests.py` les lance avec le reste.
- **Fonctions de réglage** : `tests/registry/test_extension_settings.py` appelle la fonction `settings` de chaque
  capability.
- **Simulateur** : `python3 tools/simulator.py <projet> build`, puis la carte **Extensions** de sa page montre les
  entités, leurs valeurs, et règle les réglages déclarés et les autres entités modifiables.
- **Appareil et simulateur d’accord** : `python3 tools/simulator.py <projet> test config` compare les réglages et les
  extensions ajoutées que donnent les deux.
- **Ce que voit Home Assistant** : `web/simulator/tools/api_check.py --port <api> --reference
  tests/api-reference/<projet>.json` sur un simulateur en marche ; `--write-reference` après un changement voulu.

```sh
python3 tools/run_tests.py
python3 tools/simulator.py testbed build
python3 tools/simulator.py testbed test config
```

## Deux extensions du socle

### Le socle, une extension

Le socle se déclare comme une extension, `core` (`registry.CORE_EXTENSION`, `components/zilloscope/__init__.py`) :

| Il déclare | Où | Mis en œuvre par |
|---|---|---|
| ses entités, `CORE_ENTITIES` | les options du bloc `zilloscope:` (`mode_sensor`, `brightness_number`…) | `CoreEntities` (`core_entities.h`), partagé par l’appareil et le simulateur |
| ses services, `CORE_SERVICES` | `mode`, `notify`, `start_stream`… | le contrôleur (`Controller::call`) |
| son onglet | `registry.Tab("Home", …, name="home")`, toujours le premier | la vue d’accueil de la page |

Il n’est pas ajouté comme les autres extensions : le contrôleur est sa mise en œuvre, et
`Controller::extension_service("core", …)` appelle `call()`. Un `<service>_button` du socle appelle le service de ce
nom.

### paint, une extension sans matériel complète

`components/zilloscope_paint/` apporte tout ce qu’une extension peut apporter : un type de mode, une fonction du canal
web, un onglet, des entités et des services, et les images de l’afficheur. Sa déclaration :

```python
EXTENSION = registry.register_extension(
    "paint",
    register="zilloscope::paint_extension_register",
    entities=(
        registry.Entity("clear_button", "button", icon="mdi:eraser"),
        registry.Entity("image_count_sensor", "sensor", icon="mdi:image-multiple"),
    ),
    services=(registry.Service("paint_clear", ()), registry.Service("paint_show", (("name", "string"),))),
    tab=registry.Tab("Paint", "Draw on the display, keep and show images"),
    component=__name__,
)
```

- **Son bloc et son mode.** Le bloc `zilloscope_paint:` la compile ; son mode reste dans `zilloscope_mode:` (sa place
  parmi les modes), par une plateforme à lui, `zilloscope_mode_paint`, déclarée avec
  `extensions={"paint": registry.REQUIRED}` : le mode sans le bloc est refusé. Le bloc sans le mode est refusé par la
  validation finale du composant. La plateforme du mode ne charge pas `zilloscope_paint` (pas d’`AUTO_LOAD`) : le
  charger compilerait l’extension sans son bloc.
- **Ce qu’a la plateforme.** Le composant exige le canal web (`DEPENDENCIES = ["zilloscope_web"]`). Son extension,
  créée par le contrôleur, n’atteint ni le canal ni les magasins d’images : elle **reçoit seulement les demandes**
  (`on_control`, `on_service` : `take_clear`, `take_show`) et publie le nombre qu’on lui donne. La fonction paint du
  canal (`PaintFeature`, `paint_feature.h`), attachée par la plateforme avec le contrôleur et la fonction de stockage,
  **les exécute** dans la boucle de la plateforme (`update()`) : elle trouve l’extension
  (`controller->extension("paint")`) et le mode (`find_mode_of_type`), lit l’image (`StorageFeature::read_named`, plus
  tard depuis une carte mémoire), remplace le dessin, passe dans le mode, envoie le nouveau dessin à toutes les pages.
- **Sa liaison.** Sur l’appareil, `ZilloscopePaintComponent` (`paint_esphome.h`) attache la fonction au démarrage et
  appelle `update()` dans la boucle d’ESPHome ; dans le simulateur, `sim/port/sim.cpp` fait de même après chaque pas.
- **Ses essais.** `tests/paint_mode_test.cpp` (`test_extension` : une image montrée par son nom, le dessin effacé par
  le service et le bouton, le nombre qui suit les images), `tests/paint/vectors.txt` pour les opérations de dessin.

Une extension qui a besoin de ce que seule la plateforme a (un canal, un magasin, une socket) suit le même partage :
l’extension reçoit les demandes, l’objet de la plateforme les exécute.
