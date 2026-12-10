# The simulator page

The simulator’s page (`http://localhost:<port>`, 8773 for Megazillo) shows the display and its mirror, and gathers
what you need to try it without hardware. Its cards:

| Card | Role |
|---|---|
| the display | the simulated device’s frame, in the project’s LED look, and that of the page’s mirror |
| **Inputs** | the Home Assistant values the modes read, one card per mode, set by hand (the weather's temperatures as numbers, any other value as text: a state, a timestamp); a simulator connected to Home Assistant gets them from it |
| **Test bench** | a type tried with its options |
| **Capabilities** | each capability present or not, and its values |
| **Extensions** | the extensions’ entities, as Home Assistant sees them |
| **Tests** | the states hard to bring about: restart, OTA, offline |
| **LED look** | the LEDs’ rendering, tried live |

## The test bench

The bench redefines, on the simulated device and on the page’s mirror:

- **an effect** by its type (it is tried under the name `lab`);
- **a screen** by its slot;
- **a mode’s view**.

The forms come from the catalogue of `config.json`: each compiled type, and its options described from its schema
([Options](/dev/custom/component-options)). A value outside the schema’s bounds is refused. The bench offers **all**
the types of the project’s components, even those the YAML does not use. A trial stays after a `restart`; `back to the
YAML` restarts without it. The Home Assistant cards with the `simulator:` option have the same bench, folded under the
display.

**The time.** The **time** row changes the time shown by the simulated device: a date and a time, then it runs on
(`23:59:50` to see midnight); `real time` to go back. Only the time shown moves, the steps keep the PC’s clock; the
change takes effect at the same step on the device and on the linked mirrors.

**The E1.31 sources.** The **E1.31** row has two built-in sources, without a separate tool: a pattern (`grid`,
`plasma`, `gradient`, `chase`, `universes`, `solid` and its colour) at 30 frames a second, with a priority. The display
goes into stream mode by itself; at equal priority, source 1 wins (its CID is lower). `stop` sends the end of the
stream.

## Capabilities and Extensions

The **Capabilities** card lists the capabilities the YAML enables. Each can be present or not, and has its controls:
the tilt and a tap for `motion`, the sound level for `mic`, the light for `light`, the presence, the SD card to insert
or remove. An effect that uses a capability can thus be tried without the hardware.

The **Extensions** card shows the extensions’ entities as Home Assistant sees them, with their values. The declared
settings (⚙) and the other editable entities are set from the page, as Home Assistant would; a declared setting is
kept from one restart to the next.

The **setup assistants** are run from the **Setup** tab of the display’s page (`http://localhost:<web_port>/#setup`);
the Capabilities card leads there.

## The tests

| Button | What it plays |
|---|---|
| `restart` | the start, then the mode |
| `restart without time (10 s)` | the waiting screen |
| `OTA ok`, `OTA error` | an 8 s update, successful (then a restart) or failing at 60 % (then back to the mode) |
| `offline` | the mirror’s offline screen, like a card in front of an absent device |
| `hide the relayed frames` | in stream mode, the mirror’s `stream_remote` screen |

## The LED look

The **LED look** card tries the rendering live (each LED’s window, the grid, the glow, the smoked acrylic) and gives
the `"led"` line to copy into the project’s `simulator.json`. The same rendering serves the Home Assistant card and
the illustrations.
