# Rapide sur l’ESP32

Un effet dessine à chaque pas de 33 ms, sur l’appareil et dans ses miroirs. Sur l’appareil, le pas porte aussi le
reste de la boucle : la sortie des LED, le réseau. Un effet trop lent fait rattraper des pas manqués au passage
suivant de la boucle, et l’image saccade ; les miroirs, eux, ne voient rien (les mêmes pixels, en retard). Cette page
résume la fiche du socle, [`components/zilloscope_fx/PERFORMANCE.md`](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/components/zilloscope_fx/PERFORMANCE.md),
qui garde toutes les mesures ; l’agent la lit avant d’écrire un effet (skill `new-effect`).

## Le budget

| Afficheur | Puce | Pixels | Visez | Pourquoi |
|---|---|---|---|---|
| Zillominee | ESP32 à 240 MHz | 875 | **moins de 8 ms** | à 8 ms, aucun pas manqué ; à 14 ms, 3 % ; à 24 ms, tous |
| Megazillo | ESP32-S3 à 240 MHz | 12 288 | **moins de 12 ms** | les dalles prennent 13,7 ms par image (16,4 au pire ; mesuré en 8 bits, un peu plus dans les 10 bits où il tourne), le tick du socle environ 3 ms, le reste 1,5 ms : il reste environ 14 ms |

Les mesures de la Zillominee datent d’avant la boucle continue (2026-12-06) : elle laisse plus de place à un effet, à
mesurer de nouveau. Sur Megazillo, les 33 effets tiennent 30 images par seconde sans pas en retard ; le plus lourd
(`life`, les colonies du jeu de la vie) dessine en 8,9 ms dans la boucle.

**Un coût par pixel se paie 14 fois sur Megazillo** : 1 µs par pixel fait 12 ms par image. Un effet porté d’un petit
afficheur se redessine pour sa taille, il ne s’agrandit pas.

**Le débit de la PSRAM** est l’autre limite de Megazillo : le DMA y relit les images à chaque rafraîchissement des
dalles. À une horloge HUB75 de 20 MHz, un effet qui travaillait beaucoup la PSRAM (les plasmas, les bulles) l’affamait :
la sortie s’arrêtait, les dalles restaient noires jusqu’au redémarrage, et la boucle ne mesurait rien d’anormal.
Megazillo tourne donc à 16 MHz ; un effet qui déplace beaucoup de mémoire se regarde sur les dalles, pas seulement au
chronomètre.

## Ce qui coûte

| Quoi | Coût sur l’ESP32 | À la place |
|---|---|---|
| addition, multiplication, décalage d’entiers ; lecture d’une table | un cycle environ | la matière de la boucle des pixels |
| addition, multiplication de flottants | quelques cycles | bien, avec mesure |
| division de flottants, `std::sqrt` | des dizaines de cycles | une table d’inverses ou de distances ; comparer des carrés |
| `double`, une constante sans `f` | calculé en logiciel | `0.5f` ; jamais de `double` |
| `std::sin`, `cos`, `exp`, `pow`, `atan2` | des centaines de cycles, et pas le même flottant partout | interdits : la table de sinus |
| `canvas.set(x, y, c)` par pixel | un appel et un test de bornes | écrire `canvas.data()` |
| par pixel, une boucle sur N objets | N fois le nombre de pixels | chaque objet dessiné à sa portée seulement |
| un suréchantillonnage n × n | tout payé n² fois | un échantillon par pixel |

## Ce qui accélère

Dans l’ordre où l’essayer ; la plupart gardent les pixels identiques :

1. **`hot.h` en première ligne** : le fichier est compilé en `-O2` dans un firmware en `-Os`, sans changer un pixel.
2. **Sortir de la boucle des pixels ce qui n’en dépend pas** : par image, par ligne, par colonne, par diagonale, une
   table remplie avant la boucle.
3. **Des tables construites une fois dans `start()`** : sinus, distances, inverses, couleurs.
4. **Des entiers dans la boucle**, en virgule fixe ; les flottants restent dehors.
5. **Seulement là où ça compte** : chaque objet à sa portée, ligne par ligne ; une racine évitée quand le carré
   suffit.
6. **Ce qui change lentement, à plus basse résolution** : une couleur par bloc de 4 × 4.
7. **Écrire le canevas directement** (`canvas.data()`, ou le crayon, `fx::Pen`).
8. **Sans état, par hachage** : la position d’une particule calculée depuis le temps et un hachage de son cycle ne
   coûte rien à rejouer.
9. **En dernier, une grille plus grossière** : elle change l’image.

**L’exemple de la lampe à lave** (Megazillo) : treize gouttes de cire, un champ de metaballs. Chaque pixel, chaque
goutte, en flottants avec une division : 14,6 ms. Chaque goutte à sa portée, ligne par ligne, les distances en entiers,
l’inverse depuis une table, la couleur depuis une table de 1 024 niveaux, le canevas écrit directement : **5,8 ms**, à
pleine résolution.

## La mesure, en trois étages

Du moins cher au plus lourd :

| Étage | Commande | Ce qu’il dit |
|---|---|---|
| 1. le PC | `tools/bench_effects.py <projet> [effet…]` | si les images ont changé depuis le dernier commit, et le temps avant et après ; le PC est 40 à 200 fois plus rapide : il compare deux versions, il ne donne pas le budget |
| 2. une carte de la puce | `tools/bench_effects.py <projet> [effet…] --port /dev/ttyUSB0` | le temps de calcul seul sur la puce, et si elle dessine les mêmes images que le PC ; environ 15 % sous le temps dans la boucle de l’appareil |
| 3. l’afficheur | `effect_timing: true`, puis `tools/measure_effects.py <yaml> [effet…]` (`--mode <mode>…` pour la vue d’un mode) | le temps de dessin dans la vraie boucle, et les passages qui ont rattrapé des pas |

Le deuxième étage flashe la carte : une carte de test, jamais un afficheur en service. Le troisième demande de flasher
un firmware de mesure, puis de remettre le firmware habituel, construit depuis le dernier commit. Megazillo a un fichier
pour ce firmware, `megazillo-timing.yaml`, avec tous les effets du projet : compilé, il dit aussi si tout tient dans la
flash. Le détail des deux premiers : [Un effet, pas à pas](/fr/dev/custom/component-effect#_4-le-mesurer).

## Vérifier

Une optimisation d’un effet existant garde ses pixels. La règle qui les garde : calculer une fois ce qui ne dépend que
d’une ligne, d’une colonne ou de l’image, **avec la même expression flottante, ses termes dans le même ordre**. Puis
`bench_effects.py` dit `same` pour chaque effet, les témoins de pixels ne bougent pas, et `test mirror` ne montre aucune
différence.

Une optimisation qui apprend quelque chose de nouveau s’ajoute à la fiche du socle.
