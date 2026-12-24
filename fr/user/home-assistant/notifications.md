# Les notifications

Une notification interrompt le mode affiché pour montrer un texte, puis le mode revient. Elle s’envoie avec le
service `notify`, ou `notify_timed` pour choisir sa durée :

```yaml
action: esphome.megazillo_notify
data:
  type: 0
  content: "COURRIER !"
```

Le texte est gardé à ses 255 premiers octets (environ 255 lettres, moins avec des accents) : Home Assistant ne garde
pas d’état plus long, et le miroir de la carte y lit le texte.

Ou à la main, depuis les entités **Notification Text**, **Notification Type** et **Send Notification** : voir
[Les entités](./entities#la-notification-envoyee-a-la-main).

## Les types

Le type donne l’allure de la notification. Le service le prend en nombre ; l’entité **Notification Type** le montre
par son nom.

| Type | Numéro | Sur Megazillo |
|---|---|---|
| `info` | 0 | un bandeau INFO |
| `warning` | 1 | un bandeau WARNING |
| `alert` | 2 | un bandeau ALERT, avec des rayures qui défilent |
| `text` | 4 | le texte seul, sans bandeau |

![Une notification info sur Megazillo](/media/megazillo/notifications/info.webp)

![Une notification warning sur Megazillo](/media/megazillo/notifications/warning.webp)

![Une notification alert sur Megazillo](/media/megazillo/notifications/alert.webp)

Un autre numéro, `3` par exemple, s’affiche comme `info` sur Megazillo.

## La durée et le défilement

Sur Megazillo, un texte de 11 caractères au plus tient sur l’écran ; au-delà, il défile de droite à gauche.

| Texte | `notify` | `notify_timed` |
|---|---|---|
| tient sur l’écran | affiché 4 secondes | affiché `timeout` secondes |
| plus long | défile une fois | défile en boucle pendant `timeout` secondes, et s’arrête là, même au milieu du texte |

Un texte qui défile passe à 64 pixels par seconde, et chaque caractère fait 16 pixels de large : le passage dure
environ 3 secondes, plus 1 seconde pour 4 caractères. « DING DONG ! QUELQU’UN SONNE », 27 caractères, défile en
10 secondes.

![Une notification qui défile sur Megazillo](/media/megazillo/notifications/doorbell-fr.webp)

Avec `notify_timed`, un `timeout` de 0 donne la même durée que `notify`.

## Les caractères

L’afficheur dessine les lettres sans accent, les chiffres, la ponctuation courante et le signe degré :

| Écrit | Affiché |
|---|---|
| `LINGE PRÊT` | LINGE PRET |
| `L’ÉTÉ` | L'ETE |
| `« OUI »`, `“OUI”` | "OUI" |
| `10–12`, `ATTENDEZ…` | 10-12, ATTENDEZ. |
| `ŁÓDŹ`, `DVOŘÁK` | LODZ, DVORAK |
| `5 m³`, `12 µg/m³` | 5 m3, 12 ug/m3 |
| un emoji, une lettre d’un autre alphabet | ? |

Les accents sont retirés (ceux des lettres latines d’Europe de l’Ouest et d’Europe centrale), et les apostrophes et
les guillemets typographiques deviennent droits. L’espace insécable est dessinée comme une espace ; les espaces fines
(avant `: ; ! ?`, entre les milliers) comme une demi-espace. Les tirets deviennent `-`, les points de suspension `.`,
les exposants des unités (`²`, `³`) des chiffres, `µ` un `u`. Les exemples de Megazillo sont écrits
en majuscules, qui se lisent mieux sur ses LED.

## La file d’attente

Les notifications passent une à une, dans l’ordre d’arrivée. Celles qui arrivent pendant qu’une autre s’affiche
attendent leur tour, jusqu’à 16 ; au-delà, la plus ancienne en attente est oubliée.

Une notification arrivée pendant le démarrage attend la fin du démarrage, puis s’affiche. Pendant une mise à jour,
elle attend aussi ; mais une mise à jour réussie redémarre l’afficheur, et les notifications en attente sont perdues.

## Ce qui continue en dessous

Pendant une notification, le mode n’est que masqué :

- un effet continue de tourner, et reprend là où il en est ;
- l’horloge et la météo montrent l’heure et la météo du moment au retour.

Écran éteint, ou luminosité à 0 %, une notification passe sans être vue : elle n’attend pas que l’écran se
rallume. Pour qu’elle soit vue, allumez l’écran avant de l’envoyer (voir
[les automatisations](./automations#la-sonnette)).

## Le son

Un afficheur qui a un haut-parleur (la capability `speaker`, comme Megazillo) joue un son en montrant une
notification, selon son type, sauf pendant ses heures calmes : voir [Les sons](../capabilities/speaker). Il peut aussi
lire un texte à voix haute : voir [Faire parler l’afficheur](./media-player#faire-parler-l-afficheur).

## Selon l’afficheur

Chaque afficheur dessine ses notifications à sa façon : les types, la durée et la file d’attente restent les mêmes,
mais pas l’allure ni la place pour le texte. La Zillominee, avec ses 35 × 25 LED, a plusieurs styles de
notification, choisis dans son firmware : voir [la Zillominee](/fr/user/projects/zillominee).
