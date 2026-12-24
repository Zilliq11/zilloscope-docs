# Relais et DLNA

L’[add-on Zilloscope Cast](../home-assistant/cast-addon) ajoute deux façons de diffuser à Home Assistant :

- **le relais E1.31** reçoit les flux de pixels de tous les émetteurs, choisit la source montrée par chaque
  afficheur, la lui renvoie et la passe aux cartes ;
- **un lecteur DLNA par afficheur** lit une vidéo, une image, un GIF ou la pochette d’un morceau, depuis Home
  Assistant ou un téléphone, et l’envoie au relais en pixels.

<svg class="zs-diagram" viewBox="0 0 760 300" role="img" aria-label="Les Médias de Home Assistant et un téléphone envoient un média au lecteur DLNA de l’add-on Zilloscope Cast, qui l’envoie en E1.31 au relais ; un autre émetteur vise aussi le relais ; le relais envoie la source choisie à l’afficheur en E1.31, et à la carte par WebSocket.">
  <defs>
    <marker id="zs-arrow-relay-fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="zs-diagram-head" d="M0 0 L10 5 L0 10 z" />
    </marker>
  </defs>
  <rect class="zs-diagram-box" x="20" y="40" width="180" height="56" rx="8" />
  <text class="zs-diagram-text" x="110" y="64" text-anchor="middle">Médias de HA</text>
  <text class="zs-diagram-small" x="110" y="83" text-anchor="middle">play_media, automatisations</text>
  <rect class="zs-diagram-box" x="20" y="116" width="180" height="56" rx="8" />
  <text class="zs-diagram-text" x="110" y="140" text-anchor="middle">Téléphone</text>
  <text class="zs-diagram-small" x="110" y="159" text-anchor="middle">appli DLNA</text>
  <rect class="zs-diagram-box" x="20" y="206" width="180" height="56" rx="8" />
  <text class="zs-diagram-text" x="110" y="230" text-anchor="middle">Autre émetteur</text>
  <text class="zs-diagram-small" x="110" y="249" text-anchor="middle">xLights, pixel-cast…</text>
  <rect class="zs-diagram-frame" x="262" y="20" width="246" height="270" rx="12" />
  <text class="zs-diagram-title" x="280" y="46">ZILLOSCOPE CAST</text>
  <rect class="zs-diagram-box" x="280" y="62" width="210" height="76" rx="6" />
  <text class="zs-diagram-text" x="385" y="94" text-anchor="middle">Lecteur DLNA</text>
  <text class="zs-diagram-small" x="385" y="116" text-anchor="middle">un par afficheur · ffmpeg</text>
  <rect class="zs-diagram-box" x="280" y="190" width="210" height="76" rx="6" />
  <text class="zs-diagram-text" x="385" y="222" text-anchor="middle">Relais E1.31</text>
  <text class="zs-diagram-small" x="385" y="244" text-anchor="middle">port 5568 · par priorité</text>
  <rect class="zs-diagram-box zs-diagram-lit" x="590" y="90" width="150" height="80" rx="8" />
  <text class="zs-diagram-title" x="665" y="126" text-anchor="middle">AFFICHEUR</text>
  <text class="zs-diagram-small" x="665" y="150" text-anchor="middle">mode stream</text>
  <rect class="zs-diagram-box" x="590" y="214" width="150" height="56" rx="8" />
  <text class="zs-diagram-text" x="665" y="238" text-anchor="middle">Carte</text>
  <text class="zs-diagram-small" x="665" y="257" text-anchor="middle">option relay</text>
  <path class="zs-diagram-line" d="M200 68 L278 88" marker-end="url(#zs-arrow-relay-fr)" />
  <path class="zs-diagram-line" d="M200 144 L278 116" marker-end="url(#zs-arrow-relay-fr)" />
  <text class="zs-diagram-small" x="240" y="108" text-anchor="middle">DLNA</text>
  <path class="zs-diagram-line" d="M200 234 H278" marker-end="url(#zs-arrow-relay-fr)" />
  <text class="zs-diagram-small" x="239" y="226" text-anchor="middle">E1.31</text>
  <path class="zs-diagram-line" d="M385 138 V188" marker-end="url(#zs-arrow-relay-fr)" />
  <text class="zs-diagram-small" x="393" y="168">E1.31</text>
  <path class="zs-diagram-line" d="M490 214 L588 152" marker-end="url(#zs-arrow-relay-fr)" />
  <text class="zs-diagram-small" x="548" y="208">E1.31</text>
  <path class="zs-diagram-line" d="M490 242 H588" marker-end="url(#zs-arrow-relay-fr)" />
  <text class="zs-diagram-small" x="550" y="234" text-anchor="middle">WebSocket</text>
</svg>

## Le relais

Le relais écoute le port **5568** de Home Assistant. Il trie les paquets par afficheur d’après leur univers, choisit
pour chaque afficheur la source montrée (voir [Plusieurs sources](./priorities)), la renvoie à l’afficheur et la
passe aux cartes.

### Viser le relais

Un émetteur (xLights, pixel-cast…) vise l’adresse de Home Assistant au lieu de celle de l’afficheur, avec le premier
univers de l’afficheur **à l’entrée du relais** : l’option `universe` de l’afficheur dans l’add-on. Chaque
afficheur y a sa plage, sans chevauchement :

| Afficheur | Taille | Univers à l’entrée du relais |
|---|---|---|
| Megazillo | 192 × 64 | 1 à 73 |
| Zillominee | 35 × 25 | 101 à 106 (avec la configuration de l’exemple de l’add-on) |

```bash
pixel-cast --host homeassistant.local --size 192x64 --universe 1 video clip.mp4
```

Le relais renvoie les paquets à l’afficheur avec ses propres univers (l’option `device_universe`) : la Zillominee
reçoit ses paquets à partir de l’univers 1.

### Avec ou sans relais

| | Sans relais | Avec relais |
|---|---|---|
| L’émetteur vise | l’afficheur | Home Assistant |
| L’afficheur | montre le flux | montre le flux |
| La carte | annonce le flux, sans ses images | montre le flux |

Pour que la carte montre le flux, donnez-lui l’adresse du relais, avec le nom de l’afficheur en minuscules :

```yaml
type: custom:zilloscope-card
device: Megazillo
relay: ws://homeassistant.local:8771/ws/megazillo
```

Une page de Home Assistant ouverte en HTTPS refuse une adresse `ws://` : ouvrez alors le tableau de bord par
l’adresse HTTP locale de Home Assistant.

### L’état du relais

L’adresse `http://homeassistant.local:8771/status` montre, pour chaque afficheur, sa plage d’univers, ses sources
(nom, adresse, priorité, celle qui est montrée) et les cartes connectées ; pour le mode paint et les effets live, les
cartes qui les suivent (`paint.watchers`, `live.watchers`) et, pour un effet live, les messages gardés pour une carte
qui arrive (`live.kept`).

Le relais garde les 64 dernières sources de chaque afficheur, et en oublie une après une minute de silence. Il sert
16 cartes par afficheur au plus ; une carte qui ne répond plus (une tablette sortie du Wi-Fi) est retirée au bout
de 45 secondes.

## La diffusion DLNA

Le lecteur réduit le média à la taille de l’afficheur, avec le cadrage de l’option `fit` de l’add-on, et l’envoie
au relais avec la priorité 150. L’afficheur passe au mode `stream`, puis revient à son mode à la fin de la lecture.
Il n’y a pas de son : le haut-parleur d’un afficheur qui en a un est [un autre lecteur](../home-assistant/media-player).

| Média | Lecture |
|---|---|
| une vidéo (un fichier par HTTP, HLS), un flux de caméra | à vitesse réelle, jusqu’à la fin ; pause et déplacement dans une vidéo |
| un GIF animé | en boucle |
| une image | tenue jusqu’à l’arrêt |
| un morceau de musique | sa pochette, le temps du morceau ; sans pochette, une erreur « nothing to show » |

Le lecteur n’ouvre que des adresses `http://` et `https://`, comme Home Assistant et les applications des téléphones
les donnent : toute autre (un fichier de l’add-on, `ftp://`…) est refusée. Il n’envoie ses évènements qu’à
l’adresse qui les a demandés, et garde pour lui la signature des liens de Home Assistant.

### Depuis Home Assistant

Au démarrage de l’add-on, chaque lecteur s’annonce sur le réseau. Home Assistant le découvre : dans **Paramètres →
Appareils et services**, un appareil **DLNA Digital Media Renderer** apparaît pour chaque afficheur. **Ajoutez**-le :
il donne l’entité `media_player.megazillo`.

- **Médias**, dans la barre latérale : choisissez un média (vos fichiers, une caméra…), puis le lecteur **Megazillo**.
- Une automatisation ou un script, avec l’action `media_player.play_media` :

```yaml
action: media_player.play_media
target:
  entity_id: media_player.megazillo
data:
  media_content_id: https://example.com/clip.mp4
  media_content_type: video
```

- La carte du lecteur, dans un tableau de bord : pause, reprise et arrêt (`media_player.media_stop`).

Music Assistant, s’il est installé, crée aussi un lecteur pour chaque afficheur (`media_player.megazillo_2`) : c’est
un doublon, à garder ou à masquer.

### Depuis un téléphone

N’importe quelle application qui sait diffuser vers un lecteur DLNA (on parle aussi de « renderer », de « DMR » ou
de « Lire sur ») voit les afficheurs, sous le nom donné dans l’add-on (**Megazillo**, **Zillominee**). Le téléphone
doit être sur le même réseau que Home Assistant ; rien n’est à régler dans Home Assistant.

Choisissez une photo, une vidéo ou un GIF du téléphone, puis l’afficheur comme destination. L’application garde la
main : pause, déplacement dans la vidéo, arrêt.
