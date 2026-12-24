# Les enregistrements

Les images animées de l’afficheur (celles de ce site, celles qu’on partage) s’enregistrent depuis le simulateur, au
rendu LED du projet, sans matériel. Trois outils, dans `web/simulator/tools/` :

```text
record.ts ──► images RGB brutes (.bin) ──► make_gif.py ──► GIF, WebP animé, PNG fixe
     ▲
illustrate.ts : la liste des illustrations du site, seulement ce qui a changé
```

## Avec l’agent

```text
Refais les illustrations de Megazillo.
```

Après un changement des pixels de Megazillo, l’agent refait de lui-même les illustrations du site, par
`illustrate.ts` ([Tenir la documentation à jour](/fr/dev/agent/docs)).

## `record.ts`

```sh
cd web && npx tsx simulator/tools/record.ts QUOI SORTIE.bin [ips]
```

Il enregistre l’afficheur (le même WebAssembly que le simulateur) **en temps virtuel, à une date fixe** : exact,
reproductible, plus rapide que le temps réel.

| `QUOI` | Ce qui est enregistré |
|---|---|
| `boot` | le démarrage et l’attente, puis le mode par défaut |
| `tour` | le démarrage, puis chaque mode et une alerte |
| `ota`, `stream`, `alert` | une mise à jour, un flux, une alerte |
| `mode:<nom>`, `effect:<nom>` | un mode, un effet du YAML |
| un JSON | un type avec ses options, par exemple `'{"effect_type":"matrix","options":{"style":"glyphs"}}'` |

Un effet qui sent les mouvements (`marbles` de Megazillo) s’enregistre avec `motion` : l’attitude de l’afficheur à
des secondes données de l’enregistrement, linéaire entre elles, dans les angles des curseurs de la page du simulateur
(`roll`, tourné dans le sens des aiguilles d’une montre, son côté droit vers le bas ; `lean`, penché en arrière depuis
la verticale, 90 couché face en haut), et `tap: true` pour une tape sur le cadre :

```sh
npx tsx simulator/tools/record.ts '{"effect":"marbles","seconds":8,"motion":[{"at":0,"roll":0},{"at":3,"roll":35},{"at":6,"roll":-35,"tap":true}]}' marbles.bin 15
```

Un effet qui écoute (`vu_meter`) s’enregistre avec `sound` : le niveau à des secondes données, linéaire entre elles, en
dBFS (sans réglage, -60 est une pièce calme, -20 un bruit fort) :

```sh
npx tsx simulator/tools/record.ts '{"effect":"vu_meter","seconds":6,"sound":[{"at":0,"level":-60},{"at":2,"level":-20},{"at":3,"level":-60}]}' vu-meter.bin 15
```

D’autres valeurs de Home Assistant que celles du `simulator.json` se donnent avec `inputs`, par entrée
(`"media.i0.title": "Horizon"`). Une pochette (`media.i0.picture`) est un fichier, son chemin commençant par `/` dans
le dossier courant (`illustrations/` de ce dépôt pour `illustrate.ts`) : rien n’est téléchargé.

`SORTIE.bin` contient la taille et la cadence, puis les images ; `SORTIE.bin.json`, le rendu LED du projet.
`ZS_PROJECT=<projet>` choisit l’afficheur quand plusieurs sont construits.

## `make_gif.py`

```sh
python3 web/simulator/tools/make_gif.py IMAGES.bin SORTIE.webp [--cell 12] [--still SECONDES SORTIE.png]
```

Il rend les images enregistrées **au rendu LED de l’afficheur**, le même que la page du simulateur et la carte : la
fenêtre de chaque LED dans sa grille, la couleur d’une case éteinte, le halo, l’acrylique fumé.

| Sortie | Pour |
|---|---|
| `.gif` | les messageries (255 couleurs par image) ; `--max-mb 8` réduit les LED jusqu’à tenir dans la taille |
| `.webp` | ce site : toutes les couleurs, plusieurs fois plus petit |
| `--still S SORTIE.png` | l’image à S secondes, en PNG |

`--look` donne un autre rendu, `--loop-blend` fond la fin dans le début, `--frame` ajoute le cadre.

## `illustrate.ts`

```sh
cd web && npm run illustrate -- megazillo [nom…] [--force]
```

Il dessine les illustrations du site de documentation pour un afficheur : la liste `illustrations/<projet>.yaml` du
dépôt `zilloscope-docs` (trouvé par `ZS_DOCS`), enregistrée par `record.ts` et rendue par `make_gif.py`, dans
`public/media/<projet>/<nom>.webp` et `<nom>.png`.

**Seul ce qui a changé est redessiné.** Le manifeste (`illustrations/<projet>.manifest.json`) garde, pour chaque image,
le condensé de ce qui l’a dessinée : l’empreinte de l’afficheur, l’entrée de la liste, les outils, le rendu. Quand l’un
d’eux change, l’illustration est enregistrée de nouveau ; si ses images sont les mêmes qu’avant, les fichiers ne
bougent pas. Les images sorties de la liste sont retirées.

Lancez-le sur le PC après `build_wasm.py`. Les images se commitent dans `zilloscope-docs` : la construction du site
n’a besoin ni d’ESPHome ni d’Emscripten ([Les outils de la documentation](/fr/dev/tools/docs-tools)).
