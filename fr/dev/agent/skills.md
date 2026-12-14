# Les skills du dépôt

Un **skill** est une marche à suivre que Claude Code charge avant une tâche : les commandes, les règles, les pièges,
ce qu’il faut vérifier. Le dépôt en a de deux sortes : ceux qui sont dans git, les mêmes pour tous, et ceux que
`/setup` écrit pour votre machine, depuis des gabarits.

## Dans git

| Skill | Quand il se charge | Ce qu’il fait |
|---|---|---|
| `setup` | vous tapez `/setup` ou `/setup check` | prépare votre environnement et écrit les autres skills ([/setup](/fr/dev/start/setup)) |
| `new-effect` | écrire, porter, maquetter ou accélérer un effet | maquettes animées d’abord, puis le C++ sur les kits de dessin, le budget de dessin et la mesure ([Écrire un effet](/fr/dev/agent/new-effect)) |
| `new-icon` | dessiner, changer ou vérifier une icône du mode tiles | un seul style pour toutes les icônes : un module de `tools/icons/` sur le kit commun, les GIF à la taille de chaque projet, une planche à côté des autres icônes, `tests/icons/` |
| `zilloscope-review` | relire le dépôt par domaine | une revue en lecture seule, puis les corrections lot par lot ([Relire le dépôt](/fr/dev/agent/review)) |

## Écrits par `/setup`

Chacun n’est écrit que si votre machine et vos réponses le permettent ; `/setup` dit pourquoi il en laisse un de côté.

| Skill | Il lui faut | Ce qu’il fait |
|---|---|---|
| `simulator` | Node, emsdk, ESPHome (ou l’image Docker) | construire, lancer, arrêter, surveiller et tester les simulateurs |
| `card-deploy` | Home Assistant ; Node, emsdk, ESPHome | construire la carte et les modules miroirs, copier ceux qui ont changé, monter la version de la ressource du tableau de bord |
| `cast-addon` | Home Assistant avec un Supervisor (HA OS ou Supervised) ; Rust et sa cible musl (ou l’image) | reconstruire l’add-on Cast, le copier, installer la mise à jour, ajouter un afficheur à ses options |
| `integration-deploy` | Home Assistant | copier les intégrations Home Assistant du dépôt (`integrations/zilloscope-<nom>/`) dans `custom_components/`, redémarrer Home Assistant avec votre accord, vérifier leurs entités ([Les intégrations](/fr/dev/tools/integrations)) |
| `new-display` | rien | créer un projet d’afficheur et le mener jusqu’à Home Assistant ([Créer un afficheur](/fr/dev/agent/new-display)) |

Ces skills portent les faits de votre installation : votre méthode de copie, votre Home Assistant, vos afficheurs. Ils
vivent dans `.claude/skills/`, hors de git.

## Les charger

L’agent charge un skill de lui-même quand votre demande correspond à sa description ; vous pouvez aussi le nommer
(« avec le skill simulator, … »). Un skill nouvellement écrit apparaît dans une nouvelle session de Claude Code.

## Les changer

| Vous voulez | Où |
|---|---|
| Changer un skill pour tout le monde | son gabarit, `.claude/setup/templates/<skill>/SKILL.md`, puis `/setup` pour le récrire chez vous ; un skill de git, directement dans `.claude/skills/<skill>/` |
| Changer un skill pour vous seul | votre copie dans `.claude/skills/<skill>/` : `/setup` refuse ensuite de l’écraser sans votre accord |
| Voir si vos skills sont à jour après un `git pull` | `/setup check` |

## Ajouter un gabarit

Un skill écrit par `/setup` est un dossier de `.claude/setup/templates/<skill>/` avec deux fichiers ;
`tools/setup/render.py` l’écrit depuis vos réponses, les mêmes réponses donnant toujours le même fichier.

- **`SKILL.md`**, le texte du skill, avec des valeurs et des blocs (sans boucle) :
  - <code v-pre>{{ha.url}}</code> : une valeur du contexte (`context()` dans `render.py` : le système, le mode des outils de
    construction, l’adresse et la méthode de copie de Home Assistant, les outils trouvés, les serveurs MCP…) ;
  - `<!-- if ha.copy == "smb" -->`, puis `<!-- elif ... -->`, `<!-- else -->`, `<!-- end -->` : un bloc gardé quand sa
    condition est vraie. Une condition joint des termes par `and` et `or` (`and` d’abord, sans parenthèses) ; un terme
    est `CLÉ` (vrai quand sa valeur l’est), `not TERME`, `CLÉ == "texte"` ou `CLÉ != "texte"`. Une directive seule sur
    sa ligne emporte la ligne.
  - Une clé absente du contexte est une erreur, dans une valeur comme dans une condition : une faute de frappe ne
    passe jamais en silence.
- **`manifest.json`** :
  - `requires` : les conditions sans lesquelles le skill n’est pas écrit, chacune avec la raison que donne `/setup`
    (`{"ha": "no Home Assistant"}` ; `{}` : toujours écrit) ;
  - `questions` : les réponses de `/setup` dont son texte dépend (`["ha.kind", "ha.copy"]`). Rien ne les lit encore :
    elles disent quels skills revoir quand une question de `/setup` change.

```json
{
  "requires": { "ha": "no Home Assistant" },
  "questions": ["ha.kind", "ha.copy", "ha.token", "ha.changes"]
}
```

Ensuite `python3 tools/setup/render.py --dry-run` montre ce qu’il écrirait sur votre machine, `/setup` l’écrit, et
`/setup check` prévient les autres, après leur `git pull`, qu’un gabarit a changé. Le gabarit est en anglais, pour
tous les utilisateurs ; une valeur qui est un fait de votre machine vient de l’inventaire, jamais du gabarit.

La suite : [essayer et livrer](/fr/dev/agent/try-and-ship).
