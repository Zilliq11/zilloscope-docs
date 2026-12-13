# Vue d’ensemble

Les outils du dépôt se lancent à la main, ou par l’agent à travers ses skills. Ils sont dans `tools/` (Python) et dans
`web/` (Node), et se lancent depuis la racine de `zilloscope-sdk`. Les scripts Python marchent sous Linux, WSL, macOS
et Windows.

## Qui appelle qui

```text
YAML partagé ──► gen_config.py ──► build/generated/<projet>/ (zilloscope_config.h, config.json)
                     │
                     ▼
               build_wasm.py ──► build/wasm/<projet>_sim.mjs ──► simulator.py, npm run dev
                     │       └─► build/wasm/<projet>_web.mjs ──► build_card.py ──► deploy_card.py ──► Home Assistant
                     │
run_tests.py ──► tests des outils, du registre, natifs, Rust, web
build_addon.py ──► build/addon/zilloscope_cast/ ──► deploy_addon.py ──► Home Assistant
```

## Les commandes

| Commande | Ce qu’elle fait | Page |
|---|---|---|
| `tools/doctor.py [--json] [--offline]` | ce que le poste a, et ce qui manque | [Les outils de construction](/fr/dev/tools/toolchain) |
| `tools/parity.py [--mirror] [--no-addon]` | les mêmes fichiers construits sur le poste et dans l’image | [Les outils de construction](/fr/dev/tools/toolchain) |
| `tools/toolchain.py build-image \| tag \| run \| shell \| version \| prune` | les outils de construction, sur le poste ou dans l’image Docker | [Les outils de construction](/fr/dev/tools/toolchain) |
| `tools/simulator.py <projet> build \| run \| stop \| status \| logs \| test` | les simulateurs | [Le simulateur](/fr/dev/tools/simulator) |
| `tools/gen_config.py <yaml> [--check]` | la configuration du simulateur et des miroirs | [Configuration et WebAssembly](/fr/dev/tools/config-and-wasm) |
| `tools/build_wasm.py [projet…] [sim\|web]` | le WebAssembly de l’appareil simulé et du miroir | [Configuration et WebAssembly](/fr/dev/tools/config-and-wasm) |
| `tools/gen_protocol.py [--check]` | les numéros du canal web, dans les trois langages | [Les fichiers générés](/fr/dev/reference/generated-files) |
| `npm run embed` (dans `web/`) | la page de l’afficheur | [La page de l’afficheur](/fr/dev/tools/web-page) |
| `tools/run_tests.py [--strict] [--record-witness]` | tous les tests | [Les tests](/fr/dev/tools/tests) |
| `npm run card`, `tools/deploy_card.py` | la carte et les modules miroirs, copiés dans Home Assistant | [La carte](/fr/dev/tools/card) |
| `tools/build_addon.py`, `tools/deploy_addon.py`, `tools/addon_options.py` | l’add-on Cast | [L’add-on Cast](/fr/dev/tools/cast-addon) |
| `tools/deploy_integration.py` | les intégrations de Home Assistant, copiées dans Home Assistant | [Les intégrations](/fr/dev/tools/integrations) |
| `tools/ha_api.py` | l’API de Home Assistant : la ressource de la carte, l’add-on, un redémarrage, l’état d’une intégration | [L’add-on Cast](/fr/dev/tools/cast-addon), [Les intégrations](/fr/dev/tools/integrations) |
| `tools/new_display.py <nom> --size LxH` | le squelette d’un nouvel afficheur | [Un nouvel afficheur](/fr/dev/tools/new-display) |
| `tools/make_font.py` | une police TTF en police bitmap | [Les polices](/fr/dev/tools/fonts) |
| `tools/bench_effects.py`, `tools/measure_effects.py` | le temps de dessin des effets | [Rapide sur l’ESP32](/fr/dev/custom/component-performance) |
| `record.ts`, `make_gif.py`, `npm run illustrate` | enregistrements et illustrations | [Les enregistrements](/fr/dev/tools/recording) |
| `stream.ts`, `api_check.py` | un flux E1.31 de test ; ce que voit Home Assistant | [Flux de test et API](/fr/dev/tools/stream-and-api) |

## Les skills qui les lancent

L’agent passe par ses skills, qui savent dans quel ordre lancer ces outils et quoi vérifier ensuite
([Les skills](/fr/dev/agent/skills)) :

| Skill | Outils |
|---|---|
| `simulator` | `simulator.py`, `build_wasm.py`, `api_check.py` |
| `card-deploy` | `deploy_card.py`, `ha_api.py card-resource` |
| `cast-addon` | `build_addon.py`, `deploy_addon.py`, `addon_options.py`, `ha_api.py addon` |
| `integration-deploy` | `deploy_integration.py`, `ha_api.py restart`, `ha_api.py integration` |
| `new-display` | `new_display.py`, puis le simulateur et la carte |
| `new-effect` | `bench_effects.py`, `measure_effects.py`, `run_tests.py`, `simulator.py test mirror` |
| `setup` | `doctor.py`, `toolchain.py` |

## Les réglages

Les outils lisent `.env` à la racine du dépôt (ses clés sont dans `.env.example`), écrit par `/setup` : l’adresse de
Home Assistant (`ZS_HA_HOST`) et son jeton (`ZS_HA_TOKEN`), la façon d’y copier des fichiers (`ZS_HA_COPY`),
l’adresse du PC (`ZS_PC_HOST`), les origines permises du simulateur (`ZS_SIM_ORIGINS`), le dépôt de la documentation
(`ZS_DOCS`), le mode des outils de construction (`ZS_TOOLCHAIN`). Une variable d’environnement passe devant `.env`.
