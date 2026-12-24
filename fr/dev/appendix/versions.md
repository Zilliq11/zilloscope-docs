# Versions

## Les outils validés

Les versions avec lesquelles le dépôt est construit et testé. Elles valent pour le poste comme pour l’image Docker des
outils ; `tools/doctor.py` compare celles du poste.

| Outil | Version | Où elle est fixée |
|---|---|---|
| ESPHome | 2026.11.3 (le YAML des afficheurs demande au moins 2026.11.0) | `tools/requirements.txt`, figé dans `tools/requirements.lock` |
| Emscripten (emsdk) | 6.0.6 | `tools/toolchain.versions` |
| Node | 22.18.0 dans l’image ; 22.12 au moins sur le poste | `tools/toolchain.versions`, `web/package.json` |
| Rust | 1.100.1 | `addon/rust-toolchain.toml` |
| Debian (image) | trixie, par son condensé | `tools/toolchain.versions` |
| Python des tests des intégrations | 3.14.11 dans l’image (python-build-standalone 20261211) ; 3.14.2 au moins sur le poste | `tools/toolchain.versions` |
| Home Assistant (tests des intégrations) | 2026.12.2 (`pytest-homeassistant`) | `integrations/zilloscope-flights/requirements_test.txt`, figé dans `requirements_test.lock` |
| esp-hub75 (Megazillo) | 0.4.2 et changements suivants, pris dans le fork de Megazillo pour l’instant ([pourquoi](/fr/dev/build/hub75#le-nombre-de-couleurs)) | `megazillo-waveshare.yaml` |

Une version qui change passe par ces fichiers, et le tag de l’image Docker change avec eux
([Les outils de construction](/fr/dev/tools/toolchain)).

## Les versions des contrats

Le socle n’a pas encore de numéro de version : ses changements sont dans l’historique git de `zilloscope-sdk`. Ce qui
porte une version, ce sont **les contrats entre les parties**, montés quand un changement les rend incompatibles :

| Contrat | Version | Où |
|---|---|---|
| l’état d’affichage | 2 (son premier champ) | `display_state.h` ; un champ ajouté va à la fin, sans changer de version |
| le canal web | 2 (le premier octet de chaque message) | `protocol.json` |
| les appels du module miroir | 3 (`zsm_abi`) | `sim/mirror/mirror.cpp`, `web/common/mirror.ts` |
| l’add-on | la version de `config.yaml`, montée à chaque mise à jour (`build_addon.py --bump`) | `addon/zilloscope_cast/config.yaml` |

Un appareil, une carte ou un relais d’une autre version le disent au lieu de se tromper : la carte refuse un module
d’une autre version, le relais un appareil d’une autre version du canal.

## Les afficheurs

Chaque projet donne sa propre version dans son YAML du matériel (`esphome: project: version:`), lue par Home Assistant
comme celle du firmware.
