# The voice assistant

A display with a microphone and a speaker can become a voice satellite of Home Assistant. You say "Okay Nabu", then
your request; Home Assistant carries it out, and the display answers aloud.

::: warning To add to your firmware
Megazillo's firmware has the microphone and the speaker, but **not the voice assistant**. This page gives the YAML to
add, with ESPHome's ordinary components. It is validated and compiled, but not tried on a display yet. The Zillominee
has neither microphone nor speaker.
:::

## How it works

<svg class="zs-diagram" viewBox="0 0 760 250" role="img" aria-label="The display hears the wake word, on its own. It then sends the request to Home Assistant, which transcribes it, understands it, acts and prepares the answer; the display plays it through its speaker.">
  <defs>
    <marker id="zs-arrow-va-en" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="zs-diagram-head" d="M0 0 L10 5 L0 10 z" />
    </marker>
  </defs>
  <rect class="zs-diagram-frame" x="20" y="20" width="250" height="210" rx="12" />
  <text class="zs-diagram-title" x="40" y="48">DISPLAY</text>
  <rect class="zs-diagram-box zs-diagram-lit" x="40" y="66" width="210" height="62" rx="6" />
  <text class="zs-diagram-text" x="145" y="92" text-anchor="middle">Microphone</text>
  <text class="zs-diagram-small" x="145" y="113" text-anchor="middle">waits for “Okay Nabu”</text>
  <rect class="zs-diagram-box" x="40" y="148" width="210" height="62" rx="6" />
  <text class="zs-diagram-text" x="145" y="174" text-anchor="middle">Speaker</text>
  <text class="zs-diagram-small" x="145" y="195" text-anchor="middle">says the answer</text>
  <rect class="zs-diagram-frame" x="420" y="20" width="320" height="210" rx="12" />
  <text class="zs-diagram-title" x="440" y="48">HOME ASSISTANT</text>
  <rect class="zs-diagram-box" x="440" y="66" width="280" height="38" rx="6" />
  <text class="zs-diagram-text" x="580" y="90" text-anchor="middle">Speech → text</text>
  <rect class="zs-diagram-box" x="440" y="119" width="280" height="38" rx="6" />
  <text class="zs-diagram-text" x="580" y="143" text-anchor="middle">Agent: understands and acts</text>
  <rect class="zs-diagram-box" x="440" y="172" width="280" height="38" rx="6" />
  <text class="zs-diagram-text" x="580" y="196" text-anchor="middle">Text → speech</text>
  <path class="zs-diagram-line" d="M250 85 H438" marker-end="url(#zs-arrow-va-en)" />
  <text class="zs-diagram-small" x="345" y="76" text-anchor="middle">the request</text>
  <path class="zs-diagram-line" d="M580 104 V117" marker-end="url(#zs-arrow-va-en)" />
  <path class="zs-diagram-line" d="M580 157 V170" marker-end="url(#zs-arrow-va-en)" />
  <path class="zs-diagram-line" d="M440 191 H252" marker-end="url(#zs-arrow-va-en)" />
  <text class="zs-diagram-small" x="345" y="182" text-anchor="middle">the answer</text>
</svg>

The wake word is recognised **on the display**. Nothing goes to Home Assistant before it; after it, the display sends
what the microphone hears until the end of your sentence. Where that sentence goes depends on your assistant:
everything can stay at home, or go through an online service.

## What you need

- **A display** with a microphone and a speaker, such as Megazillo.
- **An assistant** in Home Assistant, under **Settings → Voice assistants**: speech-to-text, a conversation agent and
  text-to-speech. [Home Assistant's guide](https://www.home-assistant.io/voice_control/) describes both ways, at home
  or online.

Try this assistant from a phone or a browser first: the display is only one more microphone and speaker.

## The YAML

For Megazillo, create `megazillo-voice.yaml` next to `megazillo-waveshare.yaml`, which it includes whole:

```yaml
packages:
  device: !include megazillo-waveshare.yaml

micro_wake_word:
  id: wake_word_detector
  microphone: board_microphone
  task_stack_in_psram: true
  # still listens during the answer, to cut it off
  stop_after_detection: false
  # rejects the noises that are not a voice
  vad:
  models:
    - model: okay_nabu
  on_wake_word_detected:
    - if:
        condition: voice_assistant.is_running
        then:
          - voice_assistant.stop
        else:
          - voice_assistant.start:
              wake_word: !lambda return wake_word;

voice_assistant:
  microphone: board_microphone
  media_player: speaker_player
  micro_wake_word: wake_word_detector
  on_client_connected:
    - micro_wake_word.start
  on_client_disconnected:
    - micro_wake_word.stop
  # "set a timer for ten minutes"
  on_timer_finished:
    - media_player.speaker.play_on_device_media_file:
        media_file: sound_alert
        announcement: true

button:
  - platform: template
    name: Talk  # speak without the wake word
    on_press:
      - voice_assistant.start
```

`board_microphone`, `speaker_player` and `sound_alert` are the names of Megazillo's YAML; for another board, use those
of its own. Then [update the display](../firmware/update) with this file instead of the other:

```bash
~/esphome/bin/esphome run projects/megazillo/esphome/devices/megazillo-voice.yaml --device megazillo.local
```

To go back, do it again with `megazillo-waveshare.yaml`.

Other wake words exist, in [ESPHome's list](https://github.com/esphome/micro-wake-word-models): add them under
`models`, then choose in Home Assistant. They are pronounced the English way.

## In Home Assistant

The **Megazillo** device gains these entities:

| Entity | Role |
|---|---|
| **Assist satellite** (`assist_satellite.…`) | what the satellite is doing: `idle`, `listening`, `processing`, `responding` |
| **Assistant** | the assistant that answers, if you have several |
| **Finished speaking detection** | the silence that ends your sentence, longer or shorter |
| **Wake word** | the one the display waits for, or none |
| **Talk** | the YAML's button: the display listens at once |

Home Assistant names the first four in its own language: the satellite's identifier is
`assist_satellite.megazillo_assist_satellite` in English, `assist_satellite.megazillo_satellite_assist` in French.

## Day to day

- Say "Okay Nabu", then your request: "turn on the living room", "what will the weather be tomorrow?".
- Say "Okay Nabu" again during the answer to cut it off.
- Say "set a timer for ten minutes": at the end, the display plays the alerts' sound.

The answer goes through [the media player](./media-player): it has its volume, and it stops the music playing
([one sound at a time](./media-player#when-two-sounds-meet)). The quiet hours do not silence it.

### Seeing that the display listens

The firmware shows nothing on the screen during the exchange. An automation can do it: here, the needles of `vu_meter`
follow your voice, then the clock comes back.

```yaml
alias: Megazillo listens
triggers:
  - trigger: state
    entity_id: assist_satellite.megazillo_assist_satellite
    to: listening
    id: listening
  - trigger: state
    entity_id: assist_satellite.megazillo_assist_satellite
    to: idle
    id: idle
actions:
  - if:
      - condition: trigger
        id: listening
    then:
      - action: esphome.megazillo_start_effect
        data:
          name: vu_meter
    else:
      - action: esphome.megazillo_mode
        data:
          name: clock
```

![Megazillo's vu_meter effect](/media/megazillo/effects/vu-meter.webp)

### Letting the display speak first

A satellite can also start talking. Each action first plays a short sound, which `preannounce: false` removes:

| Action | What it does |
|---|---|
| `assist_satellite.announce` | says a message |
| `assist_satellite.start_conversation` | says a message, then listens to your request; it needs an agent that can hold a conversation |
| `assist_satellite.ask_question` | asks a question and returns the answer to the automation, among those you provide for |

```yaml
action: assist_satellite.announce
target:
  entity_id: assist_satellite.megazillo_assist_satellite
data:
  message: "Dinner is ready."
```

## Going further

- [The speaker's media player](./media-player): music, announcements and volume;
- [Sound level](../capabilities/mic): the same microphone, for the effects;
- [ESPHome's voice assistant](https://esphome.io/components/voice_assistant/) and
  [its wake word](https://esphome.io/components/micro_wake_word/): all their options.
