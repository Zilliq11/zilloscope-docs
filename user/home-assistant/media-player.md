# The speaker's media player

A display with a speaker is also a speaker of Home Assistant: it plays music, announcements and text-to-speech.
ESPHome does it all, through the media player of the hardware YAML. On Megazillo, it is
**`media_player.megazillo_speaker`**, there as soon as the device is added to Home Assistant: nothing else to install.
The Zillominee has no speaker.

::: info Not `media_player.megazillo`
That one comes from [the Cast add-on](./cast-addon), over DLNA: it shows images and stays silent, even when the display
has a speaker. See [Relay and DLNA](../streaming/relay-and-dlna).
:::

## Playing music

- **Media**, in the sidebar: choose a song or a radio, then the **Megazillo Speaker** player.
- An automation or a script, with the `media_player.play_media` action:

```yaml
action: media_player.play_media
target:
  entity_id: media_player.megazillo_speaker
data:
  media_content_id: https://example.com/radio.mp3
  media_content_type: music
```

On Megazillo, the player has few controls: play, stop, set the volume, mute. It has **no pause and no next track**.

Home Assistant converts each sound to the format the display asks for. Megazillo's is mono WAV at 16 kHz, made for
voice and chimes: music plays, without its treble.

### Showing the title and the cover

This player only publishes its state and its volume, no title and no cover. To see them on the display, in
[the `media` mode](../customize/modes#media), go through
[Music Assistant](https://www.music-assistant.io/player-support/ha/): its **Home Assistant Media Players** provider
plays on the display's player, and the player Music Assistant creates does carry the title, the artist and the cover.
That is the one to give to the `media` mode.

## Making the display speak

The `tts.speak` action reads a text aloud:

```yaml
action: tts.speak
target:
  entity_id: tts.piper   # your text-to-speech
data:
  media_player_entity_id: media_player.megazillo_speaker
  message: "The laundry is done."
```

A sound file plays as an announcement with `announce: true`:

```yaml
action: media_player.play_media
target:
  entity_id: media_player.megazillo_speaker
data:
  media_content_id: media-source://media_source/local/ding.mp3
  media_content_type: music
  announce: true
```

### A text on the screen and a voice

A notification and a sentence go out together. Take a notification type that does not sound (`info` or `text` on
Megazillo): a chime and the voice would cut each other off.

```yaml
alias: The laundry is done
triggers:
  - trigger: numeric_state
    entity_id: sensor.washing_machine_power
    below: 5
    for: "00:03:00"
conditions:
  - condition: time   # no voice at night
    after: "08:00:00"
    before: "22:00:00"
actions:
  - action: esphome.megazillo_notify
    data:
      type: 0
      content: "WASH DONE"
  - action: tts.speak
    target:
      entity_id: tts.piper
    data:
      media_player_entity_id: media_player.megazillo_speaker
      message: "The laundry is done."
```

The [quiet hours](../capabilities/speaker#day-to-day) only silence the notifications' chimes. An announcement, a
sentence or music plays at any hour: it is up to the automation to avoid it, as here.

## When two sounds meet

Megazillo plays **one sound at a time**: the last to arrive replaces the one that was playing.

| What plays | What arrives | What you hear |
|---|---|---|
| music | a chime, an announcement, a sentence | the music stops and **does not resume** |
| an announcement or a sentence | a chime | the announcement is cut off, the chime sounds |

For music that ducks during an announcement and comes back after, the hardware YAML must give the player two pipelines
(`media_pipeline` and `announcement_pipeline`), joined by a mixer: see
[ESPHome's speaker media player](https://esphome.io/components/media_player/speaker/). Megazillo's has only one.

## The volume

The player's volume is set in Home Assistant, on its card or by an action. The display keeps it after a restart:

```yaml
action: media_player.volume_set
target:
  entity_id: media_player.megazillo_speaker
data:
  volume_level: 0.5
```

The notifications' chimes can have their own: see [the SPEAKER assistant](../capabilities/speaker#the-assistant).

## Going further

- [Sounds](../capabilities/speaker): the notifications' chimes, and the hardware;
- [The voice assistant](./voice-assistant): speaking to the display, and hearing it answer;
- [Relay and DLNA](../streaming/relay-and-dlna): casting a video or an image.
