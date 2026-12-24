# Le niveau sonore

La capability `mic` mesure le niveau sonore de la pièce, pour les effets qui réagissent au son.

## Au quotidien

Le niveau sonore sert aux effets ; aucune règle du YAML partagé ne s’en sert. Sur Megazillo, les aiguilles de
`vu_meter` et les barres de lumière de `vu_meter_cassette` le suivent
([les effets de Megazillo](/fr/user/projects/megazillo-effects#les-vumetres)). La carte de Home Assistant les montre
aussi, par le même moyen que tout [effet live](../home-assistant/card#les-effets-live).

Cette capability mesure un niveau, elle n’écoute pas ce qui se dit. Pour parler à l’afficheur, avec le même micro :
[L’assistant vocal](../home-assistant/voice-assistant).

La capability est **présente** tant que son capteur a une valeur. Sans elle, ces effets montrent l’écran `NO MIC`. Dans
le YAML partagé, elle s’active sans option :

```yaml
zilloscope:
  capabilities:
    mic: {}
```

## Le niveau

Le niveau est en **dBFS** : 0 est le plus fort que le micro accepte, plus bas est négatif (vers -70 dans une pièce
calme). Les effets le reçoivent aussi **ramené entre 0 et 1**, entre le calme de la pièce (0) et un bruit fort (1) :
-60 et -20 dBFS par défaut, à mesurer avec l’assistant.

## La liaison

Dans le YAML du matériel, la liaison prend `sensor_id` : n’importe quel capteur en dBFS. Le capteur `sound_level`
d’ESPHome mesure un micro sur une fenêtre de 50 ms ou plus ; 100 ms donne aux effets dix valeurs par seconde. Gardez
ce capteur `internal` et donnez à Home Assistant une copie plus lente :

```yaml
sensor:
  - platform: sound_level
    passive: false               # garde le micro en marche
    measurement_duration: 100ms
    microphone: board_microphone
    rms:
      id: room_sound
      internal: true
  - platform: copy
    source_id: room_sound
    name: Sound Level
    filters:
      - throttle_average: 5s

zilloscope_mic:
  sensor_id: room_sound
```

Sur une carte qui a aussi un haut-parleur (celle de Megazillo : un ES7210 pour les micros, un ES8311 pour le
haut-parleur, sur un même bus I2S), `full_duplex: true` sur le bus `i2s_audio` laisse le micro écouter pendant que le
haut-parleur joue ; tous deux prennent alors la même fréquence et la même taille d’échantillon.

## L’assistant

L’assistant **MIC**, dans l’onglet [Setup](../web/setup) de la page de l’afficheur, mesure le calme et le bruit de
votre pièce, en deux étapes que l’afficheur montre aussi :

1. le silence pendant 5 s : le plancher, la moyenne du niveau ;
2. un bruit fort (frapper dans les mains, parler fort) : le plafond, le niveau le plus fort, au moins 10 dB au-dessus
   du plancher.

L’afficheur les garde ; pour les garder aussi après un effacement de la flash, recopiez dans la liaison la ligne que
donne la page :

```yaml
zilloscope_mic:
  sensor_id: room_sound
  calibration: { floor: -58.5, ceiling: -18.0 }
  setup_state:  # facultatif : d’où vient le réglage (set 2026-12-07, from YAML, not set)
    name: Mic setup
```
