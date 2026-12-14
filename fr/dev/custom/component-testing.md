# Tester

Un composant s’essaie d’abord à l’œil, dans le banc du simulateur, puis se vérifie par les tests du dépôt. Les
commandes se lancent à la racine de `zilloscope-sdk`.

| Quoi | Commande | Ce qu’il vérifie |
|---|---|---|
| le banc du simulateur | `tools/simulator.py <projet> run`, carte **Test bench** | l’effet, l’écran ou la vue à l’écran, avec ses options |
| les tests natifs et des outils | `tools/run_tests.py` | le socle, les témoins de pixels, le miroir arrivé en route, les contrats |
| le miroir | `tools/simulator.py <projet> test mirror` | le miroir WebAssembly face à l’appareil simulé, pas à pas |
| la configuration | `tools/simulator.py <projet> test config` | le simulateur configuré comme l’appareil |
| l’illustration | `npm run illustrate -- <projet>` dans `web/` | les images du site de documentation |

## Avec l’agent

```text
Lance les tests.
Reconstruis le simulateur de Megazillo et lance les tests du miroir.
```

Le skill `new-effect` passe par ces tests à la fin de ses étapes, et le skill `simulator` construit, lance et teste
les simulateurs. Le banc, lui, se regarde : l’agent vous donne l’adresse de la page du simulateur.

## Le banc du simulateur

Le simulateur compile **tous** les types des composants du projet, même ceux que le YAML n’utilise pas : un nouveau
type s’essaie avant d’entrer dans la configuration.

```sh
python3 tools/simulator.py megazillo build
python3 tools/simulator.py megazillo run
```

Dans la page du simulateur, la carte **Test bench** redéfinit un effet par son type, un écran par son emplacement, ou
la vue d’un mode, avec un formulaire tiré de ses options ([Les options](/fr/dev/custom/component-options)). L’essai
s’applique à l’appareil simulé et au miroir de la page, reste après un `restart`, et disparaît avec `back to the YAML`.
La ligne **time** change l’heure affichée (`23:59:50` pour voir minuit), la ligne **E1.31** envoie un flux de test, la
carte **Capabilities** donne les valeurs captées (inclinaison, tapes, son, lumière, présence) et insère la carte SD.

## Les tests natifs

```sh
python3 tools/run_tests.py
```

Il lance les tests des outils et du registre, construit et lance les tests natifs du code partagé (`tests/*.cpp`),
puis les tests Rust de l’add-on et les tests TypeScript de `web/`. Une suite qui ne peut pas tourner ici (pas de
`cargo`, pas de `web/node_modules`) est sautée et listée à la fin ; `--strict` en fait un échec.

| Test | Ce qu’il vérifie |
|---|---|
| **les témoins de pixels** (`witness_test.cpp`) | les images d’un scénario de chaque projet (`projects/<projet>/tests/witness/`), comparées à celles enregistrées |
| **le miroir arrivé en route** (`join_test.cpp`) | chaque effet du YAML, rejoint après 4 000 pas par un miroir neuf : la même image (la mémoire courte) |
| **les effets live** (`live_effects_test.cpp`) | un effet suivi depuis un instantané pris à un pas quelconque dessine les images de l’appareil |
| le contrôleur (`controller_test.cpp`) | le cycle de vie, les services, les extensions, le mode stream |
| les assistants (`*_setup_test.cpp`) | l’assistant de chaque capability |
| les contrats | les vecteurs partagés avec la page et le relais (canal web, paint, E1.31) |

**Un changement voulu des pixels** (un effet ajouté au YAML, un écran redessiné) change le témoin. On l’enregistre de
nouveau, et on le dit dans le commit :

```sh
python3 tools/run_tests.py --record-witness
```

`--sanitize` construit les tests natifs avec AddressSanitizer et UndefinedBehaviorSanitizer, plus lentement.

## Le miroir

```sh
python3 tools/simulator.py megazillo test mirror
```

Le test rejoue l’appareil simulé et un miroir côte à côte, en temps virtuel, comme la page les voit (le miroir dessine
250 ms dans le passé, l’état lui arrive 3 ms après sa publication), et compare leurs images pas à pas, mode par mode.
Attendu : `0 / N steps differ` pour chaque mode. Un pas différent veut dire que le miroir ne calcule plus ce que montre
l’appareil (le temps, le hasard, un état non publié).

Un effet live est suivi par la fonction `live` : le miroir rejoint 12 s après le début de l’effet, avec le dernier
instantané et les valeurs depuis. Dans `web/`, on peut viser un mode ou les effets live seuls :

```sh
npx tsx simulator/test/mirror-replay.ts 300 effects
npx tsx simulator/test/mirror-replay.ts 60 live
```

## Ce que voit Home Assistant

Sur un simulateur en marche, `api_check.py` compare les entités et les services annoncés à la liste de référence du
projet :

```sh
~/esphome/venv/bin/python web/simulator/tools/api_check.py --port <api> --reference tests/api-reference/<projet>.json
```

Attendu : `identical`. Un changement voulu récrit la liste (`--write-reference`), dans le même commit.

## L’illustration

Un effet, un écran ou une vue qui paraît dans le site de documentation y a son entrée dans
`illustrations/<projet>.yaml`. Les images se dessinent depuis le simulateur, seulement celles qui ont changé :

```sh
cd web && npm run illustrate -- megazillo
```

Elles vont dans le dépôt `zilloscope-docs` (`public/media/<projet>/`), et se commitent là-bas.
