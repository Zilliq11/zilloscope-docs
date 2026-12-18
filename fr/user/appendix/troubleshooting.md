# Dépannage

Les problèmes courants, rangés par ce que l’on voit. Les noms sont ceux de Megazillo.

Deux journaux aident presque toujours :

- **celui de l’afficheur**, dans l’onglet **Logs** de sa [page](../web/overview), ou dans l’application **ESPHome
  Device Builder** (bouton **LOGS** de l’appareil) : un service refusé y apparaît comme `Service start_effect refused` ;
- **celui de l’add-on**, dans **Paramètres → Applications → Zilloscope Cast → Journal**.

## L’afficheur

### Il n’apparaît pas dans Appareils et services

Home Assistant découvre les appareils ESPHome par mDNS, sur le réseau local.

- L’afficheur et Home Assistant doivent être sur le même réseau ; un réseau d’invités ou un VLAN séparé bloque la
  découverte.
- Ajoutez-le à la main : **Ajouter une intégration → ESPHome**, avec son adresse IP et le port `6053`. L’adresse IP
  se lit dans votre box, ou dans le journal de l’afficheur au démarrage.

Voir [Ajouter l’appareil](../home-assistant/device).

### La clé de chiffrement est refusée

La clé est celle du firmware (`api: encryption: key:`), à recopier entière, sans espace. Si le firmware a été
reflashé avec une autre clé, supprimez l’appareil de Home Assistant, puis ajoutez-le de nouveau.

### Il reste sur l’écran d’attente

L’écran d’attente dure tant que l’afficheur n’a pas l’heure. Il la reçoit de Home Assistant, une fois ajouté :

| L’écran montre | Ce qui manque |
|---|---|
| `SYNCING TIME` | l’heure : l’afficheur n’est pas encore ajouté à Home Assistant, ou ne s’y connecte pas (clé, réseau) |
| `STARTING` | rien : l’heure est là, le mode par défaut arrive |

![L’écran d’attente de Megazillo](/media/megazillo/screens/waiting.webp)

### L’écran est noir

| Cause | Ce qu’il faut faire |
|---|---|
| l’écran est éteint | allumez **Display** (`switch.megazillo_display`) |
| la luminosité est à 0 % | montez **Brightness** |
| le mode `effects` sans effet, après `stop_effect` | lancez un effet : `start_effect`, ou `next_effect` |
| le mode `stream` gardé par `start_stream`, sans flux | `stop_stream`, ou choisissez un autre mode |

Les entités **Current Display Mode** et **Current Display Effect** disent dans quel cas on est : voir
[Les entités](../home-assistant/entities).

### Un service ne fait rien

Home Assistant ne montre pas d’erreur quand l’afficheur refuse un service : le journal de l’afficheur le dit. Les
causes : un nom de mode ou d’effet inconnu, ou écrit en majuscules (`Fire` au lieu de `fire`), `next_effect` hors
du mode `effects`, une notification sans texte. Voir [Les services](../home-assistant/services#un-service-refuse).

### Le mode weather affiche « -- »

L’entité météo réglée dans le firmware n’existe pas dans votre Home Assistant (`weather.home` sur Megazillo). Le
nom de l’entité se change dans le firmware : il faut reflasher l’afficheur.

### Tous les modes ont perdu leurs données d’un coup

Home Assistant est absent depuis plus de `ha_grace` (5 minutes par défaut) : arrêté, en train de redémarrer, ou hors
du réseau. L’afficheur montre ses modes sans leurs données jusqu’à ce que Home Assistant se reconnecte, puis montre ses
valeurs aussitôt. Voir [Quand Home Assistant disparaît](../customize/settings#quand-home-assistant-disparait).

### Une notification ne s’affiche pas

- L’écran est éteint, ou la luminosité à 0 % : la notification passe sans être vue.
- Le texte est vide : le service est refusé.
- D’autres notifications attendent avant elle : elles passent une à une, et au-delà de 16 en attente, la plus
  ancienne est oubliée.

Voir [Les notifications](../home-assistant/notifications).

### Une mise à jour s’est interrompue

Pendant une mise à jour (OTA), l’écran montre `UPDATING` et sa progression, puis `UPDATED` avant de redémarrer.
Une mise à jour coupée en route (réseau, compilation arrêtée) affiche `FAILED` : l’afficheur garde son firmware
d’avant et revient à son mode après quelques secondes. Relancez simplement la mise à jour.

![L’écran de mise à jour de Megazillo](/media/megazillo/screens/ota.webp)

## La carte

### Home Assistant ne connaît pas la carte

Le tableau de bord dit que l’élément `zilloscope-card` n’existe pas : la ressource n’est pas déclarée, ou le
navigateur ne l’a pas encore chargée. Vérifiez la ressource `/local/zilloscope/zilloscope-card.js?v=…` (**Paramètres
→ Tableaux de bord → ⋮ → Ressources**), puis rechargez la page du navigateur. Voir [Installer la
carte](../home-assistant/card#installer-la-carte).

### La carte affiche un message

| Message | Ce qu’il faut faire |
|---|---|
| `Megazillo: no such device with a display_state sensor` | l’option `device` ne correspond à aucun appareil qui publie l’état de l’affichage : vérifiez le nom de l’appareil, ou donnez l’entité avec `entity` |
| `sensor.megazillo_display_state: not found` | l’entité de l’option `entity` n’existe pas, ou elle est désactivée dans Home Assistant |
| `…: waiting for the device's display state` | l’afficheur n’a pas encore publié son état : attendez la fin de son démarrage |
| `megazillo: mirror module not loaded (…); tried again in 30 s` | le module `megazillo.js` manque dans `/config/www/zilloscope/` : copiez-le avec la carte. La carte réessaie après 30 s, puis 1, 2, 4 minutes ; **retry** réessaie tout de suite |
| `megazillo: mirror module not loaded (…): a mirror module of version 1, this code calls version 2 …` | la carte a été mise à jour sans les modules construits avec elle : copiez aussi les modules (`deploy_card.py` copie la carte et les modules ensemble) |
| `megazillo: the card's module (…) was built from another configuration or code than the device (…)` | le module copié dans Home Assistant ne vient pas du même code que le firmware : copiez le module construit avec le firmware de l’afficheur. La carte le relit seule (après une minute, puis de moins en moins souvent tant que le fichier ne change pas, jusqu’à une heure) : inutile de recharger la page |
| `relay: … does not answer: no such display at the relay …` | l’adresse `relay` ne désigne aucun afficheur de l’add-on (son nom en minuscules après `/ws/`), ou l’add-on ne tourne pas |
| `relay: … serves a display of 192 × 64 …, not this 35 × 25 one` | l’adresse `relay` est celle d’un autre afficheur : ses images ne sont pas montrées. Donnez l’adresse de l’afficheur lui-même |
| `paint mode: the relay cannot show the drawing: protocol version 1 on the device, 2 in the relay …` | l’afficheur et l’add-on Cast n’ont pas la même version : mettez à jour le plus ancien des deux. L’add-on réessaie seul, jusqu’à une fois par minute |
| `paint mode: the relay cannot show the drawing: …` (autre raison) | l’add-on n’atteint pas la page web de l’afficheur : vérifiez que l’afficheur est sur le réseau, et l’option `web` de l’add-on |
| `this browser's clock is 5 s ahead of the display's: the mirror follows it that late (set the clocks by NTP)` | l’horloge de la tablette ou de l’ordinateur qui montre la carte avance sur celle de l’afficheur : la carte montre l’afficheur avec ce retard, pour que l’animation reste fluide. Réglez les deux horloges par NTP (l’afficheur prend celle de Home Assistant). Au-delà de 10 s, la carte ne suit plus et l’animation saute |

### La carte montre l’écran hors ligne

L’afficheur est indisponible dans Home Assistant : il est éteint, hors du Wi-Fi, ou en train de redémarrer. L’écran
dit depuis quand. La carte reprend dès que l’afficheur revient.

![L’écran hors ligne de Megazillo, dans la carte](/media/megazillo/screens/offline.webp)

### La carte montre toujours l’ancienne version

Après une nouvelle `zilloscope-card.js`, les navigateurs gardent l’ancienne tant que l’adresse de la ressource ne
change pas : montez son numéro de version (`?v=2`, puis `?v=3`…), puis rechargez la page.

### Pendant un flux, la carte n’en montre pas les images

La carte calcule elle-même tout ce que l’afficheur montre, sauf les flux de pixels, qui viennent de l’extérieur.

- Sans l’option `relay`, la carte montre un écran qui annonce le flux : c’est normal. Voir
  [Les flux de pixels](../home-assistant/card#les-flux-de-pixels).
- Avec `relay`, l’émetteur doit viser le relais (l’adresse de Home Assistant, port 5568), pas l’afficheur.
- Une page de Home Assistant en HTTPS refuse une adresse `ws://` : ouvrez le tableau de bord par l’adresse HTTP
  locale de Home Assistant.

## Les flux de pixels

### L’afficheur ignore un flux E1.31

| Cause | Ce qu’il faut faire |
|---|---|
| l’émetteur envoie en multidiffusion | visez l’adresse de l’afficheur (unicast) ; ou passez par le relais, avec son option `multicast` |
| le port n’est pas le bon | le port UDP 5568 |
| les univers ne sont pas les bons | le premier univers de l’afficheur (`e131_universe`, 1 par défaut) ; par le relais, celui de l’afficheur à l’entrée du relais |
| une autre source a une priorité plus haute | baissez-la, ou montez celle de votre émetteur ; l’état du relais liste les sources |
| la priorité dépasse 200 | une priorité de 0 à 200 |
| `stop_stream`, ou un autre mode choisi pendant le flux | le flux en cours est ignoré jusqu’à sa fin : arrêtez l’émetteur, puis relancez-le |

### Un flux montre des bandes, ou des parties de l’écran en retard

Un grand afficheur (Megazillo : 73 univers) en Wi-Fi perd une partie des paquets qu’un émetteur envoie d’un coup pour
chaque image ; les parties de l’écran dont les paquets sont perdus gardent l’image précédente. Passez par le relais,
qui étale les paquets de chaque image sur le temps de l’image, ou faites-les étaler par l’émetteur (pixel-cast :
`--spread 0.8`). Le journal de l’afficheur donne, toutes les 10 s
pendant un flux, les datagrammes reçus et les univers perdus (`E1.31: … lost …`).

Voir [Envoyer des pixels](../streaming/e131) et [Plusieurs sources](../streaming/priorities).

## L’add-on Cast

### Il n’apparaît pas dans les applications

- Le dossier doit être `addons/zilloscope_cast/`, avec son `config.yaml` à la racine.
- Après la copie, **Paramètres → Applications → Installer une application → ⋮ → Rechercher des mises à jour**.
- L’add-on n’existe que pour les processeurs amd64 et aarch64 : sur un système 32 bits, il n’est pas proposé.

### Il ne démarre pas

Le journal de l’add-on dit pourquoi :

| Journal | Ce qu’il faut faire |
|---|---|
| `Megazillo (universes 1-73) and Zillominee (universes 50-55) overlap: give each its own range` | donnez à chaque afficheur sa plage d’univers (`universe`) |
| `two displays named Megazillo` | donnez un nom différent à chaque afficheur |
| `a program ended by itself: the add-on stops` | l’un des deux programmes s’est arrêté ; les lignes d’avant disent lequel, et pourquoi (un port déjà pris, par exemple) |

### Pas de lecteur DLNA dans Home Assistant

- Le lecteur doit être ajouté une fois : **Paramètres → Appareils et services**, appareil découvert **DLNA Digital
  Media Renderer**.
- La découverte passe par la multidiffusion (UDP 1900) : elle ne traverse pas les réseaux séparés.
- L’option `cast` coupée, pour l’add-on ou pour l’afficheur, ne lance pas de lecteur.

### Une diffusion ne s’affiche pas sur l’afficheur

- `target` est vide, ou ne joint pas l’afficheur : le relais ne lui renvoie rien.
- `device_universe` n’est pas le premier univers réglé dans le firmware de l’afficheur (`python3
  tools/addon_options.py check` le dit).
- Une autre source envoie au même afficheur avec une priorité plus haute que celle de la diffusion (150) : la plus
  haute l’emporte. L’état du relais, `http://homeassistant.local:8771/status`, liste les sources.
- Un morceau de musique sans pochette ne montre rien : le lecteur répond « nothing to show ».

Voir [L’add-on Cast](../home-assistant/cast-addon).

## La page web et le matériel en option

### La page de l’afficheur ne s’ouvre pas

- Essayez son adresse IP à la place de `megazillo.local` : certains appareils (Android, par exemple) ne trouvent pas
  les noms en `.local`.
- La page est dans le firmware : un afficheur dont le YAML n’a pas `zilloscope_web` n’en a pas.
- Avec un mot de passe sur `web_server`, le navigateur le demande d’abord.

### L’onglet Paint n’a pas d’onglet Display

L’afficheur n’a pas de place pour des images : son YAML n’a pas l’option `storage`, ou son firmware avec `storage` a
été envoyé par le réseau, sans la nouvelle table des partitions. Son journal dit alors
`No image storage: partition …`. Flashez-le une fois **par USB** : voir
[Les images gardées sur l’afficheur](../customize/web-page#les-images-gardees-sur-l-afficheur).

### Un effet montre « NO … »

L’effet a besoin d’une [capability](../capabilities/overview) absente : `NO MOTION` pour l’IMU, `NO SD CARD` pour la
carte mémoire… L’entité `present` de la capability le confirme dans Home Assistant. Vérifiez sa liaison dans le YAML
du matériel, et le matériel lui-même ; l’effet reprend dès que la capability revient.

### La carte microSD n’est pas lue

- Elle doit être en **FAT32** : l’exFAT, courant sur les cartes de 64 Go et plus, n’est pas lu, et l’afficheur ne
  formate jamais une carte. Le journal dit `A card that cannot be mounted (…): FAT32 only, never formatted here`, et
  l’assistant **SD** de l’onglet Setup, « illisible ».
- Après un **Eject**, l’afficheur ne la remonte qu’une fois retirée puis remise.

Voir [La carte mémoire](../capabilities/sd).

### Un assistant ne démarre pas, ou Next reste grisé

- **Start** est grisé pendant qu’un autre assistant tourne, peut-être depuis un autre navigateur : il se voit en haut
  de l’onglet **Setup**, où **Cancel** l’arrête. Un assistant ne démarre pas non plus pendant une notification ou une
  mise à jour.
- **Next** reste grisé tant que la condition de l’étape n’est pas remplie (`waiting for the step's condition`) :
  rester immobile assez longtemps, taper plus fort… Voir [L’onglet Setup](../web/setup).

## Le simulateur

Le simulateur est un outil de développement : pour l’ajouter à Home Assistant et le dépanner, voir
[Le simulateur dans Home Assistant](/fr/dev/start/simulator-in-ha) dans le guide développeur.
