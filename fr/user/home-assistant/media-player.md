# Le lecteur multimédia du haut-parleur

Un afficheur qui a un haut-parleur est aussi une enceinte de Home Assistant : il joue de la musique, des annonces et
la synthèse vocale. ESPHome fait tout, par le lecteur multimédia du YAML du matériel. Sur Megazillo, c’est
**`media_player.megazillo_speaker`**, présent dès que l’appareil est ajouté à Home Assistant : rien d’autre à
installer. La Zillominee n’a pas de haut-parleur.

::: info Pas `media_player.megazillo`
Celui-là vient de [l’add-on Cast](./cast-addon), en DLNA : il montre des images et reste muet, même si l’afficheur a un
haut-parleur. Voir [Relais et DLNA](../streaming/relay-and-dlna).
:::

## Jouer de la musique

- **Médias**, dans la barre latérale : choisissez un morceau ou une radio, puis le lecteur **Megazillo Speaker**.
- Une automatisation ou un script, avec l’action `media_player.play_media` :

```yaml
action: media_player.play_media
target:
  entity_id: media_player.megazillo_speaker
data:
  media_content_id: https://example.com/radio.mp3
  media_content_type: music
```

Sur Megazillo, le lecteur se commande simplement : jouer, arrêter, régler le volume, couper le son. Il n’a **ni pause
ni morceau suivant**.

Home Assistant convertit chaque son au format que demande l’afficheur. Celui de Megazillo est du WAV mono à 16 kHz,
fait pour la voix et les carillons : une musique passe, sans ses aigus.

### Voir le titre et la pochette

Ce lecteur ne publie que son état et son volume, sans titre ni pochette. Pour les voir sur l’afficheur, dans
[le mode `media`](../customize/modes#les-medias), passez par
[Music Assistant](https://www.music-assistant.io/player-support/ha/) : son fournisseur **Home Assistant Media Players**
joue sur le lecteur de l’afficheur, et le lecteur que Music Assistant crée porte, lui, le titre, l’artiste et la
pochette. C’est celui-là qu’il faut donner au mode `media`.

## Faire parler l’afficheur

L’action `tts.speak` lit un texte à voix haute :

```yaml
action: tts.speak
target:
  entity_id: tts.piper   # votre synthèse vocale
data:
  media_player_entity_id: media_player.megazillo_speaker
  message: "Le linge est prêt."
```

Un fichier son se joue comme une annonce avec `announce: true` :

```yaml
action: media_player.play_media
target:
  entity_id: media_player.megazillo_speaker
data:
  media_content_id: media-source://media_source/local/dring.mp3
  media_content_type: music
  announce: true
```

### Un texte à l’écran et une voix

Une notification et une phrase partent ensemble. Prenez un type de notification qui ne sonne pas (`info` ou `text` sur
Megazillo) : un carillon et la voix se couperaient l’un l’autre.

```yaml
alias: Le linge est prêt
triggers:
  - trigger: numeric_state
    entity_id: sensor.washing_machine_power
    below: 5
    for: "00:03:00"
conditions:
  - condition: time   # pas de voix la nuit
    after: "08:00:00"
    before: "22:00:00"
actions:
  - action: esphome.megazillo_notify
    data:
      type: 0
      content: "LINGE PRET"
  - action: tts.speak
    target:
      entity_id: tts.piper
    data:
      media_player_entity_id: media_player.megazillo_speaker
      message: "Le linge est prêt."
```

Les [heures calmes](../capabilities/speaker#au-quotidien) ne font taire que les carillons des notifications. Une
annonce, une phrase ou une musique jouent à toute heure : c’est à l’automatisation de l’éviter, comme ici.

## Quand deux sons se rencontrent

Megazillo ne joue **qu’un son à la fois** : le dernier arrivé remplace celui qui jouait.

| Ce qui joue | Ce qui arrive | Ce qu’on entend |
|---|---|---|
| une musique | un carillon, une annonce, une phrase | la musique s’arrête et **ne reprend pas** |
| une annonce ou une phrase | un carillon | l’annonce est coupée, le carillon sonne |

Pour une musique qui baisse le temps d’une annonce puis remonte, le YAML du matériel doit donner au lecteur deux voies
(`media_pipeline` et `announcement_pipeline`), réunies par un mélangeur : voir
[le lecteur à haut-parleur d’ESPHome](https://esphome.io/components/media_player/speaker/). Celui de Megazillo n’en a
qu’une.

## Le volume

Le volume du lecteur se règle dans Home Assistant, sur sa carte ou par une action. L’afficheur le garde après un
redémarrage :

```yaml
action: media_player.volume_set
target:
  entity_id: media_player.megazillo_speaker
data:
  volume_level: 0.5
```

Les carillons des notifications peuvent avoir le leur : voir [l’assistant SPEAKER](../capabilities/speaker#l-assistant).

## Pour aller plus loin

- [Les sons](../capabilities/speaker) : les carillons des notifications, et le matériel ;
- [L’assistant vocal](./voice-assistant) : parler à l’afficheur, et l’entendre répondre ;
- [Relais et DLNA](../streaming/relay-and-dlna) : diffuser une vidéo ou une image.
