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

## Les types de Megazillo

| Type | Options |
|---|---|
| `fire` | `block` : la taille des cellules du feu, `1`, `2` (par défaut) ou `4` pixels ; `speed` : de `0.25` à `2` (`1` par défaut ; un feu plus rapide calcule plus de pas par image) |
| `plasma` | `style` : `megazillo` (le plasma propre à Megazillo, par défaut), `lava` (une lampe à lave dans une grande cuve) ou `neon` (les lignes de niveau d’un plasma, en néon) ; `speed` : le rythme de l’animation, de `0.25` à `4` (`1` par défaut) |
| `warp` | `hud` : le HUD de Megazillo, `true` par défaut ; `tunnel` : des anneaux qui défilent pendant le saut ; `colors` : des traînées arc-en-ciel pendant le saut (elles se combinent librement) ; `speed` : de `0.25` à `4` (`1` par défaut) |
| `sunset` | `cycle` : le soleil se couche et se relève en 90 s, `false` par défaut ; `background` : `mountains` (par défaut) ou `city` ; `foreground` : `grid` (par défaut) ou `sea` (elles se combinent librement) ; `speed` : de `0.25` à `4` (`1` par défaut) |
| `matrix` | `style` : `megazillo` (la pluie de glyphes de Megazillo, par défaut) ou `origin` (l'effet d'origine de la Zillominee, des traits qui tombent sur un fond vert sombre) ; `speed` : de `0.25` à `4` (`1` par défaut) |
| `snow`, `crystals` | `speed` : de `0.25` à `4` (`1` par défaut) |
| `aquarium` | `depth` : un plan de devant qui passe, des rayons de lumière doux, les poissons qui battent de la queue ; `inhabitants` : une épave, une baudroie, des anguilles de jardin, des éponges et des oursins ; `life` : un deuxième poisson-clown, un banc argenté, une tortue de mer (toutes à `false` par défaut, elles se combinent librement) ; `speed` : de `0.25` à `4` (`1` par défaut) |
| `bricks` | `style` : `classic` (une raquette en bas, par défaut), `duel` (deux raquettes sur les côtés, le mur entre elles, les briques de chacune comptées) ou `pictures` (le mur est une image en petites briques) ; `speed` : de `0.25` à `4` (`1` par défaut : un nouveau mur toutes les 45 s) |
| `life` | `style` : `colonies` (cinq couleurs qui grandissent, se rencontrent et se prennent du terrain, par défaut), `mandala` (un kaléidoscope) ou `machines` (les motifs célèbres, quatre scènes à tour de rôle) ; `speed` : de `0.25` à `2` (`1` par défaut : un nouveau plateau toutes les 22 s) |
| `plumber` | `hud` : les pièces et le temps restant en haut (`true` par défaut) ; `speed` : de `0.25` à `4` (`1` par défaut : un nouveau niveau toutes les 48 s) |
| `bubbles`, `trees`, `aliens`, `aurora` | `speed` : de `0.25` à `4` (`1` par défaut) |

Les images de chaque effet sont dans [Au quotidien](../start/everyday-use#les-effets).

## Les types de la Zillominee

Les types dépendent du projet : la Zillominee a les siens, dessinés pour 35 × 25, avec d’autres options. Par
exemple :

```yaml
zilloscope_effects:
  - aquarium: { name: aquarium, speed: 1.5 }
  - matrix: { name: matrice_glyphes, style: glyphs }
  - plasma: { name: plasma_lave, style: lava }
```

Un type d’un projet ne sert pas sur un autre : ESPHome refuse un effet dessiné pour une autre taille. Créer un
nouveau type d’effet relève du guide développeur : voir [Un effet, pas à pas](/fr/dev/custom/component-effect).
