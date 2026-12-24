# L’assistant vocal

Un afficheur qui a un micro et un haut-parleur peut devenir un satellite vocal de Home Assistant. Vous dites
« Okay Nabu », puis votre demande ; Home Assistant l’exécute, et l’afficheur répond à voix haute.

::: warning À ajouter à votre firmware
Le firmware de Megazillo a le micro et le haut-parleur, mais **pas l’assistant vocal**. Cette page donne le YAML à
ajouter, avec les composants ordinaires d’ESPHome. Il est validé et compilé, mais pas encore essayé sur un afficheur.
La Zillominee n’a ni micro ni haut-parleur.
:::

## Comment ça marche

<svg class="zs-diagram" viewBox="0 0 760 250" role="img" aria-label="L’afficheur entend le mot d’activation, seul. Il envoie ensuite la demande à Home Assistant, qui la transcrit, la comprend, agit et prépare la réponse ; l’afficheur la joue par son haut-parleur.">
  <defs>
    <marker id="zs-arrow-va-fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="zs-diagram-head" d="M0 0 L10 5 L0 10 z" />
    </marker>
  </defs>
  <rect class="zs-diagram-frame" x="20" y="20" width="250" height="210" rx="12" />
  <text class="zs-diagram-title" x="40" y="48">AFFICHEUR</text>
  <rect class="zs-diagram-box zs-diagram-lit" x="40" y="66" width="210" height="62" rx="6" />
  <text class="zs-diagram-text" x="145" y="92" text-anchor="middle">Micro</text>
  <text class="zs-diagram-small" x="145" y="113" text-anchor="middle">attend « Okay Nabu »</text>
  <rect class="zs-diagram-box" x="40" y="148" width="210" height="62" rx="6" />
  <text class="zs-diagram-text" x="145" y="174" text-anchor="middle">Haut-parleur</text>
  <text class="zs-diagram-small" x="145" y="195" text-anchor="middle">dit la réponse</text>
  <rect class="zs-diagram-frame" x="420" y="20" width="320" height="210" rx="12" />
  <text class="zs-diagram-title" x="440" y="48">HOME ASSISTANT</text>
  <rect class="zs-diagram-box" x="440" y="66" width="280" height="38" rx="6" />
  <text class="zs-diagram-text" x="580" y="90" text-anchor="middle">Voix → texte</text>
  <rect class="zs-diagram-box" x="440" y="119" width="280" height="38" rx="6" />
  <text class="zs-diagram-text" x="580" y="143" text-anchor="middle">Agent : comprend et agit</text>
  <rect class="zs-diagram-box" x="440" y="172" width="280" height="38" rx="6" />
  <text class="zs-diagram-text" x="580" y="196" text-anchor="middle">Texte → voix</text>
  <path class="zs-diagram-line" d="M250 85 H438" marker-end="url(#zs-arrow-va-fr)" />
  <text class="zs-diagram-small" x="345" y="76" text-anchor="middle">la demande</text>
  <path class="zs-diagram-line" d="M580 104 V117" marker-end="url(#zs-arrow-va-fr)" />
  <path class="zs-diagram-line" d="M580 157 V170" marker-end="url(#zs-arrow-va-fr)" />
  <path class="zs-diagram-line" d="M440 191 H252" marker-end="url(#zs-arrow-va-fr)" />
  <text class="zs-diagram-small" x="345" y="182" text-anchor="middle">la réponse</text>
</svg>

Le mot d’activation est reconnu **sur l’afficheur**. Rien ne part vers Home Assistant avant lui ; ensuite, l’afficheur
envoie ce que le micro entend jusqu’à la fin de votre phrase. Où va cette phrase dépend de votre assistant : tout peut
rester chez vous, ou passer par un service en ligne.

## Ce qu’il faut

- **Un afficheur** avec un micro et un haut-parleur, comme Megazillo.
- **Un assistant** dans Home Assistant, dans **Paramètres → Assistants vocaux** : une reconnaissance vocale, un agent
  de conversation et une synthèse vocale. Le [guide de Home Assistant](https://www.home-assistant.io/voice_control/)
  décrit les deux voies, chez soi ou en ligne.

Essayez d’abord cet assistant depuis un téléphone ou un navigateur : l’afficheur n’est qu’un micro et une enceinte de
plus.

## Le YAML

Pour Megazillo, créez `megazillo-voice.yaml` à côté de `megazillo-waveshare.yaml`, qu’il reprend en entier :

```yaml
packages:
  device: !include megazillo-waveshare.yaml

micro_wake_word:
  id: wake_word_detector
  microphone: board_microphone
  task_stack_in_psram: true
  # écoute encore pendant la réponse, pour la couper
  stop_after_detection: false
  # écarte les bruits qui ne sont pas une voix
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
  # « mets un minuteur de dix minutes »
  on_timer_finished:
    - media_player.speaker.play_on_device_media_file:
        media_file: sound_alert
        announcement: true

button:
  - platform: template
    name: Talk  # parler sans le mot d’activation
    on_press:
      - voice_assistant.start
```

`board_microphone`, `speaker_player` et `sound_alert` sont les noms du YAML de Megazillo ; pour une autre carte,
mettez ceux du sien. Puis [mettez l’afficheur à jour](../firmware/update) avec ce fichier à la place de l’autre :

```bash
~/esphome/bin/esphome run projects/megazillo/esphome/devices/megazillo-voice.yaml --device megazillo.local
```

Pour revenir en arrière, refaites-le avec `megazillo-waveshare.yaml`.

D’autres mots d’activation existent, dans
[la liste d’ESPHome](https://github.com/esphome/micro-wake-word-models) : ajoutez-les sous `models`, et choisissez
ensuite dans Home Assistant. Ils se prononcent à l’anglaise.

## Dans Home Assistant

L’appareil **Megazillo** gagne ces entités :

| Entité | Rôle |
|---|---|
| **Satellite Assist** (`assist_satellite.…`) | ce que fait le satellite : `idle`, `listening`, `processing`, `responding` |
| **Assistant** | l’assistant qui répond, si vous en avez plusieurs |
| **Détection de fin de la parole** | le silence qui termine votre phrase, plus ou moins long |
| **Mot d’activation** | celui qu’attend l’afficheur, ou aucun |
| **Talk** | le bouton du YAML : l’afficheur écoute tout de suite |

Home Assistant nomme les quatre premières dans sa langue : l’identifiant du satellite est
`assist_satellite.megazillo_satellite_assist` en français, `assist_satellite.megazillo_assist_satellite` en anglais.

## Au quotidien

- Dites « Okay Nabu », puis votre demande : « allume le salon », « quel temps fera-t-il demain ? ».
- Redites « Okay Nabu » pendant la réponse pour la couper.
- Dites « mets un minuteur de dix minutes » : à la fin, l’afficheur joue le son des alertes.

La réponse passe par [le lecteur multimédia](./media-player) : elle en a le volume, et elle arrête la musique en cours
([un seul son à la fois](./media-player#quand-deux-sons-se-rencontrent)). Les heures calmes ne la font pas taire.

### Voir que l’afficheur écoute

Le firmware ne montre rien à l’écran pendant l’échange. Une automatisation peut s’en charger : ici, les aiguilles de
`vu_meter` suivent votre voix, puis l’horloge revient.

```yaml
alias: Megazillo écoute
triggers:
  - trigger: state
    entity_id: assist_satellite.megazillo_satellite_assist
    to: listening
    id: listening
  - trigger: state
    entity_id: assist_satellite.megazillo_satellite_assist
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

![L’effet vu_meter de Megazillo](/media/megazillo/effects/vu-meter.webp)

### Laisser l’afficheur parler le premier

Un satellite peut aussi prendre la parole. Chaque action joue d’abord un petit son, que `preannounce: false` enlève :

| Action | Ce qu’elle fait |
|---|---|
| `assist_satellite.announce` | dit un message |
| `assist_satellite.start_conversation` | dit un message, puis écoute votre demande ; il faut un agent qui sait converser |
| `assist_satellite.ask_question` | pose une question et rend la réponse à l’automatisation, parmi celles que vous prévoyez |

```yaml
action: assist_satellite.announce
target:
  entity_id: assist_satellite.megazillo_satellite_assist
data:
  message: "Le repas est servi."
```

## Pour aller plus loin

- [Le lecteur multimédia du haut-parleur](./media-player) : musique, annonces et volume ;
- [Le niveau sonore](../capabilities/mic) : le même micro, pour les effets ;
- [L’assistant vocal d’ESPHome](https://esphome.io/components/voice_assistant/) et
  [le mot d’activation](https://esphome.io/components/micro_wake_word/) : toutes leurs options.
