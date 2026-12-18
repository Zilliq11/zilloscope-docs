# Inclinaison et tapes

La capability `motion` donne à l’afficheur une IMU (un accéléromètre) : des effets qui suivent son inclinaison, et
une tape sur le cadre pour changer d’effet.

## Au quotidien

Les billes de l’effet `marbles` de Megazillo roulent quand on penche l’afficheur. Un coup sur le cadre est une
**tape**, et le YAML partagé dit ce qu’elle fait :

```yaml
zilloscope:
  capabilities:
    motion:
      on_tap: next_effect   # dans le mode effects (facultatif : sans lui, une tape ne fait rien)
```

Un effet qui se sert de la capability motion (`marbles`) prend les tapes pour lui : tant qu’il tourne, `on_tap`
attend un autre effet.

La capability est **présente** tant que son IMU donne des mesures. Sans elle, `marbles` montre l’écran `NO MOTION`.

## Les axes

Les axes de l’afficheur sont ceux d’un téléphone : x vers la droite de l’image, y vers son haut, z hors de l’image
vers celui qui la regarde. La mesure est celle de l’accéléromètre : (0, 1, 0) pour un afficheur debout, (0, 0, 1) pour
un afficheur posé à plat, face en haut.

## La liaison

Dans le YAML du matériel, la liaison prend `motion_id`, le composant motion d’ESPHome (QMI8658, BMI270, LSM6DS…).
Extrait du YAML du matériel de Megazillo :

```yaml
motion:
  - platform: qmi8658
    id: imu
    address: 0x6B
    update_interval: 33ms

zilloscope_motion:
  motion_id: imu
  tap_threshold: 0.5g
  speaker_id: board_speaker
  present:
    name: IMU
```

- L’`axis_map` du composant motion ramène les axes de l’IMU à ceux de l’afficheur, d’après la place de la carte
  derrière les dalles.
- Son `update_interval` règle la fréquence de lecture de l’IMU ; une tape n’est vue que si une mesure tombe dedans :
  le garder à un pas d’affichage (33 ms) ou presque.
- `tap_threshold` est la secousse qui fait une tape (0,5 g par défaut), un écart à la gravité moyenne. Montez-le si
  l’afficheur change d’effet tout seul (une porte qui claque, des pas), baissez-le si un coup n’est pas vu.
- `speaker_id` (facultatif) désigne le haut-parleur de l’afficheur : tant qu’il joue, et 300 ms après, aucune tape
  n’est comptée. Un haut-parleur dans le même cadre le secoue aussi fort qu’un coup : sans cette option, une annonce
  change l’effet.

## L’assistant

Plus simple : l’assistant **MOTION**, dans l’onglet [Setup](../web/setup) de la page de l’afficheur. Il règle tout
d’un coup, en quatre étapes que l’afficheur montre aussi :

1. l’afficheur droit et immobile pendant 2 s : la petite pente du meuble devient le zéro ;
2. l’afficheur penché un peu vers la droite, immobile : le sens de son axe x (une pente de moins de 5° ne compte pas) ;
3. l’afficheur reposé et immobile pendant 1 s, puis **Next** : le reposer le secoue comme des tapes, aucune n’est donc
   comptée avant ;
4. trois tapes sur le cadre : le seuil, à mi-chemin entre le bruit au repos et la plus faible des tapes (une petite
   secousse sous 40 % de la plus forte tape n’en est pas une).

Il en tire une rotation, qui corrige une carte montée de travers ou à l’envers, par-dessus l’`axis_map`, et le seuil
des tapes, qui remplace `tap_threshold`. L’afficheur les garde ; pour les garder aussi après un effacement de la
flash, recopiez dans la liaison la ligne que donne la page :

```yaml
zilloscope_motion:
  motion_id: imu
  calibration: { rotation: "0.99985,-0.01745,0.00000,0.01745,0.99985,0.00000,0.00000,0.00000,1.00000", tap_threshold: 0.31 }
  setup_state:  # facultatif : d’où vient le réglage (set 2026-12-07, from YAML, not set)
    name: Motion setup
```
