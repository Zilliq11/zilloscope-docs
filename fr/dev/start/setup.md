# /setup

`/setup` est un skill du dépôt, à lancer dans Claude Code à la racine de `zilloscope-sdk`. Il prépare votre
environnement de développement avec vous, pas à pas, et écrit des skills adaptés à votre machine et à votre Home
Assistant.

```text
relevé ─► questions ─► .env, réponses ─► récapitulatif ─► écriture ─► contrôle
```

Trois règles tout du long :

- **Rien ne change dans Home Assistant** : le relevé ne fait que lire. Pas de mDNS, pas de firmware, pas de
  simulateur lancé.
- **Les secrets ne passent jamais par la conversation** : le jeton de Home Assistant et le mot de passe Samba, c’est
  vous qui les collez dans `.env`. L’agent sait seulement s’ils sont posés ou non.
- **Rien n’est écrasé en silence** : une clé de `.env` qui a déjà une autre valeur, ou un fichier que vous avez
  modifié, ne change qu’avec votre accord.

## 1. Le relevé

L’agent relève ce qu’a votre machine : Python, Node, Emscripten, ESPHome, Rust, Docker, si Home Assistant répond, et
les serveurs MCP de la session. Il vous en montre un résumé, une ligne par outil, avec la commande qui installerait ce
qui manque (`tools/doctor.py` donne les mêmes lignes).

## 2. Les questions

Seulement ce que le relevé ne peut pas deviner ; ce qu’il sait déjà va dans le récapitulatif.

| Question | Ce qu’elle règle |
|---|---|
| Les afficheurs | les projets de `projects/` que vous utilisez |
| Les appareils réels | ceux que vous avez en matériel ; « aucun » : les simulateurs seulement |
| Les outils de construction | ceux de votre machine, ou l’image Docker du dépôt (seul choix sur Windows et macOS) |
| Home Assistant | aucun, HA OS ou Supervised, Container ou Core ; son adresse |
| La copie des fichiers | comment la carte et l’add-on arrivent dans Home Assistant : partage Samba (`unc` sous Windows, `smb`), add-on SSH (`ssh`), dossier monté (`mount`), ou à la main (`manual`, aucune méthode automatique n’est obligatoire) |
| Agir dans Home Assistant | un jeton dans `.env` (seulement si vous l’acceptez), un serveur MCP de la session, ou à la main |
| Les changements visibles | seulement quand vous les demandez, ou dans les tâches que vous lancez (déployer la carte, par exemple) |
| Le mDNS des simulateurs | jamais sans vous demander (conseillé), ou permis : l’annonce fait découvrir chaque simulateur à Home Assistant comme un nouvel appareil |

Une dernière question, facultative, recueille ce que l’agent doit savoir de votre installation (chemins des tableaux
de bord, appareils déjà ajoutés…).

## 3. `.env`

L’agent écrit les clés qui suivent vos réponses (`ZS_TOOLCHAIN`, `ZS_HA_HOST`, `ZS_HA_COPY` et celles de la méthode,
`ZS_HA_ARCH` lue dans Home Assistant, `ZS_LANG`, `ZS_PC_HOST`…) par `tools/setup/settings.py`. Pour un secret, il ajoute la ligne vide, et vous collez la
valeur après le `=`.

Il vous propose aussi, et lance seulement sur votre accord : le venv des outils Python (quelques minutes : ESPHome est
gros), le chemin d’un emsdk placé ailleurs, la construction de l’image Docker (longue la première fois).

## 4. Le récapitulatif, puis l’écriture

Avant d’écrire quoi que ce soit, l’agent montre : les skills qu’il va produire, ceux qu’il laisse de côté et pourquoi,
les fichiers créés ou changés, les clés de `.env`, ce qui reste à faire à la main. Vous validez, ou vous revenez sur
une réponse.

Il écrit alors :

| Fichier | Contenu |
|---|---|
| `.env` | vos réglages (hors de git) |
| `CLAUDE.local.md` | un bloc géré : vos réponses, pour l’agent (le reste du fichier n’est jamais touché) |
| `.claude/skills/<skill>/` | les skills qui conviennent à votre machine, produits depuis `.claude/setup/templates/` : `simulator`, `card-deploy`, `cast-addon`, `integration-deploy`, `new-display` |
| `.claude/setup/profile.json` | le relevé et vos réponses, pour la prochaine fois |

Un skill que vous avez écrit ou modifié à la main n’est pas remplacé sans votre accord. Ce que fait chaque skill :
[Les skills du dépôt](/fr/dev/agent/skills).

## 5. Le contrôle

L’agent vérifie qu’il ne reste rien à changer, puis essaie chaque skill sans rien rendre visible dans Home Assistant
(la liste des simulateurs, une construction de la carte sans copie, la lecture de l’add-on). Il dit ensuite ce qui est
prêt, ce qui manque, et ce qui reste à la main. Les nouveaux skills apparaissent dans une nouvelle session de Claude
Code s’ils ne sont pas visibles dans celle-ci.

## Plus tard

| Quand | Quoi |
|---|---|
| Après un `git pull` qui change un gabarit de skill | `/setup` de nouveau : seules les questions nouvelles sont posées |
| Quand un skill échoue sur votre machine, ou pour voir ce qui changerait | `/setup check` : il relève de nouveau et montre les différences, sans rien écrire |
| Vous voulez changer un skill pour tout le monde | changez son gabarit dans `.claude/setup/templates/`, puis `/setup` |

La suite : [votre premier simulateur](/fr/dev/start/first-simulator).
