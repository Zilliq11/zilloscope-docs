# Installation

Il faut le dépôt, puis les outils de construction : sur votre machine, ou dans l’image Docker du dépôt. Avec Claude
Code, `/setup` s’occupe du reste avec vous ; sans agent, tout se fait aussi à la main.

## Cloner le dépôt

```sh
git clone https://github.com/docteurzoidberg/zilloscope-sdk.git
cd zilloscope-sdk
```

## Avec Claude Code

Il vous faut [Claude Code](https://claude.com/claude-code) et git. Lancez Claude Code à la racine du dépôt :

```sh
claude
```

puis, dans Claude Code :

```text
/setup
```

`/setup` relève ce qu’a votre machine, vous pose quelques questions, puis écrit `.env`, vos consignes locales et les
skills qui conviennent à votre machine. Il n’installe rien sans votre accord et ne touche pas à Home Assistant. Ce
qu’il fait en détail : [/setup](/fr/dev/start/setup).

Une fois `/setup` fini, passez à [votre premier simulateur](/fr/dev/start/first-simulator).

## À la main

### Les outils de construction

Deux façons, au choix, réglées par la clé `ZS_TOOLCHAIN` de `.env` :

| `ZS_TOOLCHAIN` | Les outils | Pour qui |
|---|---|---|
| `local` (défaut sur Linux et WSL) | ceux de votre machine | Linux, WSL |
| `docker` (défaut et seul choix sur Windows et macOS) | l’image Docker du dépôt, construite une fois | Windows, macOS, ou une machine qu’on ne veut pas équiper |

Avec `local`, il vous faut :

| Outil | Version | Pour |
|---|---|---|
| Python | 3.10 ou plus récent pour les outils, 3.12 ou plus récent pour le venv d’ESPHome | les outils, ESPHome |
| ESPHome | 2026.11.3, dans un venv avec `tools/requirements.txt` | le firmware, la configuration du simulateur |
| Emscripten (emsdk) | 6.0.6 | le simulateur et les miroirs en WebAssembly |
| Node.js | 22.12 ou plus récent | le serveur du simulateur, les pages, la carte |
| Rust | 1.100.1 (`addon/rust-toolchain.toml`) | l’add-on, seulement si vous le reconstruisez |
| Python | 3.14, dans un venv à part | les tests des intégrations de Home Assistant (`integrations/`) |

Le venv des outils :

```sh
python3 -m venv ~/.venvs/zilloscope
~/.venvs/zilloscope/bin/pip install -r tools/requirements.txt
```

puis `ZS_PYTHON=~/.venvs/zilloscope/bin/python` dans `.env` (sinon les outils cherchent `~/esphome/venv`). Un emsdk
placé ailleurs que `~/sdk/emsdk` ou `~/emsdk` se donne par `EMSDK_DIR`.

Les tests des intégrations de Home Assistant tournent dans un venv à part, avec le Home Assistant qu’elles fixent :

```sh
python3.14 -m venv ~/.cache/zilloscope/venv-ha-test
~/.cache/zilloscope/venv-ha-test/bin/pip install -r integrations/zilloscope-flights/requirements_test.txt
```

Les outils le trouvent là ; ailleurs, `ZS_HA_TEST_PYTHON` dans `.env` donne son Python. L’image Docker a déjà ce
venv, avec son propre Python 3.14.

Avec `docker`, il faut Docker (Docker Desktop sur Windows et macOS), puis construire l’image une fois (plusieurs Go,
long la première fois) :

```sh
python3 tools/toolchain.py build-image
```

L’image existe pour **amd64** (un PC) et **arm64** (un Mac à processeur Apple, une machine Linux ARM) : chaque poste
prend celle de son propre processeur, jamais une image émulée (`doctor.py` prévient quand Docker en fait tourner une
autre).

Quand GitHub Actions a publié l’image de votre tag, les outils la téléchargent à la place, la première fois qu’ils en ont
besoin. Les versions de l’image sont celles du tableau ; [Les outils de construction](/fr/dev/tools/toolchain) dit le reste.

### `.env`

Copiez `.env.example` en `.env` (hors de git), lisible par votre seul compte, et mettez-y vos valeurs. Chaque clé est
expliquée dans `.env.example` ; les principales :

| Clé | Ce qu’elle donne |
|---|---|
| `ZS_HA_HOST` | l’adresse de votre Home Assistant |
| `ZS_HA_URL`, `ZS_HA_CA` | son adresse complète s’il est en https, et l’autorité de son certificat si elle est locale |
| `ZS_HA_TOKEN` | un jeton d’accès longue durée, pour les outils qui agissent dans Home Assistant ; seulement si vous acceptez un jeton dans `.env` (en http, il passe en clair sur le réseau) |
| `ZS_HA_COPY` | comment la carte et l’add-on sont copiés vers Home Assistant (`unc`, `mount`, `smb`, `ssh`, ou `manual`) |
| `ZS_HA_ARCH` | le processeur de Home Assistant, pour les programmes de l’add-on : `amd64` (défaut) ou `aarch64` |
| `ZS_PC_HOST` | l’adresse de votre PC sur le réseau, pour le banc de test des cartes ; celle de `.env.example` n’est qu’un exemple, que les outils refusent |
| `ZS_TOOLCHAIN` | `local` ou `docker` |
| `ZS_LANG` | `en` ou `fr` : la langue des tableaux de bord générés |

Les secrets de `.env` ne passent jamais dans les conteneurs de l’image.

### Vérifier

```sh
python3 tools/doctor.py
```

dit ce qu’a la machine et ce qui manque, avec la commande à lancer pour chaque manque ; il prévient aussi quand un
secret est dans un `.env` que d’autres peuvent lire. `--offline` évite d’essayer de joindre Home Assistant.

La suite : [votre premier simulateur](/fr/dev/start/first-simulator).
