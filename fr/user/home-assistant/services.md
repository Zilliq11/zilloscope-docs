# Les services

Un afficheur offre 15 services à Home Assistant, les mêmes sur tous les afficheurs Zilloscope. ESPHome les préfixe
par `esphome.` et par le nom ESPHome de l’afficheur : sur Megazillo, `esphome.megazillo_mode`,
`esphome.megazillo_notify`…

| Service | Arguments | Ce qu’il fait |
|---|---|---|
| `mode` | `name` | passe au mode nommé |
| `mode_next`, `mode_prev` | — | passe au mode suivant ou précédent |
| `start_effect` | `name` | lance l’effet nommé, dans le mode `effects` |
| `next_effect`, `previous_effect` | — | passe à l’effet suivant ou précédent |
| `stop_effect` | — | arrête l’effet en cours |
| `notify` | `type`, `content` | affiche une notification |
| `notify_timed` | `type`, `content`, `timeout` | affiche une notification pendant `timeout` secondes |
| `start_stream` | — | garde le mode `stream` |
| `stop_stream` | — | quitte le mode `stream` |
| `item` | `name` | montre l’élément nommé d’un mode montré élément par élément (le mode `tiles`, les lecteurs du mode `media`), dans son mode |
| `item_next`, `item_prev` | — | montre l’élément suivant ou précédent |
| `item_rotation` | `on` | la rotation des éléments en marche, ou arrêtée : l’élément montré reste |

Un afficheur qui a l’[extension paint](../web/paint) en a deux de plus, `paint_show` et
`paint_clear` ([plus bas](#le-dessin)).

Pour en essayer un, ouvrez **Paramètres → Outils → Actions** et cherchez `esphome.megazillo_`.

## Les modes

```yaml
action: esphome.megazillo_mode
data:
  name: weather
```

`name` est un mode de l’afficheur : `clock`, `weather` ou `effects` sur Megazillo. `mode_next` et `mode_prev`
parcourent ces modes dans l’ordre du firmware et reviennent au premier après le dernier.

Le mode `stream` ne se choisit pas avec `mode` : il vient avec un flux de pixels, ou avec `start_stream` (plus bas).

Un mode demandé pendant le démarrage, sur l’écran de démarrage ou d’attente, est pris à la fin du démarrage, à la
place du mode par défaut.

## Les effets

```yaml
action: esphome.megazillo_start_effect
data:
  name: aurora
```

| Service | Détail |
|---|---|
| `start_effect` | lance l’effet nommé depuis son début, et passe au mode `effects` s’il n’y était pas |
| `next_effect`, `previous_effect` | dans le mode `effects` seulement ; après le dernier effet, revient au premier |
| `stop_effect` | arrête l’effet : l’écran du mode `effects` reste noir jusqu’au prochain effet |

Les noms des effets de chaque afficheur : [Megazillo](../projects/megazillo-effects),
[la Zillominee](../projects/zillominee-effects).

## Les éléments

Le mode `tiles` montre ses éléments à tour de rôle ([Les modes](../customize/modes#les-tuiles)), le mode `media` ses
lecteurs ([Les modes](../customize/modes#les-medias)), par leur `name`. Home Assistant peut en
choisir un, et arrêter la rotation :

```yaml
actions:
  - action: switch.turn_off                       # the item shown stays
    target: { entity_id: switch.megazillo_item_rotation }
  - action: esphome.megazillo_item
    data: { name: YouTube }
  - delay: 30
  - action: switch.turn_on                        # the rotation goes on from there
    target: { entity_id: switch.megazillo_item_rotation }
```

| Service | Détail |
|---|---|
| `item` | `name` : le `name` de l’élément, ou son `label` (`YouTube`) ; passe dans son mode s’il n’y était pas, et le montre même quand son `show_if` le cache ; puis la rotation reprend à partir de l’élément qui le suit |
| `item_next`, `item_prev` | parmi les éléments que le mode montrerait, en revenant au premier après le dernier |
| `item_rotation` | `on: false` : l’élément montré reste, jusqu’au choix d’un autre ou au retour de la rotation ; `on: true` : la rotation reprend à partir de l’élément montré. L’interrupteur **Item Rotation** fait de même, et il est gardé d’un redémarrage à l’autre |

**Current Item** dit l’élément montré ([Les entités](./entities#l-element)).

## Les notifications

```yaml
action: esphome.megazillo_notify_timed
data:
  type: 1
  content: "LINGE PRET"
  timeout: 10
```

| Argument | Valeur |
|---|---|
| `type` | un nombre : `0` info, `1` warning, `2` alert, `4` text ; tout autre nombre s’affiche comme info |
| `content` | le texte affiché ; un texte vide est refusé |
| `timeout` | `notify_timed` seulement : la durée d’affichage, en secondes, 49 jours au plus |

La page [Les notifications](./notifications) décrit les types, la durée, le défilement et la file d’attente.

## Le flux de pixels

Un flux E1.31 qui arrive passe tout seul au mode `stream`, et le mode d’avant revient quand il s’arrête. Les deux
services changent ce comportement :

| Service | Ce qu’il fait |
|---|---|
| `start_stream` | passe au mode `stream` et l’y garde : un écran d’attente tant qu’aucun flux n’arrive, et après la fin du flux |
| `stop_stream` | quitte le mode `stream` pour le mode d’avant, et ignore le flux en cours jusqu’à ce qu’il s’arrête |

Choisir un autre mode pendant un flux fait comme `stop_stream`. Voir
[Envoyer des pixels](/fr/user/streaming/e131).

## Le dessin

Avec l’extension paint :

```yaml
action: esphome.megazillo_paint_show
data:
  name: sunset
```

| Service | Arguments | Ce qu’il fait |
|---|---|---|
| `paint_show` | `name` | dessine l’image de ce nom gardée sur l’afficheur (la plus récente si plusieurs l’ont), et passe dans le mode `paint` |
| `paint_clear` | — | efface le dessin, et passe dans le mode `paint` |

Les pages ouvertes sur l’afficheur montrent tout de suite le nouveau dessin. Une image enregistrée pour une autre
taille de l’afficheur, ou un nom que l’afficheur ne garde pas, ne change rien. Les images sont celles du tiroir
**Images** de la page, sur l’afficheur ([stockage](../customize/web-page#les-images-gardees-sur-l-afficheur)).

## Un service refusé

Home Assistant n’affiche pas d’erreur quand l’afficheur refuse un service : il ne se passe rien sur l’écran. Les
journaux de l’afficheur, dans ESPHome, le disent : `Service start_effect refused`.

| Service | Refusé quand |
|---|---|
| `mode` | le nom n’est pas un mode de l’afficheur |
| `start_effect` | le nom n’est pas un effet de l’afficheur, ou l’afficheur n’a pas de mode `effects` |
| `next_effect`, `previous_effect` | le mode affiché n’est pas `effects` |
| `notify`, `notify_timed` | le texte est vide |
| `item` | le nom n’est pas un élément des modes de l’afficheur |
| `item_next`, `item_prev` | le mode affiché n’a pas d’éléments |

Les noms des modes et des effets s’écrivent en minuscules, comme dans le firmware : `Fire` est refusé, `fire` est
accepté.
