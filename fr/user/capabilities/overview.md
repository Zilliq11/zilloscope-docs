# Les capabilities

Une **capability** est une fonction matérielle facultative d’un afficheur : une horloge sur pile, un capteur de
lumière, un accéléromètre, un détecteur de présence, une carte mémoire, un haut-parleur, un micro. Un afficheur
fonctionne sans aucune ; chacune ajoute quelque chose au quotidien.

| Capability | Page | Ce qu’elle fait au quotidien |
|---|---|---|
| `rtc` | [L’horloge sauvegardée](./rtc) | l’heure juste dès le démarrage, sans attendre le réseau |
| `light` | [La luminosité automatique](./light) | la luminosité suit la lumière de la pièce |
| `motion` | [Inclinaison et tapes](./motion) | des effets qui suivent l’inclinaison ; une tape sur le cadre pour changer d’effet |
| `presence` | [La présence](./presence) | l’écran s’éteint quand personne n’est là, et se rallume au retour |
| `sd` | [La carte mémoire](./sd) | une carte microSD pour les images de la page web |
| `speaker` | [Les sons](./speaker) | un son pour les notifications ; le haut-parleur sert aussi de [lecteur multimédia](../home-assistant/media-player) à Home Assistant |
| `mic` | [Le niveau sonore](./mic) | le niveau sonore de la pièce, pour les effets qui réagissent au son |

## L’activer et la lier

Une capability se met en place à deux endroits.

**Dans le YAML partagé** du projet, la section `zilloscope:` l’active, avec ses options :

```yaml
zilloscope:
  capabilities:
    sd: {}
    motion:
      on_tap: next_effect
```

**Dans le YAML du matériel** de l’afficheur, sa **liaison** dit d’où vient la mesure : un composant ESPHome ordinaire,
celui que le matériel demande (n’importe quel capteur de lumière, n’importe quelle IMU…). Chaque page dit ce que prend
sa liaison.

```yaml
zilloscope_light:
  sensor_id: room_lux
  present:          # facultatif : une entité de diagnostic, allumée tant que la capability est présente
    name: Light sensor present
```

`esphome config` refuse une liaison dont la capability n’est pas activée, et un effet qui exige une capability que
l’afficheur n’active pas.

## Présente ou absente

Une capability activée est **présente** tant que son matériel répond : une heure valide pour `rtc`, une valeur pour
un capteur, une carte insérée pour `sd`. Sinon elle est **absente**, et l’afficheur continue sans elle. L’entité
`present` de sa liaison le dit dans Home Assistant.

Un effet qui exige une capability absente montre à sa place l’écran **NO**, suivi du nom de ce qui manque (`NO
MOTION`, `NO SD CARD`…), qui pulse doucement. Il reprend dès que le matériel revient.

![L’écran NO MOTION de Megazillo : l’effet marbles sans son IMU](/media/megazillo/screens/no-capability.webp)

## Les assistants de mise en place

Chaque capability a un **assistant** dans l’onglet **Setup** de la page de l’afficheur : il vérifie le matériel, et
pour la plupart en tire un réglage, gardé sur l’afficheur. Voir [L’onglet Setup](../web/setup). L’entité facultative
`setup_state` de la liaison dit dans Home Assistant d’où vient le réglage en usage (`set 2026-12-07`, `from YAML`,
`not set`) :

```yaml
zilloscope_motion:
  motion_id: imu
  setup_state:
    name: Motion setup
```

## Quel afficheur a laquelle

| Afficheur | Capabilities |
|---|---|
| Megazillo | `rtc`, `motion`, `sd`, `speaker`, `mic` : tout ce qu’a sa carte (horloge PCF85063, IMU QMI8658, lecteur microSD, son ES8311, micros ES7210) |
| Zillominee | aucune |

Megazillo n’a ni capteur de lumière ni détecteur de présence : `light` et `presence` attendent un capteur ajouté à
une autre carte, ou celui d’un autre appareil.

## Dans le simulateur

La carte **Capabilities** de la page du simulateur a une case par capability que le YAML active, pour la rendre
présente ou absente (elles partent absentes), et de quoi jouer le matériel :

| Capability | Dans la carte |
|---|---|
| `light` | un curseur de lux |
| `presence` | une case « someone there » |
| `motion` | deux angles (**roll**, l’afficheur tourné dans le sens des aiguilles d’une montre ; **lean**, penché en arrière) et un bouton **tap** |
| `mic` | un curseur de niveau sonore, en dBFS |
| `speaker` | une notification qui sonne joue un bref son dans la page (une fois la page cliquée : règle du navigateur) et écrit `sound:` dans le journal du simulateur |
