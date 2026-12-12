# Le registre

Le registre fait le lien entre le **nom** d’un type dans le YAML et le **code** qui le crée. Il a deux côtés : Python,
où chaque composant déclare ses types à l’import, et C++, où chaque composant les enregistre avant la configuration.

## Côté Python

`components/zilloscope/registry.py` : un composant qui apporte des types les déclare à son import.

```python
registry.register_effect("fire", "megazillo::register_fire",
                         sizes=registry.exactly(192, 64), schema=FIRE_SCHEMA,
                         sources=["fire.cpp"], component=__name__)
```

| Fonction | Déclare |
|---|---|
| `register_screen(name, register, sizes=, schema=, slots=)` | un écran ; `slots=` le réserve à certains emplacements |
| `register_notification(name, register, …)` | un écran de notification |
| `register_view(mode_type, name, register, …, extensions=)` | la vue d’un type de mode |
| `register_effect(name, register, …, extensions=)` | un effet |
| `register_mode_platform(platform, mode_type, register, …)` | une plateforme de mode |
| `register_extension(name, …)` | une extension ([Extensions et capabilities](/fr/dev/architecture/extensions)) |

Chaque déclaration donne :

- la **fonction C++** qui l’ajoute au registre, appelée une fois par le code généré ;
- les **tailles** acceptées (`registry.exactly(w, h)`, ou une plage), vérifiées contre la taille de l’afficheur ;
- le **schéma** de ses options, qui sert aussi au banc de test du simulateur (`option_kind` pour un validateur maison,
  `needs()` pour une option qui demande une capability) ;
- les **extensions** qu’elle utilise, obligatoires ou facultatives (`extensions={"motion": registry.REQUIRED}`).

Dans le YAML, un type se choisit par son nom, ou par un dictionnaire avec `type:` et ses options :

```yaml
waiting: zillominee_waiting
waiting: { type: zillominee_waiting, speed: 2 }
```

## Trouver les composants

Un composant qui apporte des types **ne se déclare pas dans le YAML** :

- `discover()` : un type inconnu fait importer les composants externes locaux ;
- `auto_load()` : les composants qui nomment des types (`zilloscope`, `zilloscope_mode`, `zilloscope_effects`)
  chargent ceux qui les apportent ;
- `source_filter()` : un type qui a ses propres sources (`sources=`, `component=__name__`) n’est compilé que s’il sert.
  L’appareil ne compile que les effets que son YAML nomme ; le simulateur les compile tous, pour son banc de test.

## Côté C++

`components/zilloscope/registry.h` : le registre tient une fabrique par sorte de type.

```cpp
registry.effects().add<PlasmaEffect>("plasma");  // PlasmaEffect(params), or PlasmaEffect() without options
registry.effects().add("fire", [](const Params &params, Registry &) -> std::unique_ptr<Effect> {
  // a lambda when the factory does more than build the type
  return std::unique_ptr<Effect>(new FireEffect(int(param_int(params, "block", 2)), fx::Pace(params)));
});
```

| Accès | Fabrique |
|---|---|
| `screens()`, `notifications()` | les écrans, les écrans de notification |
| `modes()`, `effects()` | les plateformes de mode, les effets |
| `views<V>()` | les vues d’un type de mode (`ClockView`, `WeatherView`…) |
| `extensions()` | les implémentations des extensions |

Chaque composant enregistre ses types **explicitement**, par une fonction `<composant>_register(Registry &)`, jamais
par un initialiseur statique, qu’un éditeur de liens peut supprimer. Un type déjà enregistré garde le premier.

## Les options

Les options arrivent au constructeur **en texte**, `Params` (`params.h`), comme le YAML les donne : le code généré
pour l’appareil et la configuration du simulateur passent le même texte, lu de la même façon.

| Fonction | Lit |
|---|---|
| `param_text` | un texte |
| `param_int` | un entier, décimal ou hexadécimal après `0x` |
| `param_float` | un flottant ; une valeur non finie donne la valeur par défaut |
| `param_bool` | `true`, `1`, `yes`, `on` ou leurs contraires |
| `param_color` | une couleur |

Le détail des options d’un type : [Les options](/fr/dev/custom/component-options).
