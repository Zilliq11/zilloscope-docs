# L’API du simulateur

La page du simulateur parle à son serveur par une WebSocket, `/ws`, sur le port de la page. Les images passent en
**messages binaires** (largeur × hauteur × 3 octets, RGB) ; tout le reste en **JSON**, avec un champ `t` pour le type.
Les types sont dans `web/simulator/shared/messages.ts`. Les cartes Home Assistant avec l’option `simulator:` et les
outils (`stream.ts --sim-start`) parlent le même langage. Qui peut s’y connecter :
[Le simulateur](/fr/dev/tools/simulator#ce-que-le-reseau-atteint).

## Du serveur vers la page

| `t` | Contenu |
|---|---|
| `describe` | à la connexion : la description (services, modes, effets, taille, projet, empreinte, entrées, rendu LED, catalogue du banc, capabilities, entités des extensions), les valeurs des entrées, l’état d’affichage, les essais du banc en cours, le décalage de l’heure |
| `status` | l’état de l’appareil simulé (voir plus bas), plusieurs fois par seconde |
| `event` | un événement de l’appareil (`key`, `value`) |
| `clock` | l’heure montrée a changé (banc) : les miroirs décalent la leur de même |
| `lab` | un essai du banc appliqué par l’appareil : les miroirs l’appliquent aussi |
| `live` | un message de la fonction `live` de l’appareil, en base64 : instantané ou valeurs captées ; une page qui se connecte reçoit le dernier instantané et les valeurs depuis |
| `log` | une ligne du journal |

**`status`** : `state`, `mode`, `effect` ; `brightness` (0 à 255), `brightness_percent`, `display_on` ; `power_w`
(l’estimation de puissance) ; `queue` (les notifications en attente) ; `fps` ; `api_clients`, `api_encrypted` (Home
Assistant connecté, la clé posée) ; `step` et `frame_hash` (la page compare son miroir à l’appareil) ; `e131_pps` ;
`mirrorable` (faux en mode paint : le serveur envoie alors ses images) ; `live_followable` ; `web_port` ;
`capabilities` présentes ; `extension_values` ; `setup` (l’assistant en cours, son pas, sa condition, ses valeurs, et
l’état du résultat de chaque extension).

## De la page vers le serveur

| `t` | Contenu |
|---|---|
| `service` | appelle un service (`name`, `args`), comme Home Assistant |
| `input` | règle une entrée de Home Assistant (`key`, `value`) |
| `brightness` | la luminosité en pourcentage, comme le nombre de Home Assistant |
| `display` | allume ou éteint (`on`) |
| `restart` | redémarre ; `no_time_ms` : l’heure retenue ce temps-là (l’écran d’attente) |
| `lab` | applique un essai du banc (`kind` : `effect`, `screen` ou `mode` ; `name`, `type`, `params`) |
| `lab_reset` | redémarre sans les essais |
| `source`, `source_stop` | une source E1.31 intégrée (`slot` 1 ou 2, `pattern`, `priority`, `color`) ; l’arrêter envoie la fin du flux |
| `clock` | l’heure montrée, `offset_ms` de l’heure réelle (0 : l’heure réelle) |
| `ota` | une OTA simulée, `outcome` : `success` ou `error` |
| `capability` | une capability présente ou non (`name`, `present`) |
| `sensed` | les valeurs captées : `lux`, `presence`, `acceleration` (x, y, z en g), `sound_level` (dB), `taps` (un changement est une tape) |
| `extension` | règle une entité d’extension (`extension`, `key`, `value` ; un bouton : `press`) |
| `setup` | mène un assistant : `op` `begin` ou `reset` (avec `extension`), `command` (`key`, `value`), `next`, `cancel` |

## Un effet live

Quand un effet live qui sait se sauver tourne, `status.live_followable` est vrai et le serveur n’envoie pas d’images :
la page suit l’effet depuis les messages `live`, comme une carte le suit par le relais de l’add-on
([Les effets live](/fr/dev/architecture/live-effects)).

## Les options du banc

Les options d’un essai passent en texte, une ligne `clé=valeur` par option (`argumentLines` ; les barres obliques
inverses et les retours à la ligne d’une valeur sont échappés), lues de la même façon par l’appareil simulé et par les
miroirs (`sim/lab.h`).
