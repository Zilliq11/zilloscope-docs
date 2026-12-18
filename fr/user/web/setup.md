# L’onglet Setup

Le matériel en option d’un afficheur (horloge sauvegardée, capteur de lumière, accéléromètre, présence, carte
mémoire, micro, haut-parleur : voir [Les capabilities](../capabilities/overview)) se met en place depuis l’onglet
**Setup** de sa page : un **assistant** de quelques étapes mesure, vous demande d’agir, puis garde le réglage sur
l’afficheur. L’onglet n’est là que si l’afficheur a au moins une capability qui a un assistant.

Une adresse qui finit par `#setup` l’ouvre directement : `http://megazillo.local/#setup`.

![L’onglet Setup de la page de Megazillo : une carte par assistant, avec son état et le bouton Start](/media/web/setup-dark.webp){.zs-dark}
![L’onglet Setup de la page de Megazillo : une carte par assistant, avec son état et le bouton Start](/media/web/setup-light.webp){.zs-light}

## Les cartes

Une carte par assistant, à son nom en capitales. Elle dit d’où vient le réglage en usage :

| État | Ce qu’il veut dire |
|---|---|
| `set 2026-12-07` | un réglage fait par l’assistant ce jour-là, gardé sur l’afficheur (`set` seul quand l’afficheur n’avait pas encore l’heure) |
| `from YAML` | rien de gardé : les valeurs de `calibration:` du YAML de l’afficheur |
| `not set` | rien de gardé, et rien dans le YAML : les valeurs par défaut |
| `a check, nothing kept` | un assistant qui vérifie seulement, sans rien garder |

**Start** lance l’assistant ; **Reset** oublie le réglage gardé, et l’afficheur revient aux valeurs du YAML. Le même
état est publié dans Home Assistant par l’entité de diagnostic `setup_state` de la capability.

## Dérouler un assistant

![Un assistant en cours : l’étape, son instruction, les mesures en direct, Cancel et Next](/media/web/setup-run-dark.webp){.zs-dark}
![Un assistant en cours : l’étape, son instruction, les mesures en direct, Cancel et Next](/media/web/setup-run-light.webp){.zs-light}

Pendant l’assistant, la carte du haut montre l’étape (`MOTION, STEP 1 / 3`), son instruction, les mesures en direct
et, selon l’étape, des boutons ou des curseurs. L’afficheur montre lui aussi le nom de l’assistant, l’instruction et
une barre des étapes en bas ; son mode continue dessous.

- **Next** passe à l’étape suivante, une fois sa condition remplie (rester immobile assez longtemps, taper trois
  fois…) ; d’ici là, la page dit `waiting for the step's condition`.
- Après la dernière étape, **Apply** garde le réglage (**Done** pour un assistant qui vérifie seulement).
- **Cancel** arrête sans rien changer : l’afficheur reprend le réglage d’avant.

Un seul assistant à la fois, et seulement quand l’afficheur montre ses modes (pas pendant une notification ni une
mise à jour). Toutes les pages ouvertes sur l’afficheur suivent le même assistant.

## Les assistants

| Assistant | Ce qu’il fait | Ce qu’il garde |
|---|---|---|
| **RTC** | compare l’heure de la puce d’horloge à celle du système, et montre leur écart | rien : une vérification |
| **LIGHT** | à la lumière de la pièce, vous réglez la luminosité qui vous plaît ; à refaire à d’autres moments de la journée | les points de la courbe lumière → luminosité |
| **MOTION** | debout et immobile, penché un peu à droite, reposé, puis trois tapes sur le cadre | le sens de l’afficheur, et la force d’une tape |
| **PRESENCE** | sortez de la pièce, revenez : l’assistant dit quand il a vu les deux | le délai après lequel l’écran s’éteint sans personne |
| **SD** | vérifie la carte mémoire : présente, son système de fichiers, sa taille, la place libre, un fichier témoin | rien : une vérification |
| **MIC** | le silence (5 s), puis un bruit fort : des mains, une voix | le niveau du silence et celui du bruit fort, en dBFS |
| **SPEAKER** | essayez les sons, réglez leur volume | le volume des carillons |

Chaque capability a sa page, qui détaille son assistant : voir [Les capabilities](../capabilities/overview).

## Garder le réglage dans le YAML

Le réglage gardé vit dans la mémoire de l’afficheur : un effacement complet de la flash le perd. Pour le garder
quand même, la carte d’un assistant qui garde quelque chose donne la ligne à recopier dans la liaison de la
capability, dans le YAML du matériel de l’afficheur :

```yaml
zilloscope_mic:
  calibration: { floor: -58.5, ceiling: -18.0 }
```

Ces valeurs servent tant qu’aucun réglage n’est gardé ; l’état devient alors `from YAML`.
