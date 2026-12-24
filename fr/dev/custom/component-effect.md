# Un effet, pas à pas

Un effet est un **type** du mode `effects`, dessiné par un projet d’afficheur pour sa taille. Il tourne à trois
endroits : sur l’appareil, dans le simulateur et dans le miroir WebAssembly de la carte. Les trois doivent dessiner
**les mêmes pixels au même pas**. Cette page suit la création d’un effet, de la première ligne de C++ jusqu’à sa
mesure sur la puce de l’afficheur, avec un exemple réel : `sweep`, une barre de lumière qui balaie Megazillo
(`projects/megazillo/esphome/components/megazillo_effects/sweep.cpp`).

| Étape | Où | Ce qu’on obtient |
|---|---|---|
| 1. La classe et son dessin | `<type>.h`, `<type>.cpp` | l’effet en C++, sans aucune plateforme |
| 2. L’enregistrement | `register_<type>`, `__init__.py` | le type connu d’ESPHome et du simulateur, avec ses options |
| 3. L’essai | banc du simulateur | l’effet à l’écran, avant de toucher au YAML |
| 4. La mesure | `bench_effects.py`, sur le PC puis sur la puce | ses images identiques partout, son temps de dessin |
| 5. La configuration | YAML du projet, tableau de bord, tests | l’effet sur l’afficheur et dans Home Assistant |

Les commandes de cette page se lancent à la racine du dépôt `zilloscope-sdk`.

::: tip Avant de concevoir un effet
Lisez la fiche du socle sur les effets rapides, [`components/zilloscope_fx/PERFORMANCE.md`](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/components/zilloscope_fx/PERFORMANCE.md) : ce qui coûte sur
l’ESP32 (flottants, divisions, racines, appels de bibliothèque), les façons de réduire ce coût (tables par ligne et par
colonne, tables construites une fois dans `start()`, entiers dans la boucle des pixels, objets dessinés seulement à
leur portée, écriture directe du canevas), la table de sinus, et le budget de chaque afficheur. Sur Megazillo, 1 µs
par pixel fait déjà 12 ms par image.
:::

## Avec l’agent

```text
Un effet de neige pour Megazillo, avec du vent.
```

Le skill `new-effect` suit ces étapes, après des maquettes animées parmi lesquelles vous choisissez :
[Écrire un effet](/fr/dev/agent/new-effect). Cette page dit ce qu’il écrit, pour le relire ou l’écrire vous-même.

## 1. La classe et son dessin

Les effets d’un projet sont dans son composant `projects/<projet>/esphome/components/<projet>_effects/` : une paire
`<type>.h` et `<type>.cpp` par effet, **à la racine du composant** (ESPHome ne compile que ces fichiers-là).

La classe dérive de `zilloscope::Effect` (`components/zilloscope/effect.h`) :

```cpp
#pragma once
#include "../zilloscope/effect.h"
#include "../zilloscope/params.h"
#include "../zilloscope/registry.h"

namespace megazillo {

// A bar of light sweeping across the display and back, its colour slowly turning.
class SweepEffect : public zilloscope::Effect {
 public:
  explicit SweepEffect(const zilloscope::Params &params);
  const char *type() const override { return "sweep"; }
  void start(zilloscope::Canvas &canvas, zilloscope::Rng &rng) override;
  void render(zilloscope::Canvas &canvas, uint64_t now_ms, uint32_t dt_ms, zilloscope::Rng &rng) override;

 private:
  zilloscope::fx::Pace pace_;  // the speed option (fx.h)
  uint8_t hue_ = 0;   // the first colour, drawn at the start
};

// Adds the "sweep" effect type to the registry (called by the generated configuration when the YAML uses it).
void register_sweep(zilloscope::Registry &registry);

}  // namespace megazillo
```

| Méthode | Appelée | Rôle |
|---|---|---|
| le constructeur | à la création de l’effet | lit les options (`param_float`, `param_int`, `param_bool`, `param_text`, `param_color` de `params.h`) |
| `type()` | | le nom du type, celui du YAML |
| `start(canvas, rng)` | une fois, au démarrage de l’effet | tire la graine, prépare les tables et les tampons |
| `render(canvas, now_ms, dt_ms, rng)` | à chaque pas de 33 ms | dessine **tout** le canevas |

`now_ms` est le temps depuis le démarrage de l’effet, un multiple de 33 ms, sur 64 bits : il le reste dans chaque
produit (`fx::tmul` et `fx::sin_phase` le prennent tel quel).

Le dessin :

```cpp
#include "../zilloscope_fx/hot.h"  // first: -O2 in a -Os firmware
#include "sweep.h"

#include <algorithm>
#include <cmath>

#include "../zilloscope_fx/fx.h"

namespace megazillo {

using namespace zilloscope;

SweepEffect::SweepEffect(const Params &params)
    : pace_(params) {}

void SweepEffect::start(Canvas &canvas, Rng &rng) { hue_ = uint8_t(rng.below(256)); }

void SweepEffect::render(Canvas &canvas, uint64_t now_ms, uint32_t dt_ms, Rng &rng) {
  const uint64_t now = pace_.at(now_ms);
  const int width = canvas.width(), height = canvas.height();
  // One way and back in 4 s; the colour turns once in 25.6 s
  const float bar = (fx::sin_phase(now, 4000) + 1.0f) * 0.5f * float(width - 1);
  const uint8_t hue = uint8_t(hue_ + fx::tmul(now, 1, 100));
  for (int x = 0; x < width; x++) {
    const float distance = std::fabs(float(x) - bar);
    const uint8_t value = distance >= 24.0f ? 0 : uint8_t(255.0f - distance * 10.0f);  // a glow 24 pixels wide
    const Rgb color = hsv(hue, 255, value);
    for (int y = 0; y < height; y++)
      canvas.set(x, y, color);
  }
}

}  // namespace megazillo
```

Ce que cet exemple respecte, et que tout effet doit respecter (le détail est dans [Les règles](/fr/dev/custom/component-rules)) :

- **`hot.h` en première ligne** : le fichier est compilé en `-O2` dans un firmware en `-Os`, sans changer un pixel.
- **Déterminisme** : le temps vient de `now_ms`, jamais de `millis()` ni d’une horloge ; le hasard vient seulement
  du `Rng` reçu (ici, la couleur de départ, tirée dans `start`).
- **Mémoire courte** : une image ne dépend que de la graine et du temps. Un miroir qui arrive en retard ne rejoue
  que la dernière minute.
- **Les mêmes flottants partout** : pas de `std::sin`, `std::cos`, `std::exp` ni `std::pow`, qui n’arrondissent pas
  de la même façon sur l’ESP32, sur le PC et en WebAssembly. À la place : `fx::sin_phase(temps, période)`,
  `fx::isin`, `fx::wave`.
- **Des entiers de même type** : sur l’ESP32 et l’ESP32-S3, `uint32_t` est un `unsigned long`, alors que c’est un
  `unsigned int` sur le PC. `std::min(t, 7000u)` compile donc sur le PC et échoue pour l’appareil ; `fx::min` et
  `fx::max` acceptent deux types d’entiers.

Les kits de dessin évitent de tout réécrire : `zilloscope_gfx` (le canevas, ses formes, ses couleurs, les dessins en
lettres de `drawing.h`), `zilloscope_fx` (`fx.h` : table de sinus, `Fb`, sprites, dégradés ; `pen.h` : le crayon du
pixel art ; `cycles.h` : tirages à partir du temps seul), et ceux des projets (`kit.h` de la Zillominee, `palette.h` de
Megazillo). Les effets existants du projet sont les meilleurs modèles.

### Un effet qui se sert de capabilities

Un effet qui se sert d’une capability (voir [Les capabilities](/fr/user/capabilities/overview)) la déclare en C++ comme
dans son enregistrement Python, et dessine dans `draw_step` au lieu de `render` :

```cpp
// Sand that slides with the tilt (motion, required), brighter with the room's light (light, optional).
class SandEffect : public zilloscope::Effect {
 public:
  const char *type() const override { return "sand"; }
  zilloscope::EffectCapabilities capabilities() const override {
    using zilloscope::Capability;
    const auto motion = zilloscope::capability_bit(Capability::MOTION);
    const auto light = zilloscope::capability_bit(Capability::LIGHT);
    return {motion, light, motion | light};  // required, optional, live (values drawn)
  }
  void draw_step(zilloscope::Canvas &canvas, const zilloscope::EffectContext &ctx) override {
    const float tilt = ctx.sensed.acceleration[0];               // in g, taken at the start of the step
    const float lux = ctx.has(zilloscope::Capability::LIGHT) ? ctx.sensed.lux : 200.0f;
    // ...
  }
};
```

| Membre | Rôle |
|---|---|
| `capabilities()` | `required` : sans elles, l’effet montre son écran d’indisponibilité ; `optional` : il tourne sans, privé de ce qui en dépend ; `live` : celles dont il **dessine** les valeurs |
| `draw_step(canvas, ctx)` | dessine un pas ; `ctx.now_ms`, `ctx.rng` comme `render`, plus `ctx.has(…)` (la capability est-elle là à ce pas) et `ctx.sensed` (ses valeurs, arrondies) |
| `render_unavailable(canvas, ctx, missing)` | dessine un pas quand une capability obligatoire manque ; par défaut l’écran du socle (« NO » et les capabilities manquantes, `unavailable.h`), dont les morceaux (`draw_missing_labels`, `draw_crossed_circle`, `unavailable_color`) servent à un écran maison |

Le socle garde ces effets déterministes :

- les valeurs ne se lisent que dans `ctx.sensed`, relevées une fois au début du pas : jamais le capteur lui-même ;
- quand une capability dont l’effet se sert (obligatoire ou optionnelle) arrive ou disparaît, le contrôleur
  **redémarre** l’effet à ce pas : son état ne dépend jamais du moment du changement, et un miroir le rejoue depuis
  ce pas, avec la présence que lui donne l’état de l’afficheur ;
- un effet `live` dessine des valeurs que les miroirs ne calculent pas : il peut donc garder un état d’un pas à
  l’autre (une petite simulation : les billes de `marbles`, dans `megazillo_effects/marbles.cpp`). Les miroirs le
  suivent s’il sait **se sauver** (plus bas) ; sinon, tant que ses capabilities sont là, la carte montre un
  remplaçant (« LIVE ») sur un écran sombre. Son écran d’indisponibilité, lui, est reflété ;
- `ctx.sensed.acceleration` suit les axes d’un téléphone (x à droite, y en haut, z vers celui qui regarde ; la mesure
  de l’accéléromètre, `(0, 1, 0)` debout) : la gravité sur la toile, dont l’axe y descend, est `(-x, y)` ;
- un effet qui se sert de motion reçoit les tapes (`ctx.sensed.taps` change) : l’`on_tap` du YAML ne joue pas tant
  qu’il tourne.

Un nom de méthode à part (`draw_step`, pas `draw`) : une fonction `draw()` de l’effet la masquerait.

### Un effet live qui se sauve

Pour suivre un effet live, un miroir (la carte, la page du simulateur) part d’un **instantané** pris par l’appareil
à un pas, puis rejoue les pas suivants avec les valeurs que l’appareil a captées : les mêmes pixels, au même pas.
L’appareil les envoie par la fonction `live` de sa page web (`zilloscope_web`) ; le relais de l’add-on les passe aux
cartes, le simulateur à sa page. L’instantané garde le pas, le générateur et les valeurs captées ; l’effet, lui,
écrit et relit son propre état :

```cpp
bool saves_state() const override { return true; }

void MarblesEffect::save_state(zilloscope::ByteWriter &out) const {
  out.u16(uint16_t(marbles_.size()));
  for (const Marble &m : marbles_) {
    out.f32(m.x);
    out.f32(m.y);
    out.f32(m.vx);
    out.f32(m.vy);
  }
  out.u32(taps_);
  out.u8(taps_known_ ? 1 : 0);
}

bool MarblesEffect::load_state(zilloscope::ByteReader &in) {
  if (in.u16() != marbles_.size())
    return false;  // another count: another configuration
  std::vector<Marble> loaded = marbles_;
  for (Marble &m : loaded) {
    m.x = in.f32();
    m.y = in.f32();
    m.vx = in.f32();
    m.vy = in.f32();
  }
  const uint32_t taps = in.u32();
  const bool known = in.u8() != 0;
  if (!in.done())
    return false;
  // ... refuse a value that is not finite, then keep what was read
  marbles_ = loaded;
  taps_ = taps;
  taps_known_ = known;
  return true;
}
```

| Membre | Rôle |
|---|---|
| `saves_state()` | vrai : l’effet sait se sauver, les miroirs le suivent |
| `save_state(out)` | écrit, après un pas, tout ce dont ses pas suivants dépendent, hors du générateur et des valeurs captées (le contrôleur les garde) |
| `load_state(in)` | relit ce que `save_state` a écrit, sur un effet du même type et des mêmes options, démarré de la même façon ; `false` s’il ne peut pas (rien de changé alors) |

`ByteWriter` et `ByteReader` (`components/zilloscope/bytes.h`, la seule façon du socle d’écrire et de lire des
octets) écrivent et lisent `u8`, `u16`, `u32`, `i16`, `f32` et `text`, petit-boutistes. Les flottants passent **bit pour bit** : une simulation s’écarte de la moindre
erreur. Au-delà de la fin, toute lecture donne 0 et `ok()` devient faux : `load_state` vérifie `done()` (tous les
octets lus, aucun au-delà de la fin) une fois, à la fin, et refuse une valeur qui n’est pas un nombre fini avant qu’elle n’atteigne un `int`.

`tests/live_effects_test.cpp` vérifie qu’un miroir parti d’un instantané pris à un pas quelconque, nourri des mêmes
valeurs, dessine les images de l’appareil ; `tests/join_test.cpp` compte les effets live suivis ainsi.

## 2. L’enregistrement

Le type s’enregistre deux fois, sous le même nom.

**En C++**, une fonction `register_<type>` ajoute la fabrique au registre, à la fin de `sweep.cpp` :

```cpp
void register_sweep(Registry &registry) { registry.effects().add<SweepEffect>("sweep"); }
```

**En Python**, une ligne dans le `__init__.py` du composant déclare le type, sa taille, ses options et ses fichiers :

```python
# sweep: a bar of light sweeping across the display and back.
# speed: pace of the sweep, 1 = one way and back in 4 s.
_effect("sweep", cv.Schema({cv.Optional("speed"): registry.SPEED}))
```

`_effect`, fait une fois par `registry.effects_of("megazillo", _SIZE, __name__)`, appelle `registry.register_effect`
avec la fonction du type `megazillo::register_sweep` et la taille du projet (`registry.exactly(192, 64)` : ESPHome refuse
l’effet sur un afficheur d’une autre taille) et les fichiers `sweep.cpp` et `sweep.h` ; un effet écrit en plus de
fichiers nomme les autres dans `sources=` (`screensavers` de Megazillo). Le schéma valide les options du
YAML et donne ses champs au banc du simulateur (voir [Les options](/fr/dev/custom/component-options)).
Un effet qui se sert d’une **capability** (une fonction matérielle optionnelle de l’afficheur : carte SD, capteur
de mouvement, de présence, de luminosité, son…, voir [Les capabilities](/fr/user/capabilities/overview)) la déclare,
obligatoire ou optionnelle, dans `extensions=` (une capability est une **extension** du socle, et un effet peut
exiger toute extension de la même façon), et une option qui en a besoin passe par `registry.needs` :

```python
registry.register_effect("sand", "megazillo::register_sand", sizes=_SIZE,
                         extensions={"motion": registry.REQUIRED, "mic": registry.OPTIONAL},
                         schema=cv.Schema({cv.Optional("tilt"): registry.needs("motion", cv.boolean)}))
```

| Déclaration | Sur un afficheur qui n’a pas l’extension |
|---|---|
| `REQUIRED` | `esphome config` refuse l’effet |
| `OPTIONAL` | l’effet est accepté, et tourne sans ce qui en dépend |
| `needs(…)` sur une option | `esphome config` refuse l’option écrite dans le YAML (sa valeur par défaut ne demande rien) |

`FILTER_SOURCE_FILES = registry.source_filter(__name__)` ne laisse compiler sur l’appareil que les effets que son YAML
nomme. Le test natif, lui, prend tous les `.cpp` des projets : rien à y ajouter.

## 3. L’essayer dans le simulateur

Le simulateur compile **tous** les types du projet, même ceux que le YAML n’utilise pas : l’effet s’essaie avant
d’être ajouté à la configuration.

```bash
python3 tools/simulator.py megazillo build
python3 tools/simulator.py megazillo run
```

Dans la page du simulateur, la carte **Test bench** propose le type `sweep` et le champ de son option `speed` :
l’effet s’applique sur l’appareil simulé et sur le miroir de la page, et y reste jusqu’à `back to the YAML`.

## 4. Le mesurer

Sur l’appareil, un effet dessine à chaque pas de 33 ms, avec la sortie des LED et le réseau dans la même boucle.
Trop lent, il fait sauter des pas et l’image saccade. La mesure se fait en trois étages, du moins cher au plus
lourd ; les deux premiers sont ici, le troisième et le budget de chaque puce sont dans
[Rapide sur l’ESP32](/fr/dev/custom/component-performance) et dans [la fiche du socle](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/components/zilloscope_fx/PERFORMANCE.md).

### Sur le PC

```bash
python3 tools/bench_effects.py megazillo sweep
```

```text
megazillo: 192 x 64, 1000 steps x 3 start times, on this PC (us per render; the ESP32 is 50 to 200 times slower, more so on float code)
effect  frames vs HEAD  before  after  max
sweep              new           11.6  136
```

Le banc dessine chaque effet seul, 1 000 pas depuis trois instants (0, un jour, 23 jours), et compare ses images à
celles du dernier commit (`new` pour un effet nouveau, `same` ou `CHANGED` ensuite). Un nom absent du YAML est pris
comme un type du projet, avec ses options par défaut. Le temps du PC classe les effets, mais ne dit pas celui de
l’ESP32.

### Sur la puce de l’afficheur : le firmware de banc

Le firmware de banc (`tools/effect_bench/board/`) est un firmware ESP-IDF tout simple, sans ESPHome, sans LED, sans
réseau. Il est construit avec les effets du projet et les réglages de compilation de l’afficheur : `-Os`, 240 MHz, et
ceux de la puce (`sdkconfig.defaults.<puce>`). Il dessine chaque effet sur la puce et renvoie ses temps et l’empreinte
de ses images par USB.

Il faut une carte de la puce de l’afficheur, celle de son YAML matériel :

| Projet | Puce | Carte de banc | Port |
|---|---|---|---|
| Zillominee | ESP32 | une carte ESP32 nue (DevKit) | pont USB : `/dev/ttyUSB0` |
| Megazillo | ESP32-S3 | sa propre carte, tant qu’elle n’est pas en service | USB de la puce : `/dev/ttyACM0` |

::: warning Le banc flashe la carte
Il remplace son firmware. Une carte de test, ou la carte d’un afficheur pas encore en service, jamais un afficheur
en usage.
:::

L’ESP-IDF est celui qu’ESPHome installe : compilez une fois un afficheur ESP32 avant le premier banc. Sous WSL, la
carte passe par `usbipd` (dans un PowerShell administrateur pour `bind`, une seule fois par carte) :

```powershell
usbipd list
usbipd bind --busid <id>
```

```bash
"/mnt/c/Program Files/usbipd-win/usbipd.exe" attach --wsl --auto-attach --busid <id>
```

`--auto-attach` laisse la commande tourner : la console USB de l’ESP32-S3 disparaît à chaque reset, et revient
seule. Puis, dans un autre terminal :

```bash
python3 tools/bench_effects.py megazillo sweep --port /dev/ttyACM0
```

```text
building and flashing the bench firmware for the esp32s3 on /dev/ttyACM0 (log: build/effect-bench/megazillo/esp32s3.log)
flashed; the board renders 1 effect(s), 300 steps x 3 start times each...
  sweep 44fecec5 900 850.1 861
megazillo: 192 x 64, on the board's esp32s3, the computation alone (ms per render)
effect   avg   max  frames vs PC
sweep   0.85  0.86          same
```

| Colonne | Sens |
|---|---|
| `avg`, `max` | le temps de dessin d’une image sur la puce, en millisecondes : le calcul seul, sans la boucle de l’appareil (environ 15 % de moins que dans la boucle, mesuré sur la Zillominee) |
| `frames vs PC` | `same` : la puce dessine exactement les images du PC ; `DIFFERENT` : un calcul n’arrondit pas pareil (une fonction de bibliothèque, un `double`) |

La première compilation prend quelques minutes ; les suivantes, quelques secondes. Plusieurs effets se mesurent
d’un coup (`bench_effects.py megazillo sweep plasma --port …`), et sans nom, tous ceux du YAML. `--chip esp32s3`
force la puce, `--steps N` change le nombre de pas.

## 5. L’ajouter à l’afficheur

**Le YAML** : une ligne dans la liste `zilloscope_effects:` du YAML partagé du projet
(`projects/megazillo/esphome/devices/megazillo.yaml`), à la place voulue dans la liste ; son nom est celui de
Home Assistant et la graine de son hasard (voir [Les effets](/fr/user/customize/effects)).

```yaml
zilloscope_effects:
  - plasma: { name: plasma }
  - sweep: { name: sweep, speed: 1.5 }
```

Puis la vérification de la configuration, sans compiler :

```bash
python3 tools/toolchain.py run esphome config projects/megazillo/esphome/devices/megazillo-waveshare.yaml
```

**Le tableau de bord** : chaque effet du YAML a son icône dans `EFFECT_ICONS` de
`projects/<projet>/home-assistant/dashboard.py` (un test le vérifie) :

```python
    "sweep": "mdi:arrow-left-right",
```

**Les tests** :

```bash
python3 tools/run_tests.py
python3 tools/simulator.py megazillo test mirror
```

| Test | Ce qu’il vérifie |
|---|---|
| le témoin du projet (`witness`) | les images d’un scénario rejoué. Un effet ajouté au YAML change le témoin : c’est voulu, on l’enregistre à nouveau avec `python3 tools/run_tests.py --record-witness`, et on le dit dans le commit |
| la jonction (`join`) | chaque effet du YAML, rejoint après 4 000 pas par un miroir neuf : il doit dessiner la même chose (la mémoire courte) |
| `test mirror` | le miroir WebAssembly face au simulateur, mode par mode : `0 / N steps differ` |

Le détail des tests est dans [Tester](/fr/dev/custom/component-testing). Enfin, le firmware de l’afficheur se
recompile et se téléverse (voir [Flasher l’afficheur](/fr/user/firmware/flash)), et le module miroir de la carte se
recopie dans Home Assistant : son empreinte suit le code et le YAML.

## Et la documentation

Un effet de plus se documente sur les pages de son projet, dans les deux langues, et nulle part ailleurs : les autres
pages y renvoient.

| Où, dans ce site | Quoi |
|---|---|
| `illustrations/<projet>.yaml` | une ligne par effet : `effects/<nom>: { effect: <nom> }` |
| `public/media/<projet>/effects/` | ses images, dessinées depuis `zilloscope-sdk` : `npm run illustrate -- <projet>`, dans `web/` |
| `user/projects/<projet>-effects.md` | son bloc, dans la section de son type : le nom, les options du YAML, ce qu’on voit, l’image ; le nombre d’effets et de types, en tête de page |
| la même page, « Les options des types » | pour un nouveau type ou une nouvelle option, sa ligne |
| `illustrations/MAP.md` | une ligne par image |

Un effet se montre dans la grille de la page du projet seulement s’il y prend la place d’un autre. Modèles :
[Les effets de Megazillo](/fr/user/projects/megazillo-effects),
[Les effets de la Zillominee](/fr/user/projects/zillominee-effects).
