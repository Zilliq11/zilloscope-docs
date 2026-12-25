# Le dépôt

Tout Zilloscope tient dans un dépôt, [`zilloscope-sdk`](https://github.com/docteurzoidberg/zilloscope-sdk) : le
**socle** partagé, et les **projets** d’afficheurs construits dessus. Le dépôt est fait pour être mené **avec un agent
de code** : il porte les consignes et les skills qui permettent à Claude Code de préparer votre machine, de lancer les
simulateurs, de créer un afficheur et de le mener jusqu’à Home Assistant, en suivant les règles du socle. C’est ainsi
que le socle a été construit, et c’est la façon de travailler que ce guide recommande.

Tout marche aussi **à la main**, avec les outils Python de `tools/` : chaque page de ce guide dit les deux, et les
sections [Comprendre le socle](/fr/dev/architecture/overview), [Le code des composants](/fr/dev/custom/component-effect)
et [Les outils](/fr/dev/tools/overview) se lisent sans agent.

## Le socle et les projets

**Zilloscope** est le nom de la famille et du socle, pas d’un afficheur. Chaque afficheur est un projet de
`projects/<nom>/`, avec ses écrans, ses animations, son YAML et son matériel :

| Projet | Matrice | Matériel |
|---|---|---|
| [Megazillo](/fr/user/projects/megazillo) | 192 × 64 | dalles HUB75, ESP32-S3 |
| [Zillominee](/fr/user/projects/zillominee) | 35 × 25 | LED WS2812, ESP32 |
| [Zilloscope 32 × 8](/fr/user/projects/zillo) (`zillo`, en cours) | 32 × 8 | simulateur seulement pour l’instant |

Le **socle** (`components/`) fait tout ce qui ne dépend pas de la taille : le contrôleur, les modes, les
notifications, le flux E1.31, la page web, les capabilities, les liaisons avec ESPHome. Il ne dessine aucun écran :
**ce qui dépend d’une résolution va dans un projet**, et chaque projet dessine tous ses écrans.

Le même code tourne à trois endroits : sur l’**appareil** (ESPHome), dans le **simulateur** (WebAssembly, sur votre
PC) et dans le **miroir** de la carte Home Assistant. Les trois dessinent les mêmes pixels au même pas : c’est ce qui
permet de mettre au point un afficheur sans l’avoir sous les yeux.

## La disposition du dépôt

| Dossier | Ce qu’il contient |
|---|---|
| `components/` | le socle, en composants ESPHome : contrôleur, modes, effets, polices, kit de dessin, page web, capabilities |
| `projects/<nom>/` | un afficheur : ses composants (écrans, effets, vues), son YAML, son tableau de bord Home Assistant, ses tests |
| `sim/`, `web/` | le simulateur (WebAssembly et serveur Node), sa page, la page de l’afficheur, la carte Home Assistant, le miroir |
| `tools/` | les outils Python : état de la machine, constructions, simulateurs, tests, polices, nouvel afficheur, copie vers Home Assistant, `/setup` |
| `addon/` | l’add-on Home Assistant « Zilloscope Cast » : relais E1.31, diffusion DLNA (Rust) |
| `tests/` | tests natifs, tests des outils, vecteurs partagés, l’afficheur d’essai du socle (`testbed`, 192 × 64) |
| `docker/` | l’image des outils de construction, si vous la choisissez |
| `.claude/` | le skill `/setup`, les skills du dépôt et les gabarits des skills que `/setup` écrit |
| `build/` | tout ce qui est construit ou généré (hors de git) : WebAssembly, carte, add-on, firmware, tableaux de bord |

## Ce que lit l’agent, et vous aussi

Quatre fichiers du dépôt disent comment il marche. L’agent les lit avant de toucher au code ; ce sont aussi les
meilleurs points d’entrée pour un développeur :

| Fichier | Ce qu’il dit |
|---|---|
| `CLAUDE.md` | les noms, la langue du code, les règles du socle (déterminisme, code sans plateforme, extensions), ce qui demande votre accord |
| `ARCHITECTURE.md` | la carte du dépôt : où va une chose nouvelle |
| `SPECS.md` | ce qui doit rester vrai entre l’appareil, le simulateur, les miroirs, la page, la carte et l’add-on, et ce qui le vérifie |
| `components/zilloscope_fx/PERFORMANCE.md` | ce qui coûte sur l’ESP32, et comment rendre un effet rapide |

Les skills du dépôt (créer un afficheur, écrire un effet, lancer les simulateurs, déployer la carte…) sont décrits
dans [Les skills du dépôt](/fr/dev/agent/skills).

## À qui il s’adresse

- Vous voulez **construire votre afficheur**, d’une autre taille ou avec d’autres LED : ce guide vous mène du
  simulateur à l’appareil, de préférence avec un agent.
- Vous voulez **ajouter des effets, des écrans ou du matériel** à un afficheur existant : même chemin, à partir de
  [Et ensuite](/fr/dev/start/next-steps).
- Vous voulez seulement **installer un afficheur** existant chez vous : le [guide utilisateur](/fr/user/start/what-is-zilloscope)
  suffit.

La suite : [l’installation](/fr/dev/start/install).
