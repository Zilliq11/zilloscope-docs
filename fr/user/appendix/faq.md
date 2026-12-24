# Questions fréquentes

## Faut-il Home Assistant ?

Presque toujours. L’afficheur prend son heure dans Home Assistant : sans elle, il reste sur son écran d’attente.
Home Assistant apporte aussi la météo, les notifications des automatisations et la carte. Seul un afficheur qui a une
[horloge sauvegardée](../capabilities/rtc) démarre à l’heure sans lui ; sa [page web](../web/overview) le pilote
alors : modes, effets, luminosité, dessin, notification envoyée à la main. Voir
[Ajouter l’appareil](../home-assistant/device).

## L’add-on Zilloscope Cast est-il obligatoire ?

Non. Il sert à diffuser des vidéos et des images par DLNA, à montrer dans la carte les flux de pixels, le dessin du
mode `paint` et les effets live, et à garder une galerie d’images pour la page de l’afficheur. Un afficheur marche sans
lui. Voir [L’add-on Cast](../home-assistant/cast-addon).

## L’add-on marche-t-il sur un Raspberry Pi ?

Oui, en 64 bits : l’add-on existe pour les processeurs **amd64** (un PC, une machine virtuelle) et **aarch64** (un
Raspberry Pi 4 ou 5 avec Home Assistant OS, Home Assistant Green ou Yellow). La version aarch64 est construite et
testée sur des machines ARM, mais pas encore essayée sur un vrai Raspberry Pi. Les systèmes 32 bits ne sont pas pris
en charge. L’afficheur, la carte et les automatisations marchent avec n’importe quel Home Assistant.

## Les images passent-elles par le réseau pour la carte ?

Non. La carte recalcule elle-même les images de l’afficheur, à partir de son état publié dans Home Assistant : elle
montre exactement les mêmes pixels, sans les transporter. Seul ce qu’elle ne peut pas calculer passe par le relais :
les flux de pixels, qui viennent de l’extérieur, le dessin du mode `paint`, et les valeurs captées d’un effet live. Voir [La carte](../home-assistant/card).

## Pourquoi mes accents disparaissent-ils dans une notification ?

L’afficheur dessine les lettres sans accent : les accents sont retirés (`É` devient `E`). Le signe degré `°` est
gardé ; les guillemets, les tirets et les espaces insécables deviennent leurs formes simples (une espace fine, une demi-espace) ; un emoji ou une lettre
d’un autre alphabet devient `?`. Voir [Les notifications](../home-assistant/notifications).

## Combien de notifications peuvent attendre ?

Seize. Elles passent une à une ; au-delà, la plus ancienne en attente est oubliée.

## L’afficheur fait-il du son ?

Avec un haut-parleur, oui (Megazillo en a un) : [un son pour les notifications](../capabilities/speaker), et
[un lecteur multimédia](../home-assistant/media-player) de Home Assistant, pour la musique, les annonces et la synthèse
vocale. Une vidéo ou un morceau diffusés par DLNA par l’add-on ne montrent toujours que leurs images, ou la pochette du
morceau.

## Peut-on parler à l’afficheur ?

Avec un micro et un haut-parleur, oui : il devient un satellite vocal de Home Assistant. L’assistant n’est pas dans le
firmware de Megazillo, mais s’y ajoute par quelques lignes de YAML. Voir
[L’assistant vocal](../home-assistant/voice-assistant).

## Où sont gardés mes dessins ?

Là où vous les enregistrez, depuis le tiroir **Images** de l’onglet Paint : dans votre navigateur, sur l’afficheur
(sa flash, ou sa carte microSD) ou dans la galerie de l’add-on. Les deux derniers se voient depuis tous les
navigateurs. Le dessin en cours, lui, est perdu au redémarrage de l’afficheur. Voir
[Le dessin](../web/paint#garder-des-images).

## L’écran éteint, l’afficheur continue-t-il ?

Oui. **Display** éteint l’écran, pas l’afficheur : il garde son mode et son heure, et repart sur l’image du moment
quand l’écran se rallume.

## Puis-je essayer sans afficheur ?

Oui, avec le simulateur : l’afficheur reproduit sur un PC, que Home Assistant voit comme un vrai appareil. Voir
[Le simulateur dans Home Assistant](/fr/dev/start/simulator-in-ha) dans le guide développeur.

## Puis-je construire mon propre afficheur ?

Oui. Le guide développeur explique comment créer un projet pour une autre matrice de LED, et
[Ajouter votre projet](../projects/add-your-project) comment le faire figurer ici.
