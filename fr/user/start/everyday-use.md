# Au quotidien

Ce que fait un afficheur une fois branché et ajouté à Home Assistant : son démarrage, ses modes et ses effets, le
dessin, la luminosité, les notifications, le flux de pixels, sa page web et son matériel en option. Les noms d’entités de cette page sont ceux de Megazillo ; chaque
afficheur choisit les siens.

## Au démarrage

À la mise sous tension, l’afficheur joue son écran de démarrage. Il attend ensuite d’avoir le Wi-Fi, Home Assistant
et l’heure, et montre un écran d’attente tant qu’il lui manque l’un d’eux. Puis il passe à son mode par défaut,
l’horloge sur Megazillo.

![Le démarrage de Megazillo : le titre, puis le radar d’attente](/media/megazillo/scenarios/boot.webp)

Après un redémarrage, l’afficheur reprend toujours son mode par défaut. Il garde en revanche sa luminosité et l’état
de son écran, allumé ou éteint.

## Les modes

L’afficheur montre un mode à la fois.

| Mode | Ce qu’il montre |
|---|---|
| `clock` | l’heure et la date, données par Home Assistant |
| `weather` | la météo d’une entité de Home Assistant (`weather.home` sur Megazillo) |
| `effects` | un effet animé, choisi parmi ceux de l’afficheur |
| `paint` | un dessin fait depuis la page web de l’afficheur, ou une image qu’il garde |

Le mode courant se lit dans l’entité **Current Display Mode**. Pour en changer, Home Assistant appelle un service
de l’afficheur : `mode` avec le nom du mode, ou `mode_next` et `mode_prev` pour passer au suivant ou au précédent.

![La vue météo de Megazillo](/media/megazillo/views/weather.webp)

## Les effets

Le mode `effects` joue un effet à la fois. Megazillo en a trente-trois : `fire`, `bubbles`, `aquarium`, `aquarium_full`, `snow`, `crystals`, `matrix`, `matrix_origin`, `trees`,
`aliens`, `aurora`, `warp`, `sunset`, `plasma`, deux variantes du feu, `fire_fine` et `fire_coarse`, trois du warp,
`hyperspace`, `warp_tunnel` et `warp_rainbow`, quatre du coucher de soleil, `sunset_cycle`, `sunset_city`,
`sunset_sea` et `sunset_all`, deux styles du plasma, `plasma_lava` et `plasma_neon`, `marbles`, des billes de verre
qui roulent quand on incline l’afficheur et sautent quand on tape sur le cadre (il lui faut le capteur de mouvement
de la carte, la capability motion), un casse-brique qui joue tout seul, `bricks`, avec deux raquettes dans
`bricks_duel` et des murs en forme d’images dans `bricks_pictures`, le jeu de la vie en
trois styles, `life`, `life_mandala` et `life_machines`, et un jeu de plateforme qui joue tout seul, `plumber`.

![L’effet aliens sur Megazillo](/media/megazillo/effects/aliens.webp)

| Service | Ce qu’il fait |
|---|---|
| `start_effect` | lance l’effet nommé, et passe au mode `effects` s’il n’y était pas |
| `next_effect`, `previous_effect` | passe à l’effet suivant ou précédent, dans le mode `effects` seulement |
| `stop_effect` | arrête l’effet en cours : l’écran reste noir jusqu’au prochain effet |

L’effet courant se lit dans l’entité **Current Display Effect**. Un effet repart du début quand on le relance, ou
quand on revient au mode `effects` : il montre toujours la même animation depuis son départ.

## Le dessin

Depuis la page web de l’afficheur, l’onglet **Paint** dessine directement sur l’écran : l’afficheur passe au mode
`paint` et montre le dessin pendant qu’il se trace, dans tous les navigateurs ouverts sur la page et, avec l’add-on
Cast, dans la carte de Home Assistant. Le dessin reste jusqu’au redémarrage de l’afficheur.

![Un dessin fait depuis l’onglet Paint de la page de Megazillo](/media/web/paint-dark.webp){.zs-dark}
![Un dessin fait depuis l’onglet Paint de la page de Megazillo](/media/web/paint-light.webp){.zs-light}

Un dessin se garde comme image : dans le navigateur, sur l’afficheur lui-même, sur sa carte microSD ou dans la
galerie de l’add-on Cast. Une image gardée se remontre depuis la page, ou depuis une automatisation avec le service
`paint_show` et son nom. Voir [Le dessin](/fr/user/web/paint).

## Luminosité et écran

| Entité | Rôle |
|---|---|
| **Brightness** | la luminosité, de 0 à 100 % |
| **Display** | un interrupteur qui allume ou éteint l’écran |

100 % correspond à la luminosité maximale réglée pour l’afficheur, pas forcément à la pleine puissance des LED :
Megazillo s’arrête à 60 % de ses dalles pour limiter sa consommation. Écran éteint, l’afficheur continue de
tourner ; rallumé, il montre l’heure du moment et l’effet là où il en est.

Avec un capteur de luminosité, la luminosité suit celle de la pièce, et **Brightness** en devient le plafond. Avec un
capteur de présence, l’écran s’éteint quand personne n’est là et se rallume au retour, sans toucher à l’interrupteur
**Display**. Voir [Le matériel en option](#le-materiel-en-option).

## Les notifications

Une notification interrompt le mode : son texte s’affiche, puis le mode revient. Un texte qui tient sur l’écran
reste 4 secondes ; un texte plus long défile une fois. Si plusieurs notifications arrivent ensemble, elles
attendent leur tour.

![Une notification de sonnette sur Megazillo](/media/megazillo/notifications/doorbell-fr.webp)

| Type | Numéro | Sur Megazillo |
|---|---|---|
| `info` | 0 | un bandeau INFO |
| `warning` | 1 | un bandeau WARNING |
| `alert` | 2 | un bandeau ALERT, avec des rayures |
| `text` | 4 | le texte seul, sans bandeau |

Deux façons d’en envoyer une :

- **depuis une automatisation**, avec le service `notify` (un type et un texte), ou `notify_timed`, qui ajoute une
  durée d’affichage en secondes ;
- **à la main**, depuis les entités de l’afficheur : écrire le texte dans **Notification Text**, choisir le type
  dans **Notification Type**, puis appuyer sur **Send Notification**.

Sous une notification, un effet continue de tourner : à la fin du texte, il reprend là où il en est.

Un afficheur qui a un haut-parleur joue aussi un son : sur Megazillo, les avertissements et les alertes sonnent, sauf
entre 22 h et 8 h.

## Le flux de pixels

Un programme peut envoyer des images à l’afficheur en E1.31 (sACN), un protocole d’éclairage : un logiciel
d’animation de LED, un lecteur vidéo, l’add-on Zilloscope Cast. Dès qu’un flux arrive, l’afficheur passe tout seul
au mode `stream` et montre ces images. Quand le flux s’arrête, le mode d’avant revient.

![Un flux de pixels reçu par Megazillo](/media/megazillo/scenarios/stream.webp)

| Service | Ce qu’il fait |
|---|---|
| `start_stream` | garde le mode `stream`, avec un écran d’attente tant qu’aucun flux n’arrive, et après la fin du flux |
| `stop_stream` | quitte le mode `stream`, et ignore le flux en cours jusqu’à ce qu’il s’arrête |

Choisir un autre mode pendant un flux fait comme `stop_stream`. La section
[Diffuser des images](/fr/user/streaming/e131) en dit plus.

## La page de l’afficheur

Chaque afficheur sert sa propre page, embarquée dans son firmware et servie par le serveur web intégré d’ESPHome :
`http://megazillo.local/` pour Megazillo, depuis n’importe quel navigateur du
réseau, sans passer par Home Assistant.

| Onglet | Ce qu’il fait |
|---|---|
| **Home** | l’afficheur en direct ; allumer, régler la luminosité, changer de mode ou d’effet, envoyer une notification |
| **Paint** | dessiner sur l’afficheur, garder et remontrer des images |
| **Setup** | mettre en place le matériel en option, avec un assistant |
| **Logs**, **ESPHome** | les journaux de l’afficheur et ses entités |

La section [La page web](/fr/user/web/overview) la décrit en détail.

## Le matériel en option

Selon sa carte, un afficheur a des fonctions matérielles en plus, les **capabilities**. Chacune se met en place une
fois, depuis l’onglet **Setup** de sa page ; ensuite, elle travaille seule.

| Capability | Ce qu’elle fait | Sur Megazillo |
|---|---|---|
| `rtc` | une horloge sur pile : l’heure juste dès le démarrage, avant le réseau | oui, quand sa pile est en place |
| `light` | la luminosité suit la lumière de la pièce | non |
| `motion` | des effets qui suivent l’inclinaison ; une tape sur le cadre change d’effet | oui : `marbles`, et la tape passe à l’effet suivant |
| `presence` | l’écran s’éteint quand personne n’est là | non |
| `sd` | une carte microSD pour les images du dessin | oui |
| `speaker` | un son pour les notifications | oui : avertissements et alertes, sauf entre 22 h et 8 h |
| `mic` | le niveau sonore de la pièce | oui : l’entité **Sound Level** |

Un effet qui a besoin d’une capability absente montre un écran « NO … » à la place. La section
[Matériel en option](/fr/user/capabilities/overview) décrit chacune.

## Les mises à jour

Pendant une mise à jour du firmware par le réseau (OTA), l’afficheur montre sa progression, puis redémarre. Si la
mise à jour échoue, il revient au mode qu’il montrait.

![La progression d’une mise à jour sur Megazillo](/media/megazillo/screens/ota.webp)

## Pour aller plus loin

- [Les entités](/fr/user/home-assistant/entities) et [les services](/fr/user/home-assistant/services) de
  l’afficheur, en détail ;
- [Les notifications](/fr/user/home-assistant/notifications) et
  [des exemples d’automatisations](/fr/user/home-assistant/automations) ;
- [La carte](/fr/user/home-assistant/card), pour voir l’afficheur dans un tableau de bord ;
- [La page web](/fr/user/web/overview) de l’afficheur et [son matériel en option](/fr/user/capabilities/overview).
