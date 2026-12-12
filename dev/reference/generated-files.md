# Generated files

Some files are not written by hand: they are drawn from a single source, so that the device, the simulator, the page
and the relay never drift apart. **Change the source, then generate again.**

| File | Source | Written by | Committed |
|---|---|---|---|
| `build/generated/<project>/zilloscope_config.h` | the shared YAML | `tools/gen_config.py` | no |
| `build/generated/<project>/config.json` | the shared YAML | `tools/gen_config.py` | no |
| `components/zilloscope_web/protocol_types.h` | `components/zilloscope_web/protocol.json` | `tools/gen_protocol.py` | yes |
| `web/common/protocol.ts` | `protocol.json` | `tools/gen_protocol.py` | yes |
| `addon/relay/src/protocol.rs` | `protocol.json` | `tools/gen_protocol.py` | yes |
| `components/zilloscope_web/page.html` | `web/embed/` | `npm run embed` | yes |
| `components/zilloscope_fonts/font_*.h` | a TTF font, or one drawn by hand (`assets/fonts/*.txt`) | `tools/make_font.py` | yes |

## From the YAML

`tools/gen_config.py` validates the shared YAML with ESPHome and writes, in `build/generated/<project>/`:

**`zilloscope_config.h`**, compiled into the project’s simulator and mirrors:

- `controller_config()`: the controller’s configuration (project, size, seed, fingerprint, power, universe,
  capabilities, the extensions’ settings);
- `register_types(registry)`: the registration functions of the types the YAML uses;
- the `set_screen`, `add_mode`, `add_effect` calls, the same as those of the code ESPHome generates for the device;
- `register_lab_types(registry)`: the other types of the project’s components, for the bench only (outside the
  configuration and the fingerprint).

**`config.json`**, read by the Node server: the size, the names and icons of the entities (the extensions’ included),
the fingerprint, the test bench’s catalogue (the compiled types and their options, what the YAML configured), and the
features of the display’s page.

`gen_config.py --check` compares these calls with those of the `main.cpp` ESPHome generates for the device, in memory:
a gap means the simulator would not do what the device does ([Configuration and WebAssembly](/dev/tools/config-and-wasm)).

## From the web channel’s description

`components/zilloscope_web/protocol.json` is the one source of the web channel’s numbers: its version (2), the
header’s size (3), the longest message (1,024), the built-in types, the error codes, and the range of types of each
feature (`paint` 16–20, `home` 24–29, `storage` 32–39, `live` 40–42, `setup` 48–55). `tools/gen_protocol.py` writes
its three copies: for the device (`protocol_types.h`), for the page and the simulator (`protocol.ts`), for the relay
(`protocol.rs`).

A number changed in one copy only would still compile and pass its own language’s tests: that is why nothing is changed
by hand. `gen_protocol.py --check` (run by `tests/tools/test_protocol.py`) fails when a copy is not what the source
gives. The ranges are also those the display’s `HELLO` announces ([The web channel](/dev/architecture/web-channel)).

```sh
python3 tools/gen_protocol.py           # writes the three files
python3 tools/gen_protocol.py --check   # writes nothing, fails on a gap
```
