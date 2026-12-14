# Les fichiers YAML

Un afficheur a deux YAML, dans `projects/<projet>/esphome/devices/` : le **YAML partagé**, que lisent l’appareil, le
simulateur et la carte, et le **YAML du matériel**, que lit l’appareil seul.

```text
megazillo-waveshare.yaml (matériel)            megazillo.yaml (partagé)
  esphome, esp32, psram, wifi, api, ota          zilloscope: (taille, écrans, capabilities…)
  display: hub75                                 zilloscope_mode:
  capabilities liées (zilloscope_rtc…)           zilloscope_effects:
  zilloscope_web: (mirror, storage)              zilloscope_paint:, zilloscope_web:
  packages:                                              ▲
    megazillo: !include megazillo.yaml ──────────────────┘
```

## Avec l’agent

```text
Crée un afficheur de 64 × 32 appelé hallway.
Ajoute un capteur de luminosité BH1750 à la Zillominee.
```

Le skill `new-display` écrit les deux YAML d’un nouveau projet : le YAML partagé avec le squelette, puis le YAML du
matériel ([Créer un afficheur](/fr/dev/agent/new-display)). Une capability se lie dans le YAML du matériel
([Une capability ou une extension](/fr/dev/agent/extensions)). L’agent valide ensuite la configuration, sans compiler
([Compiler et flasher](/fr/dev/build/compile-and-flash)).

## Le YAML partagé

`<projet>.yaml` : ce que voient le simulateur et la carte. Il ne contient **aucun matériel**.

| Bloc | Contenu |
|---|---|
| `zilloscope:` | le projet, la taille, l’affichage (`display_id`), l’heure (`time_id`), les écrans, le mode par défaut, la graine, l’univers E1.31, l’alimentation, les **capabilities activées** et leurs options, les entités du socle |
| `zilloscope_mode:` | les modes, avec leur vue |
| `zilloscope_effects:` | les effets, leur nom et leurs options, dans l’ordre |
| `zilloscope_paint:`, `zilloscope_web:` | le mode dessin et la page de l’afficheur, avec ce qu’ils ont de commun aux deux |

`tools/gen_config.py` le valide avec ESPHome, dans un matériel de remplacement construit en mémoire. Changer ce fichier
change l’empreinte de l’afficheur : le module miroir de la carte est à reconstruire.

**Pas de lambda** dans ce fichier : le simulateur et les miroirs ne pourraient pas l’exécuter.

## Le YAML du matériel

`<projet>-<carte>.yaml` (`megazillo-waveshare.yaml`, `zillominee-esp32.yaml`) : l’appareil seul.

| Bloc | Contenu |
|---|---|
| `esphome:`, `esp32:`, `psram:` | la carte, la puce, la mémoire |
| `wifi:`, `api:`, `ota:`, `logger:` | le réseau ; `api: custom_services: true` (les services des extensions) et `homeassistant_states: true` (les entrées des modes) |
| `time:` | la source de l’heure (`homeassistant`, une RTC) |
| `display:` (et `light:`) | la sortie : `hub75`, ou une lumière adressable et son `addressable_light`, avec le câblage |
| `zilloscope_<capability>:` | la **liaison** de chaque capability activée à son composant ESPHome |
| `zilloscope_web:` | ce qui est propre à l’appareil : `mirror`, `storage`, `gallery`, `brightness_light` |
| `packages:` | le YAML partagé, inclus |

Le YAML du matériel peut retoucher le partagé : la Zillominee retire le nombre de luminosité du socle
(`brightness_number: !remove`), sa luminosité étant celle de sa lumière.

**Les secrets** (`secrets.yaml`, hors de git) : `wifi_ssid`, `wifi_password`, la clé de l’API (`openssl rand -base64
32`).

## Les composants externes

Les composants du socle et du projet sont des **composants externes** d’ESPHome. Un afficheur du dépôt les trouve
d’après le YAML partagé ; seuls les composants qui apportent des blocs se déclarent, ceux qui n’apportent que des types
sont chargés d’après les types choisis ([Le registre](/fr/dev/architecture/registry)).

## Les liaisons des capabilities

Une capability s’**active** dans le YAML partagé, et se **lie** dans le YAML du matériel, à un composant ordinaire
d’ESPHome :

```yaml
# megazillo.yaml (partagé)
zilloscope:
  capabilities:
    motion:
      on_tap: next_effect

# megazillo-waveshare.yaml (matériel)
motion:
  - platform: qmi8658
    id: imu
    address: 0x6B
    update_interval: 33ms

zilloscope_motion:
  motion_id: imu
  tap_threshold: 0.5g
  present:
    name: IMU
```

Une capability activée mais pas liée n’est jamais présente : ses effets montrent leur écran d’indisponibilité. Chaque
liaison et ses options : [Les options YAML](/fr/dev/reference/yaml#les-liaisons-des-capabilities).
