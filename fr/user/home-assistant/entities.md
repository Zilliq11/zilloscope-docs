# Les entités

Le socle Zilloscope définit les entités qu’un afficheur peut publier. Le firmware de chaque afficheur choisit
lesquelles il garde et leur donne un nom. Les noms de cette page sont ceux de Megazillo.

| Entité | Type | Rôle |
|---|---|---|
| `sensor.megazillo_current_display_mode` | capteur texte | le mode courant |
| `sensor.megazillo_current_display_effect` | capteur texte | l’effet du mode `effects` |
| `number.megazillo_brightness` | nombre | la luminosité, de 0 à 100 % |
| `switch.megazillo_display` | interrupteur | l’écran, allumé ou éteint |
| `text.megazillo_notification_text` | texte | le texte d’une notification envoyée à la main |
| `select.megazillo_notification_type` | liste | son type |
| `button.megazillo_send_notification` | bouton | envoie cette notification |
| `sensor.megazillo_display_state` | capteur texte, diagnostic | l’état complet de l’affichage, pour la carte |
| `sensor.megazillo_display_notification` | capteur texte, diagnostic | le texte de la notification, pour la carte |
| `button.megazillo_clear_drawing` | bouton | efface le dessin du mode paint (extension paint) |
| `sensor.megazillo_paint_images` | capteur | le nombre d’images gardées sur l’afficheur (extension paint) |

## Le mode et l’effet

**Current Display Mode** donne le nom du mode affiché : `clock`, `weather` ou `effects` sur Megazillo, et `stream`
pendant un flux de pixels. Il change dès que le mode change, par un service, par un flux qui arrive ou qui s’arrête.

**Current Display Effect** donne le nom de l’effet du mode `effects`, `fire` par exemple, ou `none` quand aucun effet
ne tourne (après `stop_effect`). Dans un autre mode, il garde le nom de l’effet qui repartira au retour dans le mode
`effects`.

Ces deux capteurs servent de déclencheurs ou de conditions dans les automatisations :

```yaml
conditions:
  - condition: state
    entity_id: sensor.megazillo_current_display_mode
    state: effects
```

## La luminosité et l’écran

| Entité | Valeurs | Après un redémarrage |
|---|---|---|
| **Brightness** | 0 à 100 % de la luminosité maximale réglée pour l’afficheur | gardée |
| **Display** | allumé ou éteint | gardé ; allumé au premier démarrage |

À 0 %, ou écran éteint, les dalles sont noires mais l’afficheur continue de tourner : les modes, les effets et les
notifications avancent sans être vus.

Pour les régler depuis une automatisation, ce sont les actions habituelles de Home Assistant :

```yaml
actions:
  - action: number.set_value
    target:
      entity_id: number.megazillo_brightness
    data:
      value: 30
  - action: switch.turn_on
    target:
      entity_id: switch.megazillo_display
```

## La notification envoyée à la main

Trois entités envoient une notification sans écrire d’automatisation, depuis un tableau de bord :

1. écrire le texte dans **Notification Text** ;
2. choisir le type dans **Notification Type** : `info`, `warning`, `alert` ou `text` ;
3. appuyer sur **Send Notification**.

Le texte reste dans **Notification Text** après l’envoi : un nouvel appui renvoie la même notification. Au
redémarrage, le texte est vidé et le type revient à `info`. Un appui avec un texte vide n’envoie rien.

Depuis une automatisation, le service `notify` fait la même chose en un seul appel : voir
[Les notifications](./notifications).

## Les entités de la carte

**Display State** et **Display Notification** sont rangées dans les entités de diagnostic. La
[carte](./card) les lit pour dessiner l’afficheur :

- **Display State** est l’état complet de l’affichage, codé en une ligne : le projet, le mode, l’effet, la
  notification, la luminosité, l’écart de son heure avec UTC et l’instant de chaque changement. Ce format sert à la carte et peut changer d’une
  version à l’autre : les automatisations lisent plutôt le mode et l’effet ci-dessus.
- **Display Notification** est le texte de la dernière notification affichée. Il le garde après la fin de la
  notification.

## Le matériel en option

Chaque [capability](../capabilities/overview) liée dans le YAML du matériel peut publier deux entités de diagnostic,
facultatives, nommées dans sa liaison :

| Clé de la liaison | Type | Rôle |
|---|---|---|
| `present` | capteur binaire | allumé tant que la capability est présente : son matériel répond |
| `setup_state` | capteur texte | d’où vient le réglage de son [assistant](../web/setup) : `set 2026-12-07`, `from YAML` ou `not set` |

Megazillo publie les `present` de ses cinq capabilities, mais aucun `setup_state` :

| Entité | Capability |
|---|---|
| `binary_sensor.megazillo_rtc` | `rtc` |
| `binary_sensor.megazillo_imu` | `motion` |
| `binary_sensor.megazillo_sd_card` | `sd` |
| `binary_sensor.megazillo_sound` | `speaker` |
| `binary_sensor.megazillo_microphone` | `mic` |

Le YAML de son matériel ajoute aussi deux entités ESPHome ordinaires : `media_player.megazillo_speaker`, le lecteur
de son haut-parleur (musique, annonces, synthèse vocale : voir [Le lecteur multimédia du haut-parleur](./media-player)), et
`sensor.megazillo_sound_level`, le niveau sonore de la pièce, moyenné sur 5 s (voir
[Le niveau sonore](../capabilities/mic)).

## L’élément

**Current Item** donne l’élément que montre le mode `tiles` (son `name`, ou son `label` : `YouTube`), ou le lecteur
du mode `media` (son `name`), vide dans un autre mode ; il change à chaque élément. **Item Rotation** arrête la rotation (l’élément montré reste) ou la remet ;
**Next Item** et **Previous Item** montrent l’élément suivant ou précédent. Ce sont les
[services des éléments](./services#les-elements).

## Selon l’afficheur

Chaque entité est facultative dans le firmware, et son nom y est choisi. La Zillominee, par exemple, nomme les
siennes **Mode**, **Effect**, **Display state**… ; sur l’appareil, sa luminosité est celle de sa lumière ESPHome, sans
entité **Brightness**.

Le firmware peut aussi ajouter des boutons, qui appellent `mode_next`, `mode_prev`, `next_effect`, `previous_effect`,
`item_next` et `item_prev`. Megazillo n’a que les deux derniers. Les options de ces entités sont décrites dans le guide développeur :
[les options YAML](/fr/dev/reference/yaml).
