# Les outils de construction

Construire demande ESPHome (et son Python), Emscripten, Node, Rust et CMake. Ils tournent **sur le poste** ou dans
**l’image Docker du dépôt**, au choix : `ZS_TOOLCHAIN`, que `/setup` écrit dans `.env`.

| `ZS_TOOLCHAIN` | Où | Par défaut sur |
|---|---|---|
| `local` | sur le poste, le venv des outils en tête du `PATH` | Linux, WSL |
| `docker` | dans l’image `docker/toolchain/Dockerfile` | Windows, macOS (seule l’image y est prise en charge) |

## Deux sortes de scripts

| Sorte | Scripts | En mode `docker` |
|---|---|---|
| les outils | `build_wasm.py`, `run_tests.py`, `build_card.py`, `build_addon.py`, `gen_config.py` | le script entier se relance dans l’image, et rend son code de sortie |
| ceux du poste | `doctor.py`, `deploy_card.py`, `deploy_addon.py`, `ha_api.py`, `simulator.py`, `new_display.py`, `parity.py`, `toolchain.py` | ils restent sur le poste (ils copient vers Home Assistant, gardent des instances, lisent le poste) et lancent un outil dans l’image quand il le faut |

Le lanceur n’utilise que la bibliothèque standard de Python : il démarre sur un poste qui n’a que Python, Git et
Docker.

## `toolchain.py`

```sh
python3 tools/toolchain.py build-image          # construit l’image du tag attendu (long la première fois)
python3 tools/toolchain.py tag [--published|--named]  # le tag attendu ; sa copie sur ghcr.io ; ses noms lisibles
python3 tools/toolchain.py run <commande>       # lance une commande avec les outils de construction
python3 tools/toolchain.py shell                # un shell dans l’image
python3 tools/toolchain.py version              # la version de l’image (et la plus récente publiée), ses outils
python3 tools/toolchain.py prune [--volumes]    # retire les anciens tags ; --volumes, aussi les caches
```

`run` marche dans les deux modes : dans l’image en mode `docker`, sur le poste en mode `local`. ESPHome y construit
dans `build/esphome/` :

```sh
python3 tools/toolchain.py run esphome config projects/megazillo/esphome/devices/megazillo-waveshare.yaml
python3 tools/toolchain.py run esphome compile projects/megazillo/esphome/devices/megazillo-waveshare.yaml
```

**Le tag de l’image** est un condensé des fichiers dont elle est faite : `docker/toolchain/Dockerfile`,
`tools/toolchain.versions`, `tools/requirements.lock`, `integrations/zilloscope-flights/requirements_test.lock` et
`addon/rust-toolchain.toml`, puis l’architecture pour laquelle elle est construite, celle du poste :
`zilloscope-toolchain:<condensé>-amd64` ou `-arm64`. Quand l’un d’eux change, les outils veulent la nouvelle image au
lieu de construire avec une ancienne.

**L’image publiée.** GitHub Actions construit l’image et la publie sur ghcr.io, sous le même tag
(`ghcr.io/docteurzoidberg/zilloscope-toolchain:<condensé>-<arch>`, workflow `.github/workflows/toolchain-image.yml`),
quand un push sur `main` change l’un de ses fichiers. En mode `docker`, un poste sans l’image la télécharge de là
(plusieurs Go, une fois), puis ne construit rien ; un tag pas encore publié (votre propre changement du `Dockerfile`,
un fork) se construit sur le poste avec `build-image`. Un push sur une branche `ci/` construit et vérifie l’image sans
la publier.

**Sa version.** Chaque publication porte aussi un nom lisible : sa version, `IMAGE_VERSION` de
`tools/toolchain.versions` (`ghcr.io/docteurzoidberg/zilloscope-toolchain:1.0-amd64`), et `latest-amd64` (ou
`latest-arm64`) pour la plus récente. L’image l’indique dans son étiquette `org.opencontainers.image.version`.
`toolchain.py version` et `doctor.py` affichent la version que veut cette copie du dépôt ; `version` lit aussi la plus
récente publiée, et dit quand la vôtre est plus ancienne (alors `git pull`). Montez `IMAGE_VERSION` à chaque changement
des fichiers de l’image : la publication refuse une version déjà publiée pour un autre contenu. Après chaque
publication, les anciennes images sont effacées de ghcr.io ; les deux dernières de chaque architecture restent.

## Les versions

| Outil | Sa version est dans |
|---|---|
| ESPHome et les paquets Python | `tools/requirements.txt`, figés dans `tools/requirements.lock` |
| Rust | `addon/rust-toolchain.toml` |
| Emscripten, Node, Debian, rustup | `tools/toolchain.versions` |
| les tests des intégrations de Home Assistant : leur Python 3.14 (celui de l’image vient de python-build-standalone, Debian ayant la 3.13) | `HA_PYTHON` dans `tools/toolchain.versions` |
| les paquets des tests des intégrations | `integrations/zilloscope-flights/requirements_test.txt`, figés dans `requirements_test.lock` à côté |

Les mêmes versions valent pour le poste et pour l’image : `doctor.py` compare celles du poste.

## Les mêmes fichiers dans les deux modes

Les outils du poste et l’image construisent les mêmes fichiers, à l’octet près : la configuration et le WebAssembly
de chaque afficheur, le dossier de la carte, les programmes de l’add-on (une garantie de `SPECS.md`). La date de
construction est celle du dernier commit (`SOURCE_DATE_EPOCH`), et les chemins de l’add-on sont réécrits : ni le
moment ni le dossier ne se voient dans un fichier.

```sh
python3 tools/parity.py              # construit dans l'image, puis sur le poste, et compare
python3 tools/parity.py --mirror     # et test mirror dans les deux modes
python3 tools/parity.py --no-addon   # sans les programmes de l'add-on, le plus long
```

Il lui faut l’image et les outils du poste, et il construit tout deux fois : quelques minutes. À lancer après un
changement de l’image (son `Dockerfile`, les fichiers de son tag) ou d’une option de compilation. Une différence
nomme le fichier ; `--keep` laisse les deux copies dans `build/parity/`.

## `doctor.py`

```sh
python3 tools/doctor.py
```

Ce que le poste a pour les outils du dépôt, ce qui manque, et la commande à lancer pour l’avoir. Il ne change rien.
`--json` donne la forme que lit `/setup`, `--offline` ne cherche pas à joindre Home Assistant. En mode `docker`, il
tourne dans l’image.

L’installation pas à pas : [Installer les outils](/fr/dev/start/install), [Le skill /setup](/fr/dev/start/setup).
