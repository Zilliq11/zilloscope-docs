# Les effets

Les effets du mode `effects` se choisissent dans le YAML partagé du projet, sous `zilloscope_effects:` : quels
effets, sous quel nom, dans quel ordre, avec quelles options.

```yaml
zilloscope_effects:
  - fire: { name: fire }
  - aurora: { name: aurora }
  - plasma: { name: plasma }
  - fire: { name: fire_coarse, block: 4 }
```

Chaque ligne est un **type** d’effet (`fire`, `aurora`…), suivi de son nom et de ses options.

| Réglage | Rôle |
|---|---|
| l’ordre de la liste | l’ordre de `next_effect` et `previous_effect` |
| `name` | le nom de l’effet dans Home Assistant (`start_effect`, entité **Current Display Effect**) ; minuscules, chiffres et `_`, 24 caractères au plus |
| un même type plusieurs fois | autant d’effets, chacun avec son nom et ses options : `fire`, `fire_fine`, `fire_coarse` |

Le nom sert aussi de graine au hasard de l’effet : un effet renommé dessine d’autres flocons, d’autres étoiles.
L’afficheur ne compile que les effets de sa liste : un effet retiré libère de la place en mémoire.

## Les types et leurs options

Chaque projet a ses types d’effets, dessinés pour sa taille, avec leurs options. Une page par projet les décrit,
avec l’image de chaque effet :

| Afficheur | Ses effets | Les options de ses types |
|---|---|---|
| Megazillo | [les effets](../projects/megazillo-effects) | [les options](../projects/megazillo-effects#les-options-des-types) |
| Zillominee | [les effets](../projects/zillominee-effects) | [les options](../projects/zillominee-effects#les-options-des-types) |

Presque tous ont l’option `speed`, qui règle l’allure de tout l’effet : `1` par défaut, `2` pour aller deux fois plus
vite, `0.5` deux fois moins vite. Les exceptions sont dites dans les options du projet.

Un type d’un projet ne sert pas sur un autre : ESPHome refuse un effet dessiné pour une autre taille. Créer un
nouveau type d’effet relève du guide développeur : voir [Un effet, pas à pas](/fr/dev/custom/component-effect).
