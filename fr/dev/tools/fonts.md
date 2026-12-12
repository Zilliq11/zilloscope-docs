# Les polices

Le canevas écrit avec des **polices bitmap**, un bit par pixel, compilées dans le firmware. Le socle en a quatre, dans
`components/zilloscope_fonts/` :

| Police | Fichier | Usage |
|---|---|---|
| `hud_5` | `font_hud_5.h` | petit texte, 5 pixels |
| `pixelmix_8` | `font_pixelmix_8.h` | texte courant, 8 pixels |
| `press_start_8` | `font_press_start_8.h` | titres, 8 pixels, souvent agrandie |
| `tiny_5` | `font_tiny_5.h` | le plus petit texte, 3 × 5 pixels, en capitales seulement (une minuscule est dessinée comme sa capitale) : les tuiles de la Zillominee |

```cpp
#include "../zilloscope_fonts/fonts.h"

canvas.text(96, 20, fonts::PRESS_START_8, "HELLO", Rgb::hex(0xffffff), 2, Align::CENTER);
const int width = text_width(fonts::PIXELMIX_8, "INFO");
```

## Convertir une police

`tools/make_font.py` convertit une police TTF **pixel** (dessinée pour une taille de pixel), ou une police dessinée
à la main, en en-tête C++ :

```sh
python3 tools/make_font.py POLICE.ttf TAILLE NOM SORTIE.h
```

```sh
python3 tools/make_font.py pixelmix.ttf 8 pixelmix_8 components/zilloscope_fonts/font_pixelmix_8.h
```

Chaque glyphe est dessiné **sans anticrénelage** à la taille donnée, recadré sur son encre, et rangé un bit par pixel,
ligne par ligne. Une police dessinée à la main est un fichier texte (`assets/fonts/tiny-3x5.txt`) : un bloc par
glyphe, son caractère (ou `space`, `degree`) puis ses `TAILLE` lignes de `#` (allumé) et de `.` ; une minuscule sans
bloc prend celui de sa capitale :

```sh
python3 tools/make_font.py assets/fonts/tiny-3x5.txt 5 tiny_5 components/zilloscope_fonts/font_tiny_5.h
```

`NOM` donne le nom de la police dans le code (`pixelmix_8` devient `fonts::PIXELMIX_8`). Les caractères 32 à 126 sont gardés ; la case 127 tient le signe degré, que le dessin du texte trouve
depuis l’UTF-8 (`°`). Les autres caractères accentués ne sont pas dans les polices : le dessin du texte les remplace
par leur équivalent ASCII (`é` par `e`, `ł` par `l`, `²` par `2`, une espace fine par une demi-espace, tout autre
caractère par `?` : `components/zilloscope_gfx/canvas.h`, vérifié par `tests/glyphs/vectors.txt`) ; un texte qui a
besoin des accents les dessine à la main.

Une police utile à un seul projet va dans son projet ; une police utile à plusieurs va dans `zilloscope_fonts`, avec
une ligne dans `fonts.h`. Vérifiez sa licence avant de la commiter.
