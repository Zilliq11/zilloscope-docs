# Le contrôleur

Le contrôleur (`components/zilloscope/controller.h`) est le cœur du socle : il mène le cycle de vie de l’afficheur,
reçoit les services, applique les règles des extensions et dessine chaque pas dans un canevas. Il ne connaît aucune
plateforme : le temps, les entrées et les commandes arrivent par ses méthodes, et la plateforme lit le canevas.

## Sa configuration

La plateforme crée le contrôleur avec un `ControllerConfig` (`types.h`) et le registre, puis le configure avec les
mêmes appels sur l’appareil, dans le simulateur et dans les miroirs :

```cpp
controller.set_screen("splash", "megazillo_splash", params);
controller.add_mode("clock", "clock", params);
controller.add_effect("fire", "fire", params);
controller.setup();
```

| Champ de `ControllerConfig` | Rôle |
|---|---|
| `project`, `fingerprint` | le projet et l’empreinte de sa configuration, publiés aux miroirs |
| `width`, `height` | la taille, donnée par le projet |
| `default_mode`, `splash`, `waiting_min_ms` | le mode de départ, le démarrage joué en entier, la durée minimale de l’attente |
| `seed` | la graine commune à l’appareil et à ses miroirs |
| `max_brightness`, `full_white_watts`, `power_gamma`, `max_watts` | la luminosité maximale et l’estimation de la consommation |
| `e131_universe` | le premier univers E1.31 du mode stream |
| `capabilities`, `extension_params` | les capabilities activées, les réglages de chaque extension |

## Le cycle de vie

```text
SPLASH ─► WAITING ─► MAIN ⇄ NOTIFY
                      │
                      └─► OTA ─► SHUTDOWN
```

| État | Ce qu’il montre |
|---|---|
| `SPLASH` | l’écran de démarrage, joué en entier (sa durée vient de l’écran, pour que tous les miroirs le finissent au même pas) |
| `WAITING` | l’écran d’attente, tant que l’heure n’est pas connue (« STARTING », puis « SYNCING TIME ») |
| `MAIN` | le mode courant : un mode, le mode effets, ou le pseudo-mode `stream` |
| `NOTIFY` | une notification, sortie de la file ; le mode reprend après |
| `OTA` | l’écran de mise à jour, avec sa progression ; après un échec, le mode d’avant revient |
| `SHUTDOWN` | l’arrêt |

Hors des états, deux écrans viennent des miroirs : `offline` quand l’appareil ne publie plus rien, et
`stream_remote` quand un miroir ne reçoit pas les images d’un flux.

## Un pas

À chaque pas (`tick(step)`), dans cet ordre :

1. les pas manqués sont rejoués un par un, jusqu’à une minute ; au-delà, les scènes sont décalées (un saut de temps) ;
2. la connexion de Home Assistant (`set_api_connected`), les capabilities présentes et leurs valeurs, données par la
   plateforme, sont prises au début du pas ; sans Home Assistant depuis `ha_grace`, toutes les valeurs qu’il a données
   passent à `unavailable` à ce pas (celles posées à la main, `InputOrigin::LOCAL`, de la page du simulateur, restent ;
   un miroir l’ignore) ;
3. chaque extension dit ce qu’elle veut de ce pas (`on_step`) ;
4. le contrôleur applique leurs demandes dans un ordre fixe : les limites de luminosité, l’extinction, les événements,
   les actions ;
5. le cycle de vie avance, puis l’état courant est dessiné.

**La luminosité** est la plus basse des limites des extensions et du nombre de Home Assistant. Une extension peut
aussi **éteindre** l’afficheur (la capability `presence` quand personne n’est là), l’interrupteur restant allumé ;
rallumer l’interrupteur met fin à cette extinction.

## Les services

Les services du socle (`call()`) sont ceux de l’extension `core` : `mode`, `mode_next`, `mode_prev`, `start_effect`,
`stop_effect`, `next_effect`, `previous_effect`, `notify`, `notify_timed`, `start_stream`, `stop_stream`. Un service
prend effet **au pas suivant**, partout pareil. Un service refusé (un mode inconnu, une notification vide) ne change
rien, et le journal de l’appareil le dit.

## Le mode stream

Un flux E1.31 prend l’afficheur de lui-même, depuis n’importe quel mode. Le contrôleur reçoit chaque paquet, arbitre
entre les sources ([E1.31](/fr/dev/architecture/e131)) et place les pixels (170 par univers). Quand le flux se
termine, ou se tait 2,5 s, le mode d’avant revient. `start_stream` garde le mode stream même sans flux ; `stop_stream`
le quitte et ignore le flux en cours jusqu’à sa fin.

## Ce qu’il publie

| Clé | Quand |
|---|---|
| `state`, `mode`, `effect` | à chaque changement |
| `display` | l’état d’affichage, une ligne de texte : tout ce qu’il faut à un miroir ([L’état d’affichage](/fr/dev/reference/display-state)) |
| `notification` | le texte de la notification montrée |

Il émet aussi des **événements** (une notification qui commence, un mode, un son à jouer, un tap sur le cadre), sur
l’appareil et dans le simulateur seulement : ce que suivent les extensions, à part des pixels.

## En miroir

Un contrôleur en mode miroir ne mène pas le cycle de vie : il applique l’état d’affichage reçu quand il atteint son
pas, et dessine. Il refuse les services et les assistants. Il sait aussi dire quand il ne peut pas connaître l’image
(le mode paint, un effet live qu’il ne suit pas, une OTA) : la carte montre alors une image d’attente.
