# Les fichiers générés

Certains fichiers ne s’écrivent pas à la main : ils sont tirés d’une source unique, pour que l’appareil, le simulateur,
la page et le relais ne divergent jamais. **On change la source, puis on régénère.**

| Fichier | Source | Écrit par | Commité |
|---|---|---|---|
| `build/generated/<projet>/zilloscope_config.h` | le YAML partagé | `tools/gen_config.py` | non |
| `build/generated/<projet>/config.json` | le YAML partagé | `tools/gen_config.py` | non |
| `components/zilloscope_web/protocol_types.h` | `components/zilloscope_web/protocol.json` | `tools/gen_protocol.py` | oui |
| `web/common/protocol.ts` | `protocol.json` | `tools/gen_protocol.py` | oui |
| `addon/relay/src/protocol.rs` | `protocol.json` | `tools/gen_protocol.py` | oui |
| `components/zilloscope_web/page.html` | `web/embed/` | `npm run embed` | oui |
| `components/zilloscope_fonts/font_*.h` | une police TTF, ou dessinée à la main (`assets/fonts/*.txt`) | `tools/make_font.py` | oui |

## Depuis le YAML

`tools/gen_config.py` valide le YAML partagé avec ESPHome et écrit, dans `build/generated/<projet>/` :

**`zilloscope_config.h`**, compilé dans le simulateur et les miroirs du projet :

- `controller_config()` : la configuration du contrôleur (projet, taille, graine, empreinte, alimentation, univers,
  capabilities, réglages des extensions) ;
- `register_types(registry)` : les fonctions d’enregistrement des types que le YAML utilise ;
- les appels `set_screen`, `add_mode`, `add_effect`, les mêmes que ceux du code généré par ESPHome pour l’appareil ;
- `register_lab_types(registry)` : les autres types des composants du projet, pour le banc seulement (hors de la
  configuration et de l’empreinte).

**`config.json`**, lu par le serveur Node : la taille, les noms et icônes des entités (celles des extensions
comprises), l’empreinte, le catalogue du banc de test (les types compilés et leurs options, ce que le YAML a
configuré), et les fonctions de la page de l’afficheur.

`gen_config.py --check` compare ces appels à ceux du `main.cpp` qu’ESPHome génère pour l’appareil, en mémoire : un
écart veut dire que le simulateur ne ferait pas ce que fait l’appareil
([Configuration et WebAssembly](/fr/dev/tools/config-and-wasm)).

## Depuis la description du canal web

`components/zilloscope_web/protocol.json` est la seule source des numéros du canal web : sa version (2), la taille de
l’en-tête (3), le plus long message (1 024), les types de base, les codes d’erreur, et la plage de types de chaque
fonction (`paint` 16–20, `home` 24–29, `storage` 32–39, `live` 40–42, `setup` 48–55). `tools/gen_protocol.py` en
écrit les trois copies : pour l’appareil (`protocol_types.h`), pour la page et le simulateur (`protocol.ts`), pour le
relais (`protocol.rs`).

Un numéro changé dans une seule copie compilerait et passerait les tests de son propre langage : c’est pourquoi rien
ne se change à la main. `gen_protocol.py --check` (lancé par `tests/tools/test_protocol.py`) échoue quand une copie
n’est pas ce que donne la source. Les plages sont aussi celles qu’annonce le `HELLO` de l’afficheur
([Le canal web](/fr/dev/architecture/web-channel)).

```sh
python3 tools/gen_protocol.py           # écrit les trois fichiers
python3 tools/gen_protocol.py --check   # n’écrit rien, échoue sur un écart
```
