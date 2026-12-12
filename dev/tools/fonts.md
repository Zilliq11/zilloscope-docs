# Fonts

The canvas writes with **bitmap fonts**, one bit per pixel, compiled into the firmware. The core has four, in
`components/zilloscope_fonts/`:

| Font | File | Use |
|---|---|---|
| `hud_5` | `font_hud_5.h` | small text, 5 pixels |
| `pixelmix_8` | `font_pixelmix_8.h` | everyday text, 8 pixels |
| `press_start_8` | `font_press_start_8.h` | titles, 8 pixels, often scaled up |
| `tiny_5` | `font_tiny_5.h` | the smallest text, 3 × 5 pixels, capitals only (a lowercase letter is drawn as its capital): the Zillominee's tiles |

```cpp
#include "../zilloscope_fonts/fonts.h"

canvas.text(96, 20, fonts::PRESS_START_8, "HELLO", Rgb::hex(0xffffff), 2, Align::CENTER);
const int width = text_width(fonts::PIXELMIX_8, "INFO");
```

## Converting a font

`tools/make_font.py` converts a **pixel** TTF font (drawn for one pixel size), or a font drawn by hand, into a C++
header:

```sh
python3 tools/make_font.py FONT.ttf SIZE NAME OUTPUT.h
```

```sh
python3 tools/make_font.py pixelmix.ttf 8 pixelmix_8 components/zilloscope_fonts/font_pixelmix_8.h
```

Each glyph is drawn **without anti-aliasing** at the given size, cropped to its ink, and packed one bit per pixel,
row by row. A font drawn by hand is a text file (`assets/fonts/tiny-3x5.txt`): one block per glyph, its character
(or `space`, `degree`) then its `SIZE` rows of `#` (lit) and `.`; a lowercase letter without a block takes its
capital's:

```sh
python3 tools/make_font.py assets/fonts/tiny-3x5.txt 5 tiny_5 components/zilloscope_fonts/font_tiny_5.h
```

`NAME` gives the font’s name in the code (`pixelmix_8` becomes `fonts::PIXELMIX_8`). Characters 32 to
126 are kept; slot 127 holds the degree sign, which text drawing finds from UTF-8 (`°`). Other accented characters
are not in the fonts: text drawing replaces them by their ASCII stand-in (`é` by `e`, `ł` by `l`, `²` by `2`, a
narrow space by half a space, anything else by `?`: `components/zilloscope_gfx/canvas.h`, checked by
`tests/glyphs/vectors.txt`); a text that needs the accents draws them by hand.

A font useful to one project goes in its project; a font useful to several goes in `zilloscope_fonts`, with a line in
`fonts.h`. Check its licence before committing it.
