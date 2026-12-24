# La carte

La carte `zilloscope-card` montre un afficheur dans un tableau de bord de Home Assistant, en direct, avec ses LED.
Elle ne reçoit pas d’images : elle lit l’état publié par l’afficheur (l’entité `…_display_state`) et fait tourner
le même code que lui. Elle dessine donc les mêmes pixels, au même moment, sans charger le réseau. Son horloge
montre l’heure de l’afficheur, dans le fuseau horaire de l’afficheur, quel que soit celui de la tablette ou de
l’ordinateur qui affiche le tableau de bord.

Une seule carte sert pour tous les afficheurs. Elle charge, pour chacun, un module propre à son projet
(`megazillo.js`, `zillominee.js`) : ses écrans, ses effets, son allure.

## Installer la carte

La carte tient en deux sortes de fichiers, à copier dans le dossier `/config/www/zilloscope/` de Home Assistant :

| Fichier | Rôle |
|---|---|
| `zilloscope-card.js` | la carte elle-même, la même pour tous les afficheurs |
| `<projet>.js` | le module d’un afficheur : `megazillo.js`, `zillominee.js` |

Ces fichiers se construisent depuis le dépôt, dans `build/card/` : voir
[La carte, côté outils](/fr/dev/tools/card) dans le guide développeur.

Déclarez ensuite la carte comme ressource du tableau de bord :

1. Ouvrez **Paramètres → Tableaux de bord**, puis le menu **⋮ → Ressources**. Le menu n’apparaît qu’avec le
   **mode avancé**, à activer dans votre profil.
2. **Ajouter une ressource** : l’URL `/local/zilloscope/zilloscope-card.js?v=1`, de type **Module JavaScript**.
3. Rechargez la page du navigateur.

<svg class="zs-diagram" viewBox="0 0 640 210" role="img" aria-label="La page Tableaux de bord de Home Assistant, son menu ⋮ ouvert sur Ressources, visible avec le mode avancé du profil.">
  <defs>
    <marker id="zs-arrow-card-fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="zs-diagram-head" d="M0 0 L10 5 L0 10 z" />
    </marker>
  </defs>
  <rect class="zs-diagram-page" x="10" y="10" width="620" height="190" rx="10" />
  <text class="zs-diagram-text" x="30" y="42">Paramètres › Tableaux de bord</text>
  <circle class="zs-diagram-head" cx="606" cy="30" r="2" />
  <circle class="zs-diagram-head" cx="606" cy="37" r="2" />
  <circle class="zs-diagram-head" cx="606" cy="44" r="2" />
  <path class="zs-diagram-box" d="M10 58 H630" />
  <text class="zs-diagram-small" x="30" y="82">Titre</text>
  <path class="zs-diagram-box" d="M10 92 H630" />
  <text class="zs-diagram-text" x="30" y="112">Vue d’ensemble</text>
  <path class="zs-diagram-box" d="M10 122 H630" />
  <text class="zs-diagram-text" x="30" y="142">Carte</text>
  <path class="zs-diagram-box" d="M10 152 H630" />
  <text class="zs-diagram-text" x="30" y="172">Énergie</text>
  <path class="zs-diagram-box" d="M10 182 H630" />
  <rect class="zs-diagram-page zs-diagram-lit" x="440" y="50" width="176" height="44" rx="4" />
  <text class="zs-diagram-action" x="458" y="77">Ressources</text>
  <path class="zs-diagram-line" d="M528 130 V98" marker-end="url(#zs-arrow-card-fr)" />
  <rect class="zs-diagram-page" x="430" y="132" width="196" height="46" rx="4" />
  <text class="zs-diagram-small" x="528" y="150" text-anchor="middle">Avec le mode avancé,</text>
  <text class="zs-diagram-small" x="528" y="168" text-anchor="middle">activé dans le profil</text>
</svg>

<svg class="zs-diagram" viewBox="0 0 640 290" role="img" aria-label="La fenêtre Ajouter une nouvelle ressource : l’URL /local/zilloscope/zilloscope-card.js?v=1 et le type Module JavaScript.">
  <rect class="zs-diagram-page zs-diagram-lit" x="100" y="10" width="440" height="270" rx="12" />
  <text class="zs-diagram-text" x="124" y="46">Ajouter une nouvelle ressource</text>
  <text class="zs-diagram-small" x="124" y="80">URL</text>
  <rect class="zs-diagram-box" x="124" y="88" width="392" height="34" rx="4" />
  <text class="zs-diagram-text" x="136" y="110">/local/zilloscope/zilloscope-card.js?v=1</text>
  <text class="zs-diagram-small" x="124" y="150">Type de ressource</text>
  <circle class="zs-diagram-box zs-diagram-lit" cx="132" cy="172" r="7" />
  <circle class="zs-diagram-head" cx="132" cy="172" r="3.5" />
  <text class="zs-diagram-text" x="148" y="177">Module JavaScript</text>
  <circle class="zs-diagram-box" cx="132" cy="200" r="7" />
  <text class="zs-diagram-text" x="148" y="205">Feuille de style</text>
  <path class="zs-diagram-box" d="M100 228 H540" />
  <text class="zs-diagram-small" x="430" y="258" text-anchor="end">ANNULER</text>
  <text class="zs-diagram-action" x="516" y="258" text-anchor="end">CRÉER</text>
</svg>

Quand `zilloscope-card.js` change, augmentez le numéro de version de la ressource (`?v=2`, puis `?v=3`…), sinon les
navigateurs gardent l’ancienne carte. Un module `<projet>.js` n’en a pas besoin : la carte le charge avec
l’empreinte de la configuration de l’afficheur.

## Ajouter la carte à un tableau de bord

Dans l’éditeur du tableau de bord, la carte s’appelle **Zilloscope display**. Dans une vue en sections, elle prend
toute la largeur de sa section (la moitié au moins), et la hauteur dont l’afficheur a besoin. En YAML, seul
l’afficheur est obligatoire :

```yaml
type: custom:zilloscope-card
device: Megazillo
```

`device` est le nom de l’appareil dans Home Assistant (ou son identifiant). À la place, `entity` peut donner
directement son entité d’état : `sensor.megazillo_display_state`. Avec `device`, la carte retrouve l’entité si
l’appareil est supprimé puis ajouté de nouveau à Home Assistant (son entité s’appelle alors `…_display_state_2`) ;
avec `entity`, il faut changer l’option.

Les identifiants des entités viennent des noms des capteurs dans le YAML de l’afficheur : `Display state` et
`Display notification` donnent `…_display_state` et `…_display_notification`. Nommé autrement (dans une autre
langue, par exemple), le capteur d’état est quand même trouvé par ce qu’il contient tant que l’afficheur est en
ligne, et le capteur de notification par son icône (`mdi:message-text`, sauf si le YAML en donne une autre) ;
`esphome config` signale de tels noms. Donnez à la carte `entity` et `notification_entity` pour être sûr.

## Les options

| Option | Par défaut | Rôle |
|---|---|---|
| `device` | — | l’appareil, par son nom ou son identifiant |
| `entity` | — | à la place de `device` : l’entité `…_display_state` de l’afficheur |
| `notification_entity` | déduite de `entity` | l’entité `…_display_notification`, si son nom ne suit pas celui de `entity` |
| `led` | l’allure du projet | l’allure des LED : un préréglage et des réglages, voir plus bas |
| `frame` | `true` | le boîtier autour des LED |
| `frame_color` | — | la couleur du boîtier, en `#rrggbb` |
| `delay` | `500` | le retard minimal de l’affichage sur l’afficheur, en millisecondes ; la carte l’augmente toute seule si l’afficheur est en retard, ou si les valeurs d’un effet live arrivent plus tard |
| `controls` | `false` | des boutons pour les services de l’afficheur, pour faire des essais |
| `services` | — | le nom ESPHome de l’afficheur pour ces boutons, si la carte ne le trouve pas seule |
| `relay` | — | l’adresse du relais de l’add-on, pour voir aussi les flux de pixels, le dessin du mode `paint` et les effets live (voir plus bas) |
| `simulator` | — | pour les développeurs : la page d’un simulateur, dont le banc de test s’ouvre dans la carte |

Plusieurs cartes du même afficheur avec le même `delay`, sur un tableau de bord ou plusieurs, partagent un même
miroir : le navigateur calcule ses images une seule fois. Une carte avec `simulator` garde le sien, que le banc de
test modifie.

## L’allure des LED

`led` part d’un préréglage et peut en changer chaque réglage :

```yaml
type: custom:zilloscope-card
device: Megazillo
led:
  preset: panel
  glow: 0.6
```

| Préréglage | Allure |
|---|---|
| `panel` | des dalles HUB75 derrière un acrylique fumé, comme Megazillo : LED carrées aux coins arrondis, noir entre elles, un léger halo |
| `diffuser` | des LED derrière une grille noire et des diffuseurs blancs, comme la Zillominee : chaque case éclairée de façon égale |

| Réglage | Valeurs | Rôle |
|---|---|---|
| `shape` | `square`, `round` | la forme de chaque LED |
| `size` | 0,3 à 1 | la taille de chaque LED, rapportée au pas de la grille |
| `grid` | `#rrggbb` | la couleur de la grille entre les LED |
| `surface` | `#rrggbb` | la couleur d’une case éteinte |
| `glow` | 0 à 1 | le halo autour des LED allumées |
| `smoke` | 0 à 1 | l’acrylique fumé par-dessus |

## Les flux de pixels

Un flux de pixels (E1.31) vient de l’extérieur : la carte ne peut pas calculer ses images. Avec l’option `relay`,
elle les reçoit du relais de l’add-on Zilloscope Cast :

```yaml
type: custom:zilloscope-card
device: Megazillo
relay: ws://homeassistant.local:8771/ws/megazillo
```

Le dernier élément de l’adresse est le nom de l’afficheur dans les options de l’add-on, en minuscules, les
espaces et la ponctuation remplacés par `_` : « Megazillo Sim » donne `megazillo_sim`. Sans `relay`, la carte
montre un écran qui annonce le flux. Voir [L’add-on Cast](./cast-addon).

![L’écran de la carte pendant un flux de pixels, sans relais](/media/megazillo/screens/stream-remote.webp)

Une page de Home Assistant servie en HTTPS refuse une adresse `ws://` : ouvrez alors le tableau de bord par
l’adresse HTTP locale de Home Assistant.

## Le dessin

En mode `paint`, l’afficheur montre un dessin fait depuis sa [page web](../web/paint) : la carte ne peut pas le
deviner. Avec l’option `relay`, elle le montre quand même : tant qu’elle montre le mode `paint` à l’écran, le relais
de l’add-on Zilloscope Cast prend le dessin sur la page web de l’afficheur et le lui fait passer. Il faut pour cela un
afficheur avec sa page web, et l’option `web` de l’afficheur dans l’add-on si sa page n’est pas à l’adresse par défaut
(voir [L’add-on Cast](./cast-addon)).

Sans `relay`, la carte montre à la place un remplaçant, « paint », sur un écran sombre.

## Les effets live

Un effet **live** dessine ce que l’afficheur capte : `marbles` de Megazillo fait rouler ses billes selon l’IMU de la
carte, et son `vu_meter` bouge ses aiguilles selon le son de la pièce. La carte ne reçoit pas ces mesures de
Home Assistant, et ne peut donc pas calculer l’effet seule.

Avec l’option `relay`, elle le suit quand même. Tant qu’elle montre un effet live, le relais de l’add-on Zilloscope
Cast s’abonne à l’afficheur et lui fait passer, depuis la page web de l’afficheur, l’état de l’effet à un pas (un
instantané, envoyé à l’arrivée d’une carte puis toutes les 10 secondes), puis les valeurs captées à chaque pas. La
carte repart de cet état et rejoue les pas avec ces valeurs : elle dessine les mêmes pixels que l’afficheur, avec
quelques centaines de millisecondes de retard. Le relais ne se branche à l’afficheur que tant qu’une carte montre un
tel effet à l’écran.

Il faut pour cela :

- un afficheur avec sa page web (`zilloscope_web`), et l’option `web` de l’afficheur dans l’add-on si sa page n’est
  pas à l’adresse par défaut (voir [L’add-on Cast](./cast-addon)) ;
- un effet qui sait se sauver ; `marbles` et `vu_meter` le savent.

Sans `relay`, ou en attendant le premier instantané, la carte montre un remplaçant, « LIVE », sur un écran sombre.
Une carte reliée à un simulateur (option `simulator`) suit l’effet par la page du simulateur, sans relais.

## Les icônes gardées sur l’afficheur

Une icône du mode tiles gardée sur l’afficheur (`source: storage` ou `sd`, envoyée depuis sa page) n’est sur aucun
serveur que la carte puisse joindre : avec l’option `relay`, la carte la demande au relais, qui lit le fichier sur la
page web de l’afficheur. Sans `relay`, rien n’est dessiné à sa place. La carte la récupère quand l’afficheur le fait
(au démarrage, à l’entrée dans le mode, quand `reload_entity_id` change) : un fichier renvoyé apparaît sur la carte à
sa demande suivante.

## Ce que la carte dessine comme l’afficheur

La carte dessine aussi, comme l’afficheur, deux écrans qui ne viennent pas d’un mode :

- l’écran **NO** d’un effet qui a besoin d’une [capability](../capabilities/overview) absente (`NO MOTION`…) ;
- l’écran d’un [assistant de mise en place](../web/setup) en cours : son nom, l’étape, l’instruction.

## Ce que la carte peut afficher

| Ce qu’on voit | Pourquoi |
|---|---|
| l’écran **hors ligne** de l’afficheur, avec l’heure depuis laquelle il l’est (dans le fuseau de l’afficheur) | l’appareil est indisponible dans Home Assistant |
| `waiting for the device's display state` | l’afficheur n’a pas encore publié son état |
| `… was built from another configuration or code than the device` | le module `<projet>.js` copié dans Home Assistant ne correspond pas au firmware de l’afficheur : copiez le module construit avec le même code (la carte le relit seule : après une minute, puis de moins en moins souvent tant que le fichier ne change pas, jusqu’à une heure) |
| `this browser's clock is … s ahead of the display's` | l’horloge de la tablette ou de l’ordinateur avance : la carte montre l’afficheur avec ce retard (jusqu’à 10 s) ; réglez les horloges par NTP |
| `LIVE` sur un écran sombre | l’afficheur fait tourner un effet live et la carte n’a pas d’option `relay`, ou n’a pas encore reçu l’état de l’effet (quelques secondes au plus) ; s’il reste, voir [Les effets live](#les-effets-live) |
| `paint` sur un écran sombre | l’afficheur est en mode `paint` et la carte n’a pas d’option `relay` : voir [Le dessin](#le-dessin) |
| `paint mode: the relay cannot show the drawing: …` | le relais ne joint pas la page web de l’afficheur, ou l’afficheur n’a pas de mode `paint` ; la fin du message dit pourquoi |
| `update` sur un écran sombre | l’afficheur installe un nouveau firmware : il ne publie plus rien jusqu’à son redémarrage |
| `relay: …` | l’adresse `relay` ne répond pas, ou sert un autre afficheur (voir [Dépannage](../appendix/troubleshooting)) |
| `… not found` | l’appareil ou l’entité de l’option `device` ou `entity` n’existe pas |

![L’écran hors ligne de Megazillo, dans la carte](/media/megazillo/screens/offline.webp)
