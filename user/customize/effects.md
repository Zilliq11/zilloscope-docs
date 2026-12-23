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

## The types and their options

Each project has its own effect types, drawn for its size, with their options. A page per project describes them, with
the image of each effect:

| Display | Its effects | The options of its types |
|---|---|---|
| Megazillo | [the effects](../projects/megazillo-effects) | [the options](../projects/megazillo-effects#type-options) |
| Zillominee | [the effects](../projects/zillominee-effects) | [the options](../projects/zillominee-effects#type-options) |

Almost all of them have the `speed` option, which sets the pace of the whole effect: `1` by default, `2` to go twice as
fast, `0.5` half as fast. The exceptions are given in the project's options.

A type of one project does not work on another: ESPHome refuses an effect drawn for another size. Creating a new
effect type belongs to the developer guide: see [An effect, step by step](/dev/custom/component-effect).
