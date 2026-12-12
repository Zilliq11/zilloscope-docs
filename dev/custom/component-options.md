# Options

The options of a type (an effect, a view, a screen, a mode platform) are written in the YAML, validated by an ESPHome
**schema**, then reach the C++ **as text**. The same schema gives the simulator’s test bench its forms.

```text
YAML ──► schema (Python) ──► text ──► Params (C++) ──► param_float, param_int…
             │
             └──► catalogue (config.json) ──► the bench's forms
```

## The schema

The schema is passed in the type’s declaration (`schema=`):

```python
registry.register_effect("sweep", "megazillo::register_sweep", sizes=_SIZE,
                         schema=cv.Schema({cv.Optional("speed"): registry.SPEED}),
                         sources=["sweep.cpp"], component=__name__)
```

Options are **optional** (`cv.Optional`), preferably without a default in the schema: the C++ has its own
(`param_float(params, "speed", 1.0f)`), the same for the device, the simulator and the bench. An option given with
`default=` still goes through, as text.

## What the bench understands of it

`describe_options` of `components/zilloscope/catalog.py` reads the schema and describes each option for the bench (`config.json`, `catalog`):

| Validator | Kind | What the bench offers |
|---|---|---|
| `cv.boolean` | `bool` | a checkbox |
| `cv.int_`, `cv.int_range(a, b)` | `int` | a whole number, with its bounds |
| `cv.float_`, `cv.float_range(a, b)` | `float` | a number, with its bounds |
| `cv.one_of(...)` | `choice` | a list |
| anything else | `text` | a text field |

A custom validator describes itself with `@registry.option_kind`: its kind, and a hint for the field. A colour has
its validator in the core, `registry.color`, already marked: the one form of a colour in a YAML, `"#RRGGBB"` in quotes
(`#` starts a comment in YAML), given to the C++ as `#rrggbb`.

```python
@registry.option_kind("text", hint="below:#rrggbb;...;:#rrggbb (ascending, the last one without below)")
def _temp_colors(value):
    ...
```

These two examples come from the Zillominee (`zillominee_screens/__init__.py`): the colours of its clock view, and
the colours of its temperature by steps, which a validator turns into a line of text the view reads.

## An option that needs a capability

An option that only makes sense with an extension goes through `registry.needs`:

```python
schema=cv.Schema({cv.Optional("tilt"): registry.needs("motion", cv.boolean)})
```

Written in the YAML of a display without the `motion` capability, the option is refused by `esphome config`, with
what to add. Its default asks for nothing. The bench marks the option (`needs`).

## An option that names an icon

An option that names an icon drawn at a given size goes through `registry.icon`:

```python
schema=cv.Schema({cv.Required("icon"): registry.icon(48)})
```

The YAML gives a name (`icon: youtube_views`); the file `youtube_views_48.gif` or `.png` of the display’s icons
folder (`icons_dir`, the project’s `assets/icons/` by default) is read at build time, refused by `esphome config` when
it is missing, not 48 × 48, or over the limits (64 frames, 255 colours, 64 KB of pixels), and compiled in: the same
arrays for the device, the simulator and the mirrors, their digest in the fingerprint. The C++ receives the icon’s
name (`youtube_views_48`) and finds it in the registry; `draw_icon` draws the frame of a given time
(`components/zilloscope_gfx/icon.h`):

```cpp
const Icon *icon = registry.icons().find(param_text(params, "icon"));  // in the factory
draw_icon(canvas, x, y, *icon, now_ms);                                 // in render
```

## Values as text

The C++ receives the options as `Params` (`components/zilloscope/params.h`), a table of texts: the code generated for
the device and the simulator’s configuration pass the same text, read the same way.

| Function | Reads | An unreadable value |
|---|---|---|
| `param_text(params, key, default)` | the text | — |
| `param_int` | a decimal integer, or hexadecimal after `0x` | the default |
| `param_float` | a float; `nan` and `inf` are refused | the default |
| `param_bool` | `true`, `1`, `yes`, `on` and their opposites | the default |
| `param_color` | `#RRGGBB` (as the YAML gives it), `0xRRGGBB` or a decimal number (the test bench) | the default |

The bench sends free text: each read **falls back on the default** rather than accept a value the schema would not
have let through. A constructor also bounds what it reads when an out-of-range value would break the drawing
(`std::max(1L, …)`).

## Options and the fingerprint

The options are part of the configuration: changing one in the YAML changes the display’s fingerprint, and the card’s
mirror module must be rebuilt. The bench’s trials stay outside the configuration and the fingerprint.
