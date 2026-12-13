# Noms et réglages

Le reste de ce qui se règle sans code : les noms vus par Home Assistant, la luminosité, le démarrage, l’E1.31, l’absence de Home Assistant. Les
réglages sont dans la section `zilloscope:` du YAML partagé du projet, sauf le nom de l’appareil, dans son YAML
matériel.

## Le nom de l’appareil

```yaml
esphome:
  name: megazillo
  friendly_name: Megazillo
```

`name` est le nom ESPHome : il donne l’adresse de l’afficheur (`megazillo.local`), le préfixe de ses services
(`esphome.megazillo_mode`) et celui de ses entités. `friendly_name` est le nom affiché dans Home Assistant.

## Les entités

Chaque entité est facultative : sans sa ligne, elle n’existe pas. Son `name` donne son nom dans Home Assistant.

| Clé | Entité |
|---|---|
| `mode_sensor`, `effect_sensor` | le mode et l’effet montrés |
| `display_state_sensor` | l’état d’affichage, que lit la [carte](../home-assistant/card) : à garder |
| `display_notification_sensor` | le texte de la notification montrée |
| `brightness_number` | la luminosité, de 0 à 100 % |
| `display_switch` | l’écran allumé ou éteint |
| `notification_text`, `notification_type`, `notification_button` | une notification envoyée à la main ; les trois ensemble, ou aucun |
| `mode_next_button`, `mode_prev_button`, `next_effect_button`, `previous_effect_button` | des boutons pour passer au mode ou à l’effet suivant ou précédent |

```yaml
zilloscope:
  mode_sensor:
    name: Current Display Mode
  brightness_number:
    name: Brightness
```

Un nom changé change l’identifiant de l’entité dans Home Assistant : pensez aux tableaux de bord et aux
automatisations qui s’en servent.

## La luminosité

| Clé | Rôle |
|---|---|
| `max_brightness` | la luminosité réelle des LED quand Home Assistant demande 100 % ; 60 % sur Megazillo |
| `full_white_watts` | la puissance estimée d’une image toute blanche à pleine luminosité, pour estimer la consommation |
| `power_gamma` | pour cette estimation, le gamma qu’applique le pilote des LED (1 : aucun, par défaut ; 1,8 sur la Zillominee) |
| `max_watts` | pour cette estimation, le plus que le pilote des LED laisse tirer à l’afficheur, en watts, quand il plafonne le courant (0 : aucun plafond, par défaut) |

`max_brightness` protège l’alimentation et les yeux : 100 % dans Home Assistant ne dépasse jamais ce plafond.

## Le démarrage

| Clé | Rôle |
|---|---|
| `splash` | l’écran de démarrage à la mise sous tension ; `false` pour s’en passer (oui par défaut) |
| `waiting_min_ms` | sans écran de démarrage, la durée minimale de l’écran d’attente, en millisecondes (3000 par défaut) |

## L’E1.31

| Clé | Rôle |
|---|---|
| `e131_universe` | le premier univers des flux de pixels (1 par défaut) : voir [Envoyer des pixels](../streaming/e131) |

## Quand Home Assistant disparaît

| Clé | Rôle |
|---|---|
| `ha_grace` | combien de temps l’afficheur garde les valeurs de Home Assistant une fois Home Assistant parti (`5min` par défaut ; `0s` : toujours) |

Quand Home Assistant s’arrête ou redémarre, l’afficheur continue de montrer les dernières valeurs reçues. Une fois
Home Assistant absent depuis `ha_grace`, elles passent toutes à « unavailable », et chaque mode montre ce qu’il montre
sans ses données :

- la météo : pas de données météo ;
- les tuiles : `--` pour une valeur, et un élément dont toutes les valeurs manquent est sauté ;
- les médias : rien en lecture ;
- les vols : aucun avion (leur relevé est déjà trop vieux au bout de 150 s).

Un redémarrage de Home Assistant prend en général moins que ce délai : l’afficheur ne change alors rien. Au retour de
Home Assistant, il renvoie ses valeurs et chaque mode les montre aussitôt, sans l’animation d’un changement (pas de
chiffres qui défilent, pas de palier). L’horloge continue : l’afficheur garde l’heure.

```yaml
zilloscope:
  ha_grace: 10min
```

## Les capabilities

Le matériel en option (horloge, capteur de lumière, accéléromètre, présence, carte mémoire, haut-parleur, micro)
s’active aussi dans la section `zilloscope:`, sous `capabilities:` : voir [Les capabilities](../capabilities/overview),
une page par capability.

## Après un changement

1. [Mettez à jour](../firmware/update) l’afficheur.
2. Copiez le nouveau module de la carte dans Home Assistant : un changement des écrans, des modes, des effets ou
   de leurs réglages change l’empreinte de la configuration, et la carte dirait sinon « built from another
   configuration ».

Les nouveaux écrans, les nouveaux effets et les nouvelles vues relèvent du guide développeur : voir
[Le code des composants](/fr/dev/custom/component-effect).
