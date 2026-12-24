# Les sons

La capability `speaker` donne un son aux notifications, par un haut-parleur de l’afficheur.

## Au quotidien

Une notification joue son son en s’affichant, comme une annonce. Le YAML partagé dit quels types sonnent, et quand se
taire :

```yaml
zilloscope:
  capabilities:
    speaker:
      notifications: [warning, alert]               # les types qui sonnent (par défaut : les quatre)
      quiet_hours: { from: "22:00", to: "08:00" }  # aucun son alors (facultatif ; peut passer minuit)
```

Le même haut-parleur sert à Home Assistant pour la musique, les annonces et la synthèse vocale : voir
[Le lecteur multimédia du haut-parleur](../home-assistant/media-player). Sur Megazillo, qui ne joue qu’un son à la
fois, un carillon arrête la musique en cours. Avec un micro en plus, l’afficheur peut aussi devenir
[un assistant vocal](../home-assistant/voice-assistant).

La capability est **présente** une fois son lecteur multimédia dans le firmware.

## Les sons de chaque type

Ce que joue chaque type est propre à l’appareil, dans son YAML du matériel : un fichier intégré au firmware (`file`,
un id des `files:` du lecteur), ou une URL que le lecteur télécharge (le dossier `/local/` de Home Assistant, par
exemple). Un type sans son reste muet. Un son sur la carte mémoire ne se joue pas encore : le lecteur d’ESPHome ne lit
que les fichiers intégrés et les URL.

```yaml
zilloscope_speaker:
  media_player_id: speaker_player   # un lecteur ESPHome à haut-parleur (media_player: platform: speaker)
  sounds:
    alert: { file: sound_alert }
    info: { url: http://homeassistant.local:8123/local/zilloscope/info.flac }
```

## La chaîne de Megazillo

Le YAML du matériel de Megazillo a toute la chaîne : codec, haut-parleur, lecteur, trois carillons courts, l’ampli
coupé quand rien ne joue. Deux leçons tirées de sa carte, à garder pour une autre :

- un ampli allumé au démarrage du lecteur met un instant à s’éveiller : un fichier intégré au firmware démarre
  aussitôt, il doit donc commencer par environ 0,4 s de silence (une URL a d’abord son téléchargement) ;
- avec un codec ES8311, le volume du lecteur va droit dans son registre, où 75 % vaut 0 dB et au-delà un gain
  numérique qui écrête : `volume_min: 0.55` et `volume_max: 0.75` gardent le 0-100 % de Home Assistant entre -26 et
  0 dB.

## L’assistant

L’assistant **SPEAKER**, dans l’onglet [Setup](../web/setup) de la page de l’afficheur, fait essayer le son de chaque
type de notification qui sonne (un bouton chacun, même pendant les heures calmes), et règle au curseur le **volume des
carillons**, les essais suivant le curseur.

Ce volume ne vaut que pour les carillons : le volume du lecteur reste celui de Home Assistant. Il sert quand rien
d’autre ne joue ; un carillon qui arrive pendant une musique sonne au volume de la musique. Sans réglage, les carillons
sonnent au volume d’annonce du lecteur (son `announcement_volume`, sinon son volume).

L’afficheur garde le volume ; pour le garder aussi après un effacement de la flash, recopiez dans la liaison la ligne
que donne la page :

```yaml
zilloscope_speaker:
  media_player_id: speaker_player
  calibration: { volume: 40 }
  setup_state:  # facultatif : d’où vient le réglage (set 2026-12-07, from YAML, not set)
    name: Speaker setup
```
