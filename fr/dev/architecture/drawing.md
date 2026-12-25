# Le dessin

Tout ce que montre l’afficheur est dessiné dans un **canevas** RGB888 que possède la logique partagée. La liaison
ESPHome le copie sur les LED, le simulateur l’envoie à sa page, les miroirs le peignent : partout les mêmes pixels.
Trois composants du socle servent à dessiner.

| Composant | Contenu |
|---|---|
| `zilloscope_gfx` | le canevas, les couleurs, les polices, le générateur de hasard |
| `zilloscope_fx` | le kit des effets : sinus entiers, le crayon du pixel art, bruit, dégradés, et la fiche des effets rapides |
| `zilloscope_fonts` | les polices bitmap |

## Le canevas

`zilloscope_gfx/canvas.h` :

| Méthode | Dessine |
|---|---|
| `clear(color)` | tout le canevas |
| `set(x, y, color)`, `get(x, y)` | un pixel ; hors du canevas, rien |
| `fill_rect`, `rect`, `hline`, `vline` | des rectangles et des lignes droites |
| `line`, `circle`, `fill_circle` | des lignes et des cercles |
| `text(x, y, font, text, color, scale, align)` | un texte, en UTF-8, aligné à gauche, au centre ou à droite |
| `blit(from, x, y, w, h)` | un autre canevas, ou son coin haut gauche de `w` × `h`, recopié là |
| `data()` | les octets bruts (3 par pixel), pour écrire sans appel par pixel |

`text_width(font, text, scale)` donne la largeur d’un texte telle que `text` le dessine. `draw_rows(canvas, rows, x, y,
color, scale)` dessine une petite image écrite en lignes de caractères, `#` allumé (une icône, une note, un haut-parleur).

Une image en plusieurs couleurs s’écrit de la même façon, avec `zilloscope_gfx/drawing.h` : des lignes de lettres, une
par pixel, `.` transparent (`drawing(rows)`), et une table qui donne sa couleur à chaque lettre (`Ink`, `make_inks`,
`change_inks` pour une variante). `DRAWING_CHECK(rows, inks)` arrête la compilation sur des lignes de longueurs
différentes ou sur une lettre sans couleur. C’est un format, gardé en flash : le crayon du kit `fx` le dessine
(`zilloscope_fx/pen.h`, plus bas).

Un texte plus long que sa colonne (une compagnie, un titre) : `ScrolledText` (`zilloscope_gfx/scroll.h`) le tient à son
début, puis le fait défiler vers la gauche en boucle, compté depuis un moment que la vue donne (l’élément arrivé à
l’écran), avec un `Scroll` (pixels par seconde, tenue, écart) ; il dessine sur une bande recopiée dans la colonne, rien
ne déborde. Une vue en garde un pour toutes ses lignes : `scrolled_.draw(canvas, x, y, width, height, font, text, color,
background, since_ms, kScroll)`.

## Les couleurs

`zilloscope_gfx/color.h` : `Rgb` (trois octets, `Rgb::hex(0xff8800)`), `hsv(teinte, saturation, valeur)` sur 0 à 255,
`scale(couleur, facteur)` et `mix(a, b, part)`.

## Le hasard

`Rng` (`zilloscope_gfx/rng.h`) : un xorshift32, petit, rapide, et le même sur l’ESP32 et en WebAssembly. `next()`,
`below(n)` (de 0 à n exclu), `range(bas, haut)` (bornes comprises). Chaque scène reçoit le sien
([Pas et déterminisme](/fr/dev/architecture/steps-and-determinism)).

Les hachages, pour ce qui se tire d’un nombre plutôt que d’un générateur (le cycle d’une particule, la couleur d’un
titre) : `zilloscope/hash.h` a `fnv1a`, `mix32` (le finaliseur de MurmurHash3) et `lowbias32`, les mêmes 32 bits
partout.

## Le kit `fx`

`zilloscope_fx/fx.h`, repris du laboratoire d’animations de Megazillo pour que ses animations se portent ligne à ligne :

| Outil | Rôle |
|---|---|
| `fx::floor` | `std::floor` exact, sans appel de bibliothèque |
| `fx::sqrt(v)`, `fx::divide(a, b)` | la racine carrée et la division, les mêmes flottants sans appel de bibliothèque |
| `fx::clamp01(v)`, `fx::lerp(a, b, t)` | une valeur bornée à 0..1 ; le chemin de a à b |
| `fx::isin`, `fx::icos`, `fx::isin8` | la table de sinus, 256 pas par tour |
| `fx::wave(a)`, `fx::cowave(a)` | la table lue entre ses pas, sinus et cosinus |
| `fx::sin_phase(phase, période)`, `cos_phase` | le sinus d’une fraction de tour, exact quelle que soit la durée écoulée |
| `fx::tmul`, `fx::round_js`, `fx::below`, `fx::rangef` | les calculs du laboratoire, à l’identique |
| `fx::turn(now, period)`, `fx::units(radians)`, `fx::wrapf(x, n)` | un angle sur la table qui fait un tour par période ; des radians en pas de la table ; une position dans un monde qui boucle |
| `fx::channel(v)` | une composante de couleur arrondie une fois et bornée à 0..255 |
| `fx::smoothstep(t)`, `smoothstep(a, b, v)`, `ease(t)` | le pas lissé 3t² − 2t³, de t, de v entre a et b, ou d’un t quelconque (0 avant 0, 1 après 1) |
| `fx::bounce(v, n)` | l’aller-retour entre 0 et n |
| `fx::turn_of(x, y)`, `fx::angle_of(x, y)` | la direction d’un vecteur sur la table de sinus (256 par tour), le même flottant partout : une arctangente rapide de 0 à 256, à un quart de pas près, et une précise de −128 à 128, pour ce qui dirige un jeu |
| `fx::decay(x)` | e⁻ˣ pour x ≥ 0, le même flottant partout |
| `fx::hsvf(h, s, v)` | une teinte en tours, une saturation et une valeur vers une couleur en flottants (`fx::Colorf`), à arrondir une fois mélangée |
| `fx::word(rgb)`, `color_of`, `write(q, word)`, `between(a, b, k)` | une couleur en un mot, dans l’ordre des octets du canevas, pour les boucles rapides : ses trois octets écrits, deux couleurs mélangées |
| `fx::table_phase(now, rate)` | un angle sur la table tournant de `rate` millièmes de pas par seconde, exact quelle que soit la durée |
| `fx::gradient` | une table de couleurs depuis des arrêts |
| `fx::text_pixels`, `mask_text`, `text_width` | la police 5 × 7 : ses pixels sur n’importe quelle surface, un texte dans un masque d’octets, sa largeur |

`zilloscope_fx/hot.h`, inclus en tête d’un fichier d’effet, le fait compiler en `-O2` dans un firmware ESPHome compilé
en `-Os`, sans changer ses pixels. `zilloscope_fx/PERFORMANCE.md` dit ce qui coûte sur l’ESP32 et comment l’éviter.

`zilloscope_fx/pen.h` est le crayon du pixel art, `fx::Pen<W, H>` : des pixels entiers directement sur les octets du
canevas, coupés aux bords, avec des entiers dans ses boucles. Il a des formes pleines (`put`, `span`, `rect`, `disc`),
de la lumière ajoutée à ce qui est là (`add`, `mix`, `veil`, `glow`, `ring`), les dessins en lettres (`draw`, en miroir
ou non ; `letters` pour des couleurs à soi ; `draw_scaled`, étiré) et des lettres de 3 × 5 (`text`, `outlined`,
`centred`). Pour un effet porté ligne à ligne depuis une animation écrite en flottants, le même crayon prend des
coordonnées flottantes coupées vers zéro et des composantes entières : `set`, `add` (saturé), `max`, `fill_rect`,
`line`, `circle`, `fill_circle`, et `text` dans la police 5 × 7 ; une coordonnée qui n’est pas un nombre ne dessine
rien. La taille est celle du patron, pour que la largeur reste une constante dans chaque boucle : un projet nomme son
crayon une fois (Megazillo : `megazillo::Pen`, dans son `pen.h`).

`zilloscope_fx/noise.h` est le bruit lissé des textures et des mouvements lents : des tirages sur une grille, joints
par des pas lissés. En flottants, `fx::noise_row` remplit une rangée d’un coup et `fx::NoiseCursor` lit le long d’une
rangée, à partir d’un tirage à soi (ou de `fx::unit`) ; en entiers, `fx::lattice_noise` et `fx::LatticeColumns<W>`
lisent un treillis d’octets, pour ce qui se dessine à chaque pas.

`zilloscope_fx/brick_game.h` (`fx::BrickGame`) est un casse-brique qui joue tout seul, les règles seulement, pour toute
taille : un projet donne ses raquettes et ses murs, le fait avancer pas à pas et le dessine (les `bricks` des deux projets).
Un niveau dure 45 s et ne dépend que de sa graine : un miroir qui arrive en retard le rejoue depuis son premier pas.

`zilloscope_fx/rock_game.h` (`fx::RockGame`) est un champ de roches sur le même principe : les règles et le pilote
automatique d’un ou deux vaisseaux, pour toute taille, dans un monde qui peut être plus grand que l’écran (`meteors` de
Megazillo). Une vague dure 45 s et ne dépend que de sa graine.

`zilloscope_fx/life.h` est le jeu de la vie de Conway, pour toute taille : `fx::Life` est le plateau (bords qui se
touchent ou fermés, motifs à y poser, jusqu’à 16 sortes de cellules, une naissance prenant celle de la plupart de ses
parents), `fx::LifeLight` la lumière de ses cellules (les naissances éclatent, les mortes laissent une traînée, un
halo), et `life_patterns.h` contient les motifs célèbres. Un projet donne les graines et les couleurs (les `life` des
deux projets).

`zilloscope_fx/cycles.h` tire au hasard à partir du temps seul (`hash32`, `rng_of`, `cycle_at`) : un miroir qui arrive
en retard retrouve les mêmes tirages. `hash_xy(x, y)` est le hachage d’un endroit, pour le grain d’une texture.

Chaque projet a aussi son kit, qui reste dans le projet : `kit.h` de la Zillominee ; `palette.h` de Megazillo, et son
`pen.h`, le crayon du socle à sa taille. Une aide voulue par deux projets va dans `zilloscope_fx`.

## Les polices

`zilloscope_fonts` : quatre polices bitmap, `hud_5`, `pixelmix_8`, `press_start_8` et `tiny_5` (3 × 5), à passer à
`Canvas::text`. Une autre police se convertit d’un fichier TTF, ou d’une police dessinée à la main, par
`tools/make_font.py` ([Les polices](/fr/dev/tools/fonts)).
