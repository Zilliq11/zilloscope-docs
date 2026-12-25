# Drawing

Everything the display shows is drawn into an RGB888 **canvas** owned by the shared logic. The ESPHome binding copies
it to the LEDs, the simulator sends it to its page, the mirrors paint it: the same pixels everywhere. Three components
of the core serve to draw.

| Component | Content |
|---|---|
| `zilloscope_gfx` | the canvas, the colours, the fonts, the random generator |
| `zilloscope_fx` | the effects’ kit: integer sines, the pen of pixel art, noise, gradients, and the sheet on fast effects |
| `zilloscope_fonts` | the bitmap fonts |

## The canvas

`zilloscope_gfx/canvas.h`:

| Method | Draws |
|---|---|
| `clear(color)` | the whole canvas |
| `set(x, y, color)`, `get(x, y)` | a pixel; outside the canvas, nothing |
| `fill_rect`, `rect`, `hline`, `vline` | rectangles and straight lines |
| `line`, `circle`, `fill_circle` | lines and circles |
| `text(x, y, font, text, color, scale, align)` | a text, in UTF-8, aligned left, centre or right |
| `blit(from, x, y, w, h)` | another canvas, or its top left `w` × `h`, copied there |
| `data()` | the raw bytes (3 per pixel), to write without a call per pixel |

`text_width(font, text, scale)` gives a text’s width as `text` draws it. `draw_rows(canvas, rows, x, y, color, scale)`
draws a small picture written as rows of characters, `#` lit (an icon, a note, a speaker).

A picture in several colours is written the same way, with `zilloscope_gfx/drawing.h`: rows of letters, one per pixel,
`.` transparent (`drawing(rows)`), and a table that gives each letter its colour (`Ink`, `make_inks`, `change_inks` for
a variant). `DRAWING_CHECK(rows, inks)` stops the build at rows of different lengths or at a letter without a colour.
It is a format, kept in flash: the pen of the `fx` kit draws it (`zilloscope_fx/pen.h`, below).

A text longer than its column (an airline, a title): `ScrolledText` (`zilloscope_gfx/scroll.h`) holds it at its start,
then scrolls it to the left in a loop, counted from a time the view gives (the item that came on screen), with a
`Scroll` (pixels a second, hold, gap); it draws on a strip copied into the column, so nothing spills out. A view keeps
one for all its lines: `scrolled_.draw(canvas, x, y, width, height, font, text, color, background, since_ms, kScroll)`.

## The colours

`zilloscope_gfx/color.h`: `Rgb` (three bytes, `Rgb::hex(0xff8800)`), `hsv(hue, saturation, value)` on 0 to 255,
`scale(colour, factor)` and `mix(a, b, amount)`.

## Randomness

`Rng` (`zilloscope_gfx/rng.h`): an xorshift32, small, fast, and the same on the ESP32 and in WebAssembly. `next()`,
`below(n)` (0 to n excluded), `range(low, high)` (bounds included). Each scene gets its own
([Steps and determinism](/dev/architecture/steps-and-determinism)).

Hashes, for what is drawn from a number rather than from a generator (a particle's cycle, a title's colour):
`zilloscope/hash.h` has `fnv1a`, `mix32` (MurmurHash3's finalizer) and `lowbias32`, the same 32 bits everywhere.

## The `fx` kit

`zilloscope_fx/fx.h`, taken from Megazillo’s animation lab so that its animations port line by line:

| Tool | Role |
|---|---|
| `fx::floor` | `std::floor`, exact, without a library call |
| `fx::sqrt(v)`, `fx::divide(a, b)` | the square root and the division, the same floats without a library call |
| `fx::clamp01(v)`, `fx::lerp(a, b, t)` | a value bounded to 0..1; the way from a to b |
| `fx::isin`, `fx::icos`, `fx::isin8` | the sine table, 256 steps per turn |
| `fx::wave(a)`, `fx::cowave(a)` | the table read between its steps, sine and cosine |
| `fx::sin_phase(phase, period)`, `cos_phase` | the sine of a fraction of a turn, exact however long the time elapsed |
| `fx::tmul`, `fx::round_js`, `fx::below`, `fx::rangef` | the lab’s computations, identical |
| `fx::turn(now, period)`, `fx::units(radians)`, `fx::wrapf(x, n)` | an angle on the table turning once a period; radians as table steps; a position in a looping world |
| `fx::channel(v)` | a colour channel rounded once and bounded to 0..255 |
| `fx::smoothstep(t)`, `smoothstep(a, b, v)`, `ease(t)` | the smooth step 3t² − 2t³, of t, of v between a and b, or of any t (0 before 0, 1 after 1) |
| `fx::bounce(v, n)` | there and back between 0 and n |
| `fx::turn_of(x, y)`, `fx::angle_of(x, y)` | the direction of a vector on the sine table (256 per turn), the same float everywhere: a quick arctangent from 0 to 256, within a quarter of a step, and a fine one from −128 to 128, for what steers a game |
| `fx::decay(x)` | e⁻ˣ for x ≥ 0, the same float everywhere |
| `fx::hsvf(h, s, v)` | a hue in turns, a saturation and a value to a colour in floats (`fx::Colorf`), to round once it is mixed |
| `fx::word(rgb)`, `color_of`, `write(q, word)`, `between(a, b, k)` | a colour in one word, in the order of the canvas’s bytes, for fast loops: its three bytes written, two of them mixed |
| `fx::table_phase(now, rate)` | an angle on the table turning at `rate` thousandths of a step per second, exact however long the time |
| `fx::gradient` | a colour table from stops |
| `fx::text_pixels`, `mask_text`, `text_width` | the 5 × 7 font: its pixels on any surface, a text into a mask of bytes, its width |

`zilloscope_fx/hot.h`, included at the top of an effect file, compiles it with `-O2` in an ESPHome firmware compiled
with `-Os`, without changing its pixels. `zilloscope_fx/PERFORMANCE.md` says what costs on the ESP32 and how to avoid
it.

`zilloscope_fx/pen.h` is the pen of pixel art, `fx::Pen<W, H>`: whole pixels straight on the canvas’s bytes, cut at the
edges, with integers in its inner loops. It has plain shapes (`put`, `span`, `rect`, `disc`), light added to what is
there (`add`, `mix`, `veil`, `glow`, `ring`), the drawings in letters (`draw`, mirrored or not; `letters` for colours of
one’s own; `draw_scaled`, stretched) and 3 × 5 letters (`text`, `outlined`, `centred`). For an effect ported line by
line from an animation written in floats, the same pen takes float coordinates cut toward zero and whole channels:
`set`, `add` (saturated), `max`, `fill_rect`, `line`, `circle`, `fill_circle`, and `text` in the 5 × 7 font; a
coordinate that is not a number draws nothing. The size is the template’s, so that the width stays a constant in every
loop: a project names its pen once (Megazillo: `megazillo::Pen`, in its `pen.h`).

`zilloscope_fx/noise.h` is the smooth noise of textures and slow motions: draws on a grid, joined by smooth steps. In
floats, `fx::noise_row` fills a row at once and `fx::NoiseCursor` reads along a row, from a draw of one’s own (or
`fx::unit`); in whole numbers, `fx::lattice_noise` and `fx::LatticeColumns<W>` read a lattice of bytes, for what is
drawn at every step.

`zilloscope_fx/brick_game.h` (`fx::BrickGame`) is a brick breaker that plays by itself, the rules only, for any size:
a project gives its paddles and its walls, steps it, and draws it (the `bricks` of both projects). A level lasts 45 s and is
played from its seed alone, so a mirror that joins late replays it from its first step.

`zilloscope_fx/rock_game.h` (`fx::RockGame`) is a field of rocks in the same way: the rules and the autopilot of one or
two ships, for any size, in a world that can be larger than the screen (Megazillo’s `meteors`). A wave lasts 45 s and is
played from its seed alone.

`zilloscope_fx/life.h` is Conway's Game of Life, for any size: `fx::Life` is the board (its edges touching or closed,
patterns to stamp on it, up to 16 kinds of cells, a birth taking the kind of most of its parents), `fx::LifeLight` the
light of its cells (births flash, the dead leave trails, a halo), and `life_patterns.h` has the famous patterns. A
project gives the seeds and the colours (the `life` of both projects).

`zilloscope_fx/cycles.h` draws at random from the time only (`hash32`, `rng_of`, `cycle_at`): a mirror that joins late
finds the same draws. `hash_xy(x, y)` is the hash of a place, for the grain of a texture.

Each project also has its kit, which stays in the project: the Zillominee’s `kit.h`; Megazillo’s `palette.h`, and its
`pen.h`, the core’s pen at its size. A helper wanted by two projects goes into `zilloscope_fx`.

## The fonts

`zilloscope_fonts`: four bitmap fonts, `hud_5`, `pixelmix_8`, `press_start_8` and `tiny_5` (3 × 5), to pass to
`Canvas::text`. Another font is converted from a TTF file, or from one drawn by hand, by `tools/make_font.py`
([Fonts](/dev/tools/fonts)).
