# Effects

The effects of the `effects` mode are chosen in the project's shared YAML, under `zilloscope_effects:`: which
effects, under which name, in which order, with which options.

```yaml
zilloscope_effects:
  - fire: { name: fire }
  - aurora: { name: aurora }
  - plasma: { name: plasma }
  - fire: { name: fire_coarse, block: 4 }
```

Each line is an effect **type** (`fire`, `aurora`…), followed by its name and its options.

| Setting | Role |
|---|---|
| the order of the list | the order of `next_effect` and `previous_effect` |
| `name` | the effect's name in Home Assistant (`start_effect`, **Current Display Effect** entity); lowercase letters, digits and `_`, 24 characters at most |
| the same type several times | as many effects, each with its name and its options: `fire`, `fire_fine`, `fire_coarse` |

The name is also the seed of the effect's randomness: a renamed effect draws other snowflakes, other stars. The
display only compiles the effects of its list: a removed effect frees room in memory.

## Megazillo's types

| Type | Options |
|---|---|
| `fire` | `block`: the size of the fire's cells, `1`, `2` (default) or `4` pixels; `speed`: `0.25` to `2` (`1` by default; a faster fire computes more steps per frame) |
| `plasma` | `style`: `megazillo` (Megazillo's own plasma, the default), `lava` (a lava lamp in a wide tank) or `neon` (the contour lines of a plasma, in neon); `speed`: the pace of the animation, `0.25` to `4` (`1` by default) |
| `warp` | `hud`: Megazillo's HUD, `true` by default; `tunnel`: rings rushing past during the jump; `colors`: rainbow streaks during the jump (they combine freely); `speed`: `0.25` to `4` (`1` by default) |
| `sunset` | `cycle`: the sun sets and rises again over 90 s, `false` by default; `background`: `mountains` (default) or `city`; `foreground`: `grid` (default) or `sea` (they combine freely); `speed`: `0.25` to `4` (`1` by default) |
| `matrix` | `style`: `megazillo` (Megazillo's glyph rain, the default) or `origin` (the Zillominee's original effect, lines falling over a dark green background); `speed`: `0.25` to `4` (`1` by default) |
| `snow`, `crystals` | `speed`: `0.25` to `4` (`1` by default) |
| `aquarium` | `depth`: a near plane passing in front, soft light shafts, the fish beating their tails; `inhabitants`: a wreck, an anglerfish, garden eels, sponges and urchins; `life`: a second clownfish, a silver shoal, a sea turtle (all `false` by default, they combine freely); `speed`: `0.25` to `4` (`1` by default) |
| `bricks` | `style`: `classic` (a paddle at the bottom, the default), `duel` (two paddles at the sides, the wall between them, each one's bricks counted) or `pictures` (the wall is a picture in small bricks); `speed`: `0.25` to `4` (`1` by default: a new wall every 45 s) |
| `life` | `style`: `colonies` (five colours that grow, meet and take land from each other, the default), `mandala` (a kaleidoscope) or `machines` (the famous patterns, four scenes in turn); `speed`: `0.25` to `2` (`1` by default: a new board every 22 s) |
| `plumber` | `hud`: the coins and the time left at the top (`true` by default); `speed`: `0.25` to `4` (`1` by default: a new level every 48 s) |
| `bubbles`, `trees`, `aliens`, `aurora` | `speed`: `0.25` to `4` (`1` by default) |

The pictures of each effect are in [Everyday use](../start/everyday-use#effects).

## The Zillominee's types

The types depend on the project: the Zillominee has its own, drawn for 35 × 25, with other options. For instance:

```yaml
zilloscope_effects:
  - aquarium: { name: aquarium, speed: 1.5 }
  - matrix: { name: matrice_glyphes, style: glyphs }
  - plasma: { name: plasma_lave, style: lava }
```

A type of one project does not work on another: ESPHome refuses an effect drawn for another size. Creating a new
effect type belongs to the developer guide: see [An effect, step by step](/dev/custom/component-effect).
