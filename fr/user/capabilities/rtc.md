# L’horloge sauvegardée

La capability `rtc` donne à l’afficheur une puce d’horloge sur pile, qui garde l’heure même débranché.

## Au quotidien

L’afficheur démarre à l’heure sans le Wi-Fi ni Home Assistant. Quand l’heure de Home Assistant arrive, les scènes
continuent où elles en étaient, et elle est écrite dans la puce.

La capability est **présente** une fois que la puce a donné une heure valide : pas avec un oscillateur arrêté (pas de
pile, ou une pile morte), qu’ESPHome refuse de lire.

## Dans le YAML

Dans le YAML partagé, elle s’active sans option :

```yaml
zilloscope:
  capabilities:
    rtc: {}
```

Dans le YAML du matériel, sa liaison prend `time_id` : une source d’heure ESPHome d’une puce (PCF85063, PCF8563,
DS1307…). La source d’heure est lue au démarrage (`esphome: on_boot:` avec son action `read_time`), et l’heure de Home
Assistant y est écrite à chaque synchronisation (`on_time_sync:` avec son action `write_time`). Extrait du YAML du
matériel de Megazillo :

```yaml
time:
  - platform: pcf85063
    id: rtc_time
    timezone: Europe/Paris
    update_interval: never

zilloscope_rtc:
  time_id: rtc_time
  present:
    name: RTC
```

## L’assistant

L’assistant **RTC**, dans l’onglet [Setup](../web/setup) de la page de l’afficheur, vérifie la puce, sans rien
garder :

- en marche, ou arrêtée (sa pile ?) ;
- son heure, et son écart avec l’heure du système à la dernière lecture (à la seconde près : la puce compte en
  secondes entières) ;
- l’heure du système, avec sa provenance : le réseau, ou la puce.

**Read it again** relit la puce ; si son écart dépasse une seconde, l’heure du système devient la sienne, puis
l’afficheur redemande celle de Home Assistant. **Write the time now** écrit l’heure du réseau dans la puce, ce qui
relance aussi un oscillateur arrêté ; ce bouton est refusé tant que l’heure du système n’est pas celle du réseau
(l’heure de la puce n’est jamais réécrite en elle-même). L’écriture existe pour les puces `pcf85063`, `pcf8563`,
`ds1307`, `bm8563` et `rx8130`.
