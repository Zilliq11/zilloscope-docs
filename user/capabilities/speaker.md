# Sounds

The `speaker` capability gives the notifications a sound, through a speaker of the display.

## Day to day

A notification plays its sound as it shows, as an announcement. The shared YAML says which types sound, and when to
keep quiet:

```yaml
zilloscope:
  capabilities:
    speaker:
      notifications: [warning, alert]               # the types that sound (default: all four)
      quiet_hours: { from: "22:00", to: "08:00" }  # none then (optional; may cross midnight)
```

The same speaker serves Home Assistant for music, announcements and text-to-speech: see
[The speaker's media player](../home-assistant/media-player). On Megazillo, which plays one sound at a time, a chime
stops the music playing. With a microphone as well, the display can also become
[a voice assistant](../home-assistant/voice-assistant).

The capability is **present** once its media player is in the firmware.

## Each type's sound

What each type plays is the device's own, in its hardware YAML: a file built into the firmware (`file`, an id of the
player's `files:`), or a URL the player downloads (Home Assistant's `/local/` folder, say). A type without a sound
stays silent. A sound on the memory card cannot be played yet: ESPHome's player reads only built-in files and URLs.

```yaml
zilloscope_speaker:
  media_player_id: speaker_player   # an ESPHome speaker media player (media_player: platform: speaker)
  sounds:
    alert: { file: sound_alert }
    info: { url: http://homeassistant.local:8123/local/zilloscope/info.flac }
```

## Megazillo's chain

Megazillo's hardware YAML has the whole chain: codec, speaker, media player, three short chimes, the amplifier off
while nothing plays. Two things learned on its board, worth keeping with another one:

- an amplifier switched on as the player starts takes a moment to wake: a file built into the firmware starts at
  once, so it should begin with about 0.4 s of silence (a URL has its download first);
- with an ES8311 codec, the player's volume goes straight to its register, where 75 % is 0 dB and more a digital gain
  that clips: `volume_min: 0.55` and `volume_max: 0.75` keep Home Assistant's 0-100 % between -26 and 0 dB.

## The assistant

The **SPEAKER** assistant, in the [Setup](../web/setup) tab of the display's page, tries the sound of each
notification type that sounds (a button each, even in the quiet hours), and sets the **chimes' volume** with a
slider, the trials following it.

This volume is the chimes' only: the player's volume stays Home Assistant's. It serves when nothing else plays; a chime
that arrives during music sounds at the music's volume. Without a setting, the chimes sound at the player's
announcement volume (its `announcement_volume`, else its volume).

The display keeps the volume; to keep it after an erase of the flash as well, copy the line the page gives into the
binding:

```yaml
zilloscope_speaker:
  media_player_id: speaker_player
  calibration: { volume: 40 }
  setup_state:  # optional: where the setting comes from (set 2026-12-07, from YAML, not set)
    name: Speaker setup
```
