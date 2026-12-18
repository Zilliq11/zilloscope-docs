# L’add-on Cast

L’add-on Home Assistant **Zilloscope Cast** fait tourner, pour tous les afficheurs à la fois, ce qui ne peut pas
vivre dans un afficheur ni dans une carte : un relais E1.31, des lecteurs DLNA, une galerie d’images. Ce que
l’utilisateur en voit : [L’add-on Cast](/fr/user/home-assistant/cast-addon).

## Ce qu’il contient

| Dossier de `addon/` | Contenu |
|---|---|
| `relay/` | le relais E1.31 (Rust) |
| `cast/` | le lecteur DLNA (Rust) |
| `common/` | ce que les deux partagent : le journal, les options, les paquets E1.31, le serveur HTTP et ses limites |
| `zilloscope_cast/` | l’add-on tel que Home Assistant le lit : `config.yaml`, `Dockerfile`, `run.sh`, `DOCS.md`, `apparmor.txt`, traductions |

Les deux programmes sont compilés sur votre machine (binaires statiques musl), jamais dans Home Assistant ; seul le
dossier rassemblé `build/addon/zilloscope_cast/` y est copié. Les deux tournent aussi hors de Home Assistant, devant
un simulateur ou un afficheur.

## Le relais

```text
émetteurs E1.31 ──► relais ──► appareil (et son simulateur)
(cast, pixel-cast,    │
 xLights)             └──► cartes Home Assistant (WebSocket /ws/<afficheur>)
```

- Il reçoit l’E1.31 sur l’UDP 5568. Chaque afficheur a sa **plage d’univers** ; un paquet hors de toutes les plages
  est ignoré.
- Il **arbitre** par afficheur, comme l’afficheur le ferait (mêmes règles, mêmes vecteurs de test), pour qu’un seul
  flux aille à chacun.
- Il **renvoie** les paquets de la source gagnante à l’appareil, renumérotés depuis son propre univers, **étalés sur
  le temps de chaque image** : un émetteur envoie une image d’un coup (73 paquets pour 192 × 64), et un afficheur en
  Wi-Fi perd une partie d’une rafale. Au plus `max_fps` images de tous les univers de l’afficheur par seconde ; le
  surplus est jeté, compté dans `overflow` de `/status`.
- Il **assemble les images** de chaque afficheur et les sert aux cartes Home Assistant, qui ne reçoivent pas d’UDP :
  un message d’accueil, puis chaque image en RGB brut, au plus `max_fps` par seconde.
- `GET /status` : ce qu’il reçoit et sert, par afficheur.

## Le dessin et les effets live

Une carte qui montre le **mode paint** ou un **effet live** le dit au relais. Le relais devient alors client du canal
web de l’appareil, sur une seule connexion :

| Pour | Il demande | Il sert aux cartes |
|---|---|---|
| le mode paint | le canevas, puis de nouveau après les traits des autres (`DRAWN`), toutes les 250 ms au plus | le dessin, en images RGB |
| un effet live | l’abonnement à la fonction `live` | l’instantané et les valeurs captées |

Plus aucune carte ne regarde : il se déconnecte, 2 s plus tard (l’appareil a peu de places WebSocket). S’il ne peut
pas avoir le dessin (versions différentes, pas de mode paint), il le dit aux cartes.

## Les lecteurs DLNA

Un lecteur DLNA par afficheur : Home Assistant y diffuse une vidéo, une image ou une caméra, lue par ffmpeg et envoyée
en E1.31 au relais.

## La galerie

Pour un afficheur avec l’option `gallery`, le relais garde des images pour sa page web : l’onglet de dessin les
enregistre et les montre depuis n’importe quel navigateur (`http://<ha>:8771/gallery/<afficheur>`).

## Les icônes gardées

Une icône du mode tiles gardée sur l’afficheur (`source: storage` ou `sd`) est servie aux cartes à
`http://<ha>:8771/icon/<afficheur>?url=storage:<nom>` (`/icon?url=…` : le premier afficheur). Le relais la lit sur
l’appareil par son repli HTTP (`POST /zilloscope/message` : le `LIST` de la fonction storage, puis le `GET` de l’icône
la plus récente de ce nom sur ce volume), qui ne prend aucune de ses places WebSocket ; l’identifiant du fichier sert
d’ETag, et une demande qui le détient reçoit un 304 après le seul `LIST`. En lecture seule, pour toute origine (CORS
`*`). Code : `addon/relay/src/icons.rs` ; la même lecture dans `web/common/kept-icons.ts` pour la page et le
simulateur.

## La sécurité

| Réglage | Effet |
|---|---|
| `allowed_sources` | les adresses (ou blocs CIDR) des machines qui peuvent envoyer de l’E1.31 et changer des choses par HTTP ; vide, tout le réseau |
| `host_names` | les autres noms de la machine de Home Assistant ; une requête par un nom inconnu est refusée |
| `apparmor.txt` | un profil AppArmor qui confine les programmes, ffmpeg et ffprobe plus que tout |
| sans root | root ne sert qu’au démarrage (lire les options) ; le relais et le cast tournent ensuite sans |

L’add-on écoute sur le réseau de l’hôte : gardez-le sur un réseau de confiance, et laissez `cast` coupé si vous ne vous
servez pas des lecteurs DLNA.

Le construire et l’installer : [L’add-on Cast](/fr/dev/tools/cast-addon).
