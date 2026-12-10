# L’état d’affichage

L’état d’affichage est ce que publie l’appareil pour ses miroirs : une **ligne de texte** de moins de 255 caractères (un
état de Home Assistant), sur son capteur `display_state` et dans le message `STATE` de sa page. Il dit tout ce qu’il
faut à un miroir, sauf le texte de la notification (capteur `display_notification`). Encodé et décodé dans
`components/zilloscope/display_state.h` ; le code web le lit par `web/common/display-state.ts`, qui nomme les mêmes
champs. Son rôle : [Simulateur et miroir](/fr/dev/architecture/simulator-and-mirror).

```text
2;project;width;height;fingerprint;at;state;since;mode;effect;effect_since;ntype;nsince;ntimeout;brightness;seed;live;clock;shift;utc_offset;capabilities;setup;item
```

## Les champs

| # | Champ | Contenu |
|---|---|---|
| 0 | version | `2` |
| 1 | `project` | le nom de l’afficheur (`megazillo`), celui du module miroir |
| 2, 3 | `width`, `height` | la taille |
| 4 | `fingerprint` | l’empreinte de la configuration et du code qui dessine |
| 5 | `at` | le pas à partir duquel l’état s’applique (tout changement s’applique au début d’un pas) |
| 6 | `state` | l’état du cycle de vie : `SPLASH`, `WAITING`, `MAIN`, `NOTIFY`, `OTA`, `SHUTDOWN` |
| 7 | `since` | le pas où cet état a commencé |
| 8 | `mode` | le mode ; `stream` pour le mode stream |
| 9 | `effect` | l’effet ; `none` sans effet |
| 10 | `effect_since` | le pas de départ de l’effet |
| 11 | `ntype` | le type de la notification montrée (`0` info, `1` warning, `2` alert, `4` text), `-1` sans notification |
| 12 | `nsince` | le pas où elle a commencé |
| 13 | `ntimeout` | sa durée en ms ; 0 : un défilement |
| 14 | `brightness` | la luminosité des dalles, 0 à 255 (0 éteint) |
| 15 | `seed` | la graine, en hexadécimal |
| 16 | `live` | `1` : le flux a une source en direct |
| 17 | `clock` | `1` : l’appareil a l’heure (montré par l’écran d’attente) |
| 18 | `shift` | les pas que ses sauts de temps ont sautés |
| 19 | `utc_offset` | l’écart de l’heure montrée avec UTC, en minutes ; 0 sans l’heure |
| 20 | `capabilities` | les capabilities présentes, un masque en hexadécimal |
| 21 | `setup` | l’assistant en cours, `<extension>:<pas>` (le pas depuis 0) ; vide sans assistant |
| 22 | `item` | l’élément choisi par Home Assistant dans le mode en cours (les tuiles) : `<élément>:<depuis>:<pas>:<rotation>` en hexadécimal, l’indice de l’élément, celui qui était montré au moment du choix (vide : aucun), le pas du choix, `1` la rotation en marche ou `0` arrêtée ; vide sans choix (la rotation depuis l’epoch) |

## Les noms

Un nom de mode ou d’effet a de 1 à 24 caractères : lettres minuscules, chiffres et `_`. `stream` et `none` sont
réservés. Cette limite garde l’état sous ses 255 caractères.

## Les versions

Le premier champ est la version du format. Un état d’une autre version est refusé. Les champs après la graine peuvent
manquer, venant d’un appareil plus ancien qu’eux : `live` et `clock` valent alors vrai, `shift` 0, l’écart avec UTC est
inconnu (le miroir prend son propre fuseau), aucune capability, aucun assistant, aucun élément choisi.

**Un champ ajouté** se met à la fin, avec sa valeur par défaut pour un appareil plus ancien, dans `display_state.cpp`
et `display-state.ts` à la fois : `test_core_tables.py` vérifie qu’ils ont les mêmes champs.
