# Compiler et flasher

Un firmware se compile avec ESPHome, à travers les outils de construction du dépôt
([Les outils de construction](/fr/dev/tools/toolchain)). Le premier flash passe par l’USB ; les suivants, par le
réseau. Le guide de l’utilisateur : [Flasher l’afficheur](/fr/user/firmware/flash).

## Avec l’agent

```text
Vérifie la configuration de Megazillo.
Compile le firmware de Megazillo.
Flashe Megazillo par OTA.
Flashe Megazillo par USB, la carte est sur /dev/ttyACM0.
```

L’agent vérifie une configuration de lui-même, après un changement du YAML (`esphome config`, sans compiler). Il ne
compile et ne flashe un firmware que **sur votre demande explicite** (`CLAUDE.md`). Aucun skill ne s’en charge : il
passe par les commandes de cette page, sur votre machine ou dans l’image, selon votre réponse à `/setup`.

- **Par USB**, branchez la carte vous-même et, sous WSL, rattachez-la (`usbipd attach`) : l’agent ne touche pas au
  matériel.
- **Après un flash d’essai**, demandez-lui de reflasher le firmware habituel : il le construit depuis le dernier
  commit, dans un `git worktree` du `HEAD` si l’arbre a des changements.
- **Après le flash**, « Déploie la carte. » : le skill `card-deploy` recopie le module miroir dans Home Assistant.

Les mêmes étapes, à la main :

## Vérifier, puis compiler

```sh
python3 tools/toolchain.py run esphome config projects/megazillo/esphome/devices/megazillo-waveshare.yaml
python3 tools/toolchain.py run esphome compile projects/megazillo/esphome/devices/megazillo-waveshare.yaml
```

`config` valide le YAML du matériel avec les schémas du socle et du projet : les tailles, les extensions exigées, les
emplacements d’écran. `compile` construit le firmware dans `build/esphome/`. Avec `mirror: true`, la compilation
construit aussi le module miroir avec Emscripten, pour l’embarquer.

**Depuis du code commité.** L’empreinte que publie l’appareil couvre le YAML et le code qui dessine. Un firmware
construit depuis un arbre modifié publie une empreinte qu’aucun module miroir commité n’a : la carte le signale. Après
un essai, reconstruisez le firmware habituel depuis le dernier commit (un `git worktree` du `HEAD` si l’arbre a des
changements).

## Le premier flash, par USB

```sh
python3 tools/toolchain.py run esphome upload projects/megazillo/esphome/devices/megazillo-waveshare.yaml --device /dev/ttyACM0
```

| Carte | Port |
|---|---|
| ESP32 avec pont USB (DevKit) | `/dev/ttyUSB0` |
| ESP32-S3 par son propre USB | `/dev/ttyACM0` |

Sous WSL, la carte passe par `usbipd` (`usbipd bind`, une fois, dans un PowerShell administrateur, puis `usbipd attach
--wsl --busid <id>`). L’USB de l’ESP32-S3 disparaît à chaque reset : `--auto-attach` le rattache seul.

**En mode Docker** (`ZS_TOOLCHAIN=docker`), le conteneur n’a pas de port USB (`tools/toolchain.py` n’en passe aucun,
et Docker Desktop n’a pas d’USB sous Windows et macOS) : compilez dans l’image, puis faites le premier flash depuis un
navigateur, sur [web.esphome.io](https://web.esphome.io), avec le firmware qu’elle a écrit,
`build/esphome/build/<nom>/build/firmware.factory.bin` (ou depuis l’hôte avec `esptool`). Les mises à jour passent
ensuite par le réseau, comme ci-dessous.

**Un nouveau flash USB** est nécessaire quand la **table des partitions** change : la première fois que
`zilloscope_web: storage:` est ajouté (la partition des images est prise sur les deux partitions d’application). Une
OTA n’écrit que le firmware : il tournerait alors sans sa partition.

## Les mises à jour, par le réseau

```sh
python3 tools/toolchain.py run esphome upload projects/megazillo/esphome/devices/megazillo-waveshare.yaml --device megazillo.local
```

Pendant l’OTA, l’afficheur montre son **écran de mise à jour** et sa progression ; la boucle d’ESPHome est bloquée,
l’écran est poussé à chaque étape de progression (ou depuis une tâche, avec `ota_light_id`). Après un échec, le mode
d’avant revient. Les miroirs ne voient rien pendant l’OTA : la carte montre une image d’attente.

## Après le flash

Le code qui dessine ou le YAML partagé ont changé ? L’empreinte de l’appareil aussi : recopiez le module miroir dans
Home Assistant ([La carte](/fr/dev/tools/card)).

```sh
python3 tools/deploy_card.py megazillo
```
