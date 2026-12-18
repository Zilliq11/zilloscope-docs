# L’add-on Cast

L’add-on Zilloscope Cast est facultatif. Un afficheur marche sans lui ; il ajoute, pour chaque afficheur :

- **un lecteur DLNA** (`media_player.megazillo`), pour diffuser une vidéo, une image, un GIF animé, un flux de
  caméra ou la pochette d’un morceau, depuis Home Assistant ou une appli de téléphone ;
- **un relais E1.31**, qui reçoit les flux de pixels, choisit la source montrée par priorité, la renvoie à
  l’afficheur et passe ses images aux [cartes](./card).

Un seul add-on sert tous les afficheurs de la maison. Il tourne sur Home Assistant OS ou Supervised, sur un
processeur **amd64** (PC, machine virtuelle) ou **aarch64** (Raspberry Pi 4 ou 5, Home Assistant Green ou Yellow ;
pas encore essayé sur un vrai), pas sur un système 32 bits. Ses programmes sont construits pour le seul processeur de
votre Home Assistant : indiquez-le dans `ZS_HA_ARCH` (`/setup` le lit dans Home Assistant).

Dans Home Assistant 2026, les add-ons s’appellent des **applications** : **Paramètres → Applications**.

## L’installer

L’add-on n’est pas encore publié dans un dépôt d’add-ons : il s’installe comme application locale.

1. Récupérez le dossier `zilloscope_cast/`, construit depuis le dépôt : voir
   [L’add-on Cast, côté outils](/fr/dev/tools/cast-addon) dans le guide développeur.
2. Copiez-le dans le dossier `addons` de Home Assistant, par l’application **Samba share** (partage `addons`) ou
   **Terminal & SSH** (`/addons/zilloscope_cast/`).
3. Ouvrez **Paramètres → Applications → Installer une application**, puis le menu **⋮ → Rechercher des mises à
   jour**. Zilloscope Cast apparaît dans la section **Local apps**.

   ![Le magasin d’applications, son menu et Zilloscope Cast dans Local apps](/media/home-assistant/cast-store-fr.webp)

4. Ouvrez-le, puis **Installer**.
5. Dans l’onglet **Configuration**, décrivez vos afficheurs (plus bas), puis enregistrez.

   ![L’onglet Configuration de l’add-on, avec deux afficheurs](/media/home-assistant/cast-config-fr.webp)

6. Dans l’onglet **Info**, **Démarrer**. L’onglet **Journal** dit ce que l’add-on a compris de ses options.

   ![L’onglet Info de l’add-on, démarré](/media/home-assistant/cast-info-fr.webp)

Pour une nouvelle version, copiez le nouveau dossier à la place de l’ancien, puis **Rechercher des mises à jour** :
la mise à jour apparaît dans **Paramètres**. Les options sont gardées.

## Décrire les afficheurs

Une entrée par afficheur dans `displays` :

```yaml
displays:
  - name: Megazillo
    target: megazillo.local
    width: 192
    height: 64
    universe: 1
  - name: Zillominee
    target: zillominee.local
    width: 35
    height: 25
    universe: 101
    device_universe: 1
```

| Option | Défaut | Rôle |
|---|---|---|
| `name` | — | le nom du lecteur DLNA ; en minuscules, la fin de l’adresse du relais pour la carte (`/ws/megazillo`) |
| `target` | aucune | l’afficheur, `hôte` ou `hôte:port` (port 5568 par défaut ; une adresse IPv6 entre `[ ]` devant un port) ; vide, le relais ne lui renvoie rien ; autre chose (une URL, un port qui n’est pas un nombre) arrête l’add-on avec un message qui nomme l’afficheur |
| `width`, `height` | — | la taille de l’afficheur, en pixels |
| `universe` | — | le premier univers E1.31 de l’afficheur **à l’entrée du relais** |
| `device_universe` | `universe` | le premier univers des paquets renvoyés à l’afficheur : celui réglé dans son firmware (`e131_universe`) |
| `cast` | oui | un lecteur DLNA pour cet afficheur |
| `priority`, `fps`, `fit` | ceux des options communes | les réglages de diffusion propres à cet afficheur |
| `web` | l’hôte de `target`, port 80 | la page web de l’afficheur (`hôte[:port]`, pas une URL : sans `http://` ; `zilloscope_web`) : le relais y prend le dessin du mode paint, et ce que la carte rejoue d’un effet live (voir [La carte](./card#les-effets-live)), tant qu’une carte les montre |
| `gallery` | non | une galerie d’images pour la page web de l’afficheur : le tiroir **Images** de son onglet [Paint](../web/paint#garder-des-images) y enregistre et y montre des images, depuis n’importe quel navigateur ; l’afficheur la reçoit par `zilloscope_web: gallery:` (`http://<ha>:8771/gallery/<nom>`) ; gardée dans les données de l’add-on, donc dans les sauvegardes de Home Assistant |

Un afficheur occupe un univers par tranche de 170 pixels : Megazillo, 192 × 64 pixels, prend 73 univers, de 1 à
73 ; la Zillominee, 35 × 25, en prend 6. Chaque afficheur a sa plage, sans chevauchement : c’est pourquoi la
Zillominee commence à 101 à l’entrée du relais, puis reçoit ses paquets à partir de l’univers 1 (`device_universe`).

Deux plages qui se chevauchent, deux afficheurs du même nom, ou une option que l’add-on ne connaît pas dans une
entrée (un `device_universe` mal orthographié) : l’add-on refuse de démarrer, et le journal dit pourquoi.

Depuis un clone du dépôt, `python3 tools/addon_options.py` écrit ces entrées depuis les fichiers des afficheurs
eux-mêmes (taille, `e131_universe`, ports des simulateurs, galerie que nomme la page de l’appareil) : deux par
projet, l’appareil et son simulateur. `python3 tools/addon_options.py check` compare les entrées de l’add-on à ces
fichiers (avec le `ZS_HA_TOKEN` du `.env`), et dit ce qui diffère.

## Les options communes

| Option | Défaut | Rôle |
|---|---|---|
| `listen_port` | 5568 | le port UDP où le relais reçoit les flux E1.31 (le port standard) |
| `multicast` | non | le relais reçoit aussi la multidiffusion des univers |
| `ws_port` | 8771 | le port des cartes (`ws://…:8771/ws/<nom>`) et de l’état du relais (`/status`) ; un autre se met aussi dans le `.env` de `zilloscope-sdk` (`ZS_RELAY_PORT`), pour les tableaux de bord générés, et `addon_options.py check` les compare |
| `max_fps` | 30 | les images par seconde envoyées aux cartes, et à chaque afficheur, au plus (le relais étale les paquets d’une image sur son temps) |
| `allowed_sources` | vide | les machines qui peuvent envoyer des flux et changer quelque chose (voir Sécurité) ; vide, tout le réseau |
| `host_names` | vide | d’autres noms de la machine de Home Assistant par lesquels vos cartes ou vos pages joignent l’add-on (`ha.lan`) ; ses adresses, `localhost` et les noms en `.local` sont toujours connus |
| `cast` | oui | les lecteurs DLNA ; coupé, l’add-on n’est que le relais |
| `priority` | 150 | la priorité E1.31 de ce qui est diffusé, de 0 à 200 |
| `fps` | 30 | les images par seconde d’une diffusion |
| `fit` | `fit` | le cadrage d’une image d’une autre forme : `fit` (bandes noires), `fill` (rognée), `stretch` (déformée) |
| `http_port` | 8772 | le port du premier lecteur DLNA ; les suivants prennent 8773, 8774… dans l’ordre des afficheurs |

L’add-on utilise le réseau de l’hôte : ces ports, et le port UDP 1900 de la découverte DLNA, doivent être libres
sur la machine de Home Assistant.
Le port d’un lecteur DLNA ne peut être ni `ws_port` ni `listen_port`, et les univers d’un afficheur doivent finir
au plus tard à 63999, le dernier d’E1.31 : sinon l’add-on refuse de démarrer, et son onglet **Journal** dit pourquoi.

### Redémarrages et watchdog

Une partie de l’add-on qui s’arrête d’elle-même (le relais, la diffusion, le lecteur d’un afficheur) est relancée
seule : les autres continuent. Après 5 arrêts en 10 minutes, l’add-on s’arrête. Activez **Watchdog** dans son onglet
**Info** pour que Home Assistant le relance alors, et chaque fois que le relais ne répond plus. Le watchdog
interroge le port 8771 : gardez `ws_port` à 8771 si vous l’activez.

### Sécurité

L’add-on fait confiance à votre réseau local, comme E1.31 et DLNA : aucun de ses ports ne demande de mot de passe.
Sans `allowed_sources`, toute machine du réseau peut envoyer un flux à un afficheur (au-dessus de la priorité 150, elle prend l’afficheur),
lire l’état du relais (`/status`), suivre les images d’un afficheur, diffuser un média vers un lecteur DLNA, et lire
ou modifier une galerie.

`allowed_sources` restreint cela aux machines qu’elle liste, par adresse ou par bloc CIDR, comme `192.168.1.0/24`.
Les flux des autres sont écartés (comptés comme `refused` dans `/status`), et elles ne peuvent plus modifier une
galerie ni commander un lecteur DLNA ; elles peuvent encore lire. La machine de Home Assistant est toujours
autorisée.

Dans son conteneur, l’add-on n’utilise root qu’au démarrage, pour lire ses options : le relais et la diffusion
tournent ensuite sous des utilisateurs à eux, ffmpeg (qui lit les médias diffusés) sous celui de la diffusion, et
aucun ne peut écrire dans `/data`, sauf le relais dans sa galerie. Un profil AppArmor les restreint encore, ffmpeg
surtout. Leurs ports sont donc 1024 ou plus.

Une page web d’un autre site, ouverte dans un navigateur de votre réseau, ne peut ni suivre les images d’un
afficheur (les pages de Home Assistant le peuvent, sous chacun de ses noms ou par son adresse), ni lire l’état du
relais, ni modifier une galerie (seule la page de l’afficheur le peut), ni faire ouvrir un fichier de l’add-on par un lecteur
(seules les adresses `http` et `https` sont lues), ni commander les lecteurs DLNA : ce qu’un navigateur envoie pour
une page est refusé. Un site ne peut pas non plus faire pointer son propre nom vers la machine de Home Assistant
pour se faire passer pour elle : l’add-on ne répond que pour ses adresses, `localhost`, les noms en `.local` et ceux
de `host_names`. Gardez l’add-on sur un réseau de confiance, et désactivez `cast`
si vous n’utilisez pas les lecteurs DLNA.

Une galerie garde 500 images et 50 Mo par afficheur au plus, chacune à la taille de l’afficheur.

## Diffuser des images

L’add-on installé, ses lecteurs DLNA et son relais servent dans la partie « Diffuser des images » :

- [Envoyer des pixels (E1.31)](/fr/user/streaming/e131) : xLights, pixel-cast et les autres émetteurs, vers le
  relais ;
- [Plusieurs sources](/fr/user/streaming/priorities) : les priorités, quand plusieurs émetteurs visent le même
  afficheur ;
- [Relais et DLNA](/fr/user/streaming/relay-and-dlna) : les lecteurs DLNA, depuis Home Assistant ou un téléphone, et
  le relais pour la carte.
