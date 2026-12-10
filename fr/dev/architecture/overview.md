# Vue d’ensemble

Le socle est écrit une fois et tourne à trois endroits : l’appareil, le simulateur et les miroirs. Cette section
l’explique pour lui-même, pour qui veut comprendre le SDK ou coder sans agent ; elle sert aussi à relire ce que fait
l’agent. La carte que lit l’agent est `ARCHITECTURE.md`, à la racine du dépôt.

## Les couches

```text
              déclarations Python (components/*/__init__.py, registry.py)
              types, extensions, capabilities, leurs entités, services, onglets
                    │                                   │
          génération d’ESPHome (main.cpp)       tools/gen_config.py
                    │                    (zilloscope_config.h, config.json)
                    ▼                                   ▼
  ┌──────────────────────────────────────────────────────────────────────┐
  │ la logique partagée du socle, C++17, sans plateforme                 │
  │ contrôleur, registre, modes, écrans, effets, extensions, canal web   │
  └──────────────────────────────────────────────────────────────────────┘
        │                       │                          │
  liaison ESPHome          le simulateur              les miroirs
  (*_esphome.*)            (sim/port, WebAssembly,    (sim/mirror, WebAssembly :
  l’appareil               web/simulator)             la carte, la page)
```

| Couche | Ce qu’elle fait |
|---|---|
| **Les déclarations Python** | chaque composant y déclare ses types et ses extensions, une fois ; ESPHome en génère le code de l’appareil, `tools/gen_config.py` la configuration du simulateur et des miroirs |
| **La logique partagée** | le contrôleur et tout ce qu’il fait tourner, en C++17 qui ne connaît ni ESPHome, ni ESP-IDF, ni Emscripten ; construite trois fois depuis les mêmes fichiers |
| **La liaison ESPHome** | les fichiers `*_esphome.*`, laissés hors de la construction WebAssembly : l’affichage, l’heure, les préférences, les classes d’entités, le serveur HTTP ([La liaison ESPHome](/fr/dev/architecture/esphome-binding)) |
| **Le simulateur** | le même contrôleur dans Node : il répond à l’API native d’ESPHome et sert la page de l’afficheur ([Simulateur et miroir](/fr/dev/architecture/simulator-and-mirror)) |
| **Les miroirs** | le même contrôleur dans un navigateur, nourri par l’état que publie l’appareil : ils dessinent les mêmes pixels |

**Tout ce qu’est un afficheur vient de son YAML, par Python.** Rien n’est recopié à la main d’un côté à l’autre :
l’appareil le reçoit de la génération de code d’ESPHome, le simulateur et les miroirs de `gen_config.py`, qui vérifie
que les deux font les mêmes appels.

## Le socle et les projets

| | Le socle (`components/`) | Un projet (`projects/<nom>/`) |
|---|---|---|
| Fait | le contrôleur, les modes, les notifications, le flux E1.31, la page web, les capabilities, les liaisons | les écrans, les vues des modes, les effets |
| Dessine | rien qui dépende d’une taille | tout, pour sa taille |
| Exemple | `zilloscope_mode_weather` : les données de la météo, lues dans Home Assistant | la vue de la météo de Megazillo |

La règle : **rien de propre à une résolution dans le socle**. Le socle ne fournit aucun écran : un projet les dessine
tous, sinon sa configuration est refusée.

## Ce qu’un composant apporte

| Il apporte | Déclaré par | Page |
|---|---|---|
| des **types** : écrans, notifications, plateformes de mode, vues, effets | `register_screen`, `register_mode_platform`, `register_view`, `register_effect` | [Le registre](/fr/dev/architecture/registry) |
| une **extension** : entités et services Home Assistant, réglages, règles du pas, assistant de mise en place, onglet de la page | `register_extension` (`capability.declare` pour une capability) | [Extensions et capabilities](/fr/dev/architecture/extensions) |

## Le même code partout

Le contrôleur avance par **pas de 33 ms** numérotés depuis l’epoch, et tout son hasard vient de générateurs amorcés
par la configuration et le pas. L’appareil, le simulateur et chaque miroir dessinent donc la même image au même pas,
sans s’envoyer d’images : le miroir reçoit seulement l’**état d’affichage**, une ligne de texte (le mode, l’effet, le
pas où ils ont commencé…), et calcule le reste. C’est ce que garantit [Pas et déterminisme](/fr/dev/architecture/steps-and-determinism),
et ce que vérifient [Les garanties](/fr/dev/architecture/guarantees).

## Les fichiers du socle

| Fichier de `components/zilloscope/` | Rôle |
|---|---|
| `controller.h` | le contrôleur : cycle de vie, services, étapes, miroir ([Le contrôleur](/fr/dev/architecture/controller)) |
| `registry.h`, `registry.py` | le registre des types et des extensions |
| `screen.h`, `mode.h`, `effect.h` | les interfaces des écrans, des modes et des effets |
| `extension.h`, `setup.h`, `settings_store.h` | les extensions, leurs assistants, les réglages gardés |
| `capabilities.h` | les sept capabilities et les valeurs qu’elles captent |
| `display_state.h` | l’état d’affichage publié aux miroirs |
| `types.h`, `params.h`, `inputs.h` | le pas, l’heure, les notifications, les options, les entrées Home Assistant et leurs changements |
| `e131*.h` | la réception E1.31 et l’arbitrage des sources |
| `zilloscope_esphome.*` | la liaison ESPHome |

Les autres composants du socle : les modes (`zilloscope_mode_*`), le mode effets (`zilloscope_effects`), le dessin
(`zilloscope_gfx`, `zilloscope_fx`, `zilloscope_fonts`), la page web (`zilloscope_web`), `paint` et les capabilities
(`zilloscope_clock`, `_light`, `_mic`, `_motion`, `_presence`, `_sd`, `_speaker`).
