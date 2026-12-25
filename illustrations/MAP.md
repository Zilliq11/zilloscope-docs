# Illustration map

Every illustration of the site: what it shows, where it is used, how it is made, and what in the
`zilloscope-sdk` repository it depends on. When something changes there, this map says what to regenerate; ask a
Claude session "regenerate the illustrations affected by <the change>" and it starts here.

**Keep it up to date in the same change as the pages**: a new image, a new diagram, an image used by one more page
or no longer used. `npm test` (`scripts/check-illustrations.mjs`) compares this map with the site and lists what
differs.

How to read the tables:

- **Image**: its path under `public/media/`, without extension. A recording has an animated `.webp` and a still
  `.png`; the pages show the `.webp`.
- **Used in**: the pages, by their English path (the French twin is included). `index` is the home page
  (`ZsHome.vue`, `ZsVisual.vue`), `_stubs` the "under construction" pages (`ZsConstruction.vue`), `—` nowhere.
- **Depends on**: paths in `zilloscope-sdk`. `E/` is `projects/megazillo/esphome/components/megazillo_effects/`,
  `S/` is `projects/megazillo/esphome/components/megazillo_screens/`.

## How each kind is made

| Kind | Made by | To regenerate |
|---|---|---|
| Recording of a display | `illustrations/<project>.yaml` (the list), drawn by `web/simulator/tools/illustrate.ts` in `zilloscope-sdk` | [Recordings](#regenerating-recordings) |
| Recording in which something happens (a drawing, a value that changes) | `scripts/live-recordings.ts`, on the same simulator | [Recordings](#regenerating-recordings) |
| Diagram or mock-up in a page | inline SVG in the page and its French twin, `zs-diagram-*` classes (`.vitepress/theme/style.css`) | edit both pages, check in light and dark mode |
| Mock-up of the home page | Vue in `.vitepress/theme/ZsVisual.vue` and `ZsHome.vue` | edit the component; data and code excerpts are copied from `zilloscope-sdk` |
| Screenshot of Home Assistant | the Megazillo simulator in a real Home Assistant, `scripts/ha-dashboard.py` | [Home Assistant screenshots](#regenerating-home-assistant-screenshots) |
| Screenshot of the display's web page | the page Megazillo's simulator serves, in a driven Chrome, dark and light | [Web page screenshots](#regenerating-web-page-screenshots) |
| Social card | `scripts/social-card.py` | the command in `README.md` |

Every recording of Megazillo also depends on what draws them all: `projects/megazillo/esphome/devices/megazillo.yaml`
(names, options, seed, size), the core (`components/zilloscope/`), the fonts (`components/zilloscope_fonts/`), the
LED look (`web/common/display.ts`, `devices/megazillo.simulator.json`) and the recording tools
(`web/simulator/tools/record.ts`, `make_gif.py`, `illustrate.ts`). The manifest
(`illustrations/megazillo.manifest.json`) notices all of these: `npm run illustrate` only redraws what changed.

## What to regenerate when zilloscope-sdk changes

| Change in zilloscope-sdk | Regenerate | Also check |
|---|---|---|
| an effect (`E/<effect>.cpp`) or its options in `megazillo.yaml` | its `megazillo/effects/…`, and `megazillo/home/…` for aurora, matrix, sunset | the social cards, if `home/sunset` changed |
| a screen (`S/<screen>.cpp`, `S/style.cpp`) | its `megazillo/screens/…`, the scenarios that show it | the dashboard screenshots, if the card shows it |
| the notification screen (`S/notification.cpp`), its speed or its font | `megazillo/notifications/…` | `DOORBELL` frame times in `ZsHome.vue`; the figures of `user/home-assistant/notifications` (11 characters, 64 px/s, 4 s) |
| an effect of the Zillominee (`projects/zillominee/esphome/components/zillominee_effects/`) or its options in `zillominee.yaml` | its `zillominee/effects/…` (`npm run illustrate -- zillominee`) | — |
| a view (`S/clock_view.cpp`, `S/weather_view.cpp`, `S/weather_icons.cpp`, `S/media_view.cpp`, `S/tiles_view.cpp`, `S/flights_view.cpp`) | `megazillo/views/…`, `zillominee/cover` for the Zillominee's | — |
| the lifecycle or the stream (`components/zilloscope/controller.cpp`) | `megazillo/scenarios/…` | — |
| the LED look (`web/common/display.ts`, `megazillo.simulator.json`) | every recording (`npm run illustrate` does it alone) | the social cards |
| the dashboard (`projects/megazillo/home-assistant/dashboard.py`) | the dashboard YAML of the pages, the dashboard screenshots | — |
| the card (`web/card/`) | the dashboard screenshots | — |
| the entity names in `megazillo.yaml` | `ZsVisual:entities`, the dashboard screenshots | the entity tables of the pages (text) |
| the skills `/setup` writes (their templates, `.claude/setup/templates/`) | `ZsVisual:agent` (`SKILLS`) | — |
| `E/plasma.cpp` | `ZsVisual:code`, `ZsVisual:editor` (code excerpts) | — |
| `tools/new_display.py` | `ZsVisual:terminal` (its output) | — |
| the add-on's options, name, description or version (`addon/zilloscope_cast/config.yaml`, `translations/`) | the add-on screenshots (`home-assistant/cast-…`) | the option tables of `user/home-assistant/cast-addon` (text) |
| the display's web page (`web/embed/`), its tabs or the setup assistants (`components/*/…_setup.cpp`) | the web page screenshots (`web/…`) | the tab tables of `user/web/overview` (text) |
| Home Assistant's interface (labels, layout) | the mock-ups of `user/home-assistant/device` and `card`, the dashboard and add-on screenshots | — |

## Recordings of Megazillo

| Image | Shows | Used in | Depends on |
|---|---|---|---|
| `megazillo/effects/fire` | the fire effect | `user/projects/megazillo`, `user/projects/megazillo-effects` | `E/fire.cpp` |
| `megazillo/effects/fire-fine` | fire, 1 × 1 cells (`fire_fine`) | `user/projects/megazillo-effects` | `E/fire.cpp` |
| `megazillo/effects/fire-coarse` | fire, 4 × 4 cells (`fire_coarse`) | `user/projects/megazillo-effects` | `E/fire.cpp` |
| `megazillo/effects/bubbles` | the bubbles effect | `user/projects/megazillo-effects` | `E/bubbles.cpp` |
| `megazillo/effects/snow` | the snow effect | `user/projects/megazillo-effects` | `E/snow.cpp` |
| `megazillo/effects/matrix` | the matrix effect | `user/projects/megazillo-effects` | `E/matrix.cpp` |
| `megazillo/effects/trees` | the trees effect | `user/projects/megazillo-effects` | `E/trees.cpp` |
| `megazillo/effects/aliens` | the aliens effect | `user/start/everyday-use`, `index`, `user/projects/megazillo-effects` | `E/aliens.cpp` |
| `megazillo/effects/aurora` | the aurora effect | `index`, `user/projects/megazillo`, `user/projects/megazillo-effects` | `E/aurora.cpp` |
| `megazillo/effects/warp` | the warp effect | `user/projects/megazillo-effects` | `E/warp.cpp`, `E/warp_stars.h` |
| `megazillo/effects/sunset` | the sunset effect | `user/home-assistant/automations`, `user/projects/megazillo`, `user/projects/megazillo-effects` | `E/sunset.cpp` |
| `megazillo/effects/plasma` | the plasma effect | `index`, `user/projects/megazillo-effects` | `E/plasma.cpp` |
| `megazillo/effects/aquarium` | the aquarium effect | `user/projects/megazillo-effects` | `E/aquarium.cpp` |
| `megazillo/effects/aquarium-full` | the aquarium_full effect (a variant of `aquarium`, its options in `megazillo.yaml`) | `user/projects/megazillo`, `user/projects/megazillo-effects` | `E/aquarium.cpp` |
| `megazillo/effects/crystals` | the crystals effect | `user/projects/megazillo-effects` | `E/crystals.cpp` |
| `megazillo/effects/matrix-origin` | the matrix_origin effect (a variant of `matrix`, its options in `megazillo.yaml`) | `user/projects/megazillo-effects` | `E/matrix.cpp` |
| `megazillo/effects/hyperspace` | the hyperspace effect (a variant of `warp`, its options in `megazillo.yaml`) | `user/projects/megazillo-effects` | `E/warp.cpp`, `E/warp_stars.h` |
| `megazillo/effects/warp-tunnel` | the warp_tunnel effect (a variant of `warp`, its options in `megazillo.yaml`) | `user/projects/megazillo-effects` | `E/warp.cpp`, `E/warp_stars.h` |
| `megazillo/effects/warp-rainbow` | the warp_rainbow effect (a variant of `warp`, its options in `megazillo.yaml`) | `user/projects/megazillo-effects` | `E/warp.cpp`, `E/warp_stars.h` |
| `megazillo/effects/warp-ludicrous` | the warp_ludicrous effect (`ludicrous: tour`, its first jump up to the tunnel of tartan) | `user/projects/megazillo-effects` | `E/warp*` |
| `megazillo/effects/sunset-cycle` | the sunset_cycle effect (a variant of `sunset`, its options in `megazillo.yaml`) | `user/projects/megazillo-effects` | `E/sunset.cpp` |
| `megazillo/effects/sunset-city` | the sunset_city effect (a variant of `sunset`, its options in `megazillo.yaml`) | `user/projects/megazillo`, `user/projects/megazillo-effects` | `E/sunset.cpp` |
| `megazillo/effects/sunset-sea` | the sunset_sea effect (a variant of `sunset`, its options in `megazillo.yaml`) | `user/projects/megazillo-effects` | `E/sunset.cpp` |
| `megazillo/effects/sunset-all` | the sunset_all effect (a variant of `sunset`, its options in `megazillo.yaml`) | `user/projects/megazillo-effects` | `E/sunset.cpp` |
| `megazillo/effects/plasma-lava` | the plasma_lava effect (a variant of `plasma`, its options in `megazillo.yaml`) | `user/projects/megazillo`, `user/projects/megazillo-effects` | `E/plasma.cpp` |
| `megazillo/effects/plasma-neon` | the plasma_neon effect (a variant of `plasma`, its options in `megazillo.yaml`) | `user/projects/megazillo-effects` | `E/plasma.cpp` |
| `megazillo/effects/marbles` | the marbles effect, the display moved (record.ts `motion`: tilted, laid flat, tapped) | `user/projects/megazillo-effects` | `E/marbles.cpp` |
| `megazillo/effects/bricks` | the bricks effect (a brick breaker, 12 s from the start of a level) | `user/projects/megazillo`, `user/projects/megazillo-effects` | `E/bricks.cpp`, `components/zilloscope_fx/brick_game.cpp` |
| `megazillo/effects/bricks-duel` | the bricks_duel effect (style `duel`) | `user/projects/megazillo-effects` | `E/bricks.cpp`, `components/zilloscope_fx/brick_game.cpp` |
| `megazillo/effects/bricks-pictures` | the bricks_pictures effect (style `pictures`) | `user/projects/megazillo-effects` | `E/bricks.cpp`, `components/zilloscope_fx/brick_game.cpp` |
| `megazillo/effects/life` | the life effect (the Game of Life, 12 s from the start of a board) | `user/projects/megazillo-effects` | `E/life.cpp`, `components/zilloscope_fx/life.cpp` |
| `megazillo/effects/life-mandala` | the life_mandala effect (style `mandala`) | `user/projects/megazillo-effects` | `E/life.cpp`, `components/zilloscope_fx/life.cpp` |
| `megazillo/effects/life-machines` | the life_machines effect (style `machines`) | `user/projects/megazillo-effects` | `E/life.cpp`, `components/zilloscope_fx/life.cpp` |
| `megazillo/effects/plumber` | the plumber effect (a platform game, 12 s from the start of a level) | `user/projects/megazillo-effects` | `E/plumber.cpp` |
| `megazillo/effects/meteors` | the meteors effect (a ship in a field of rocks, 14 s from the start of a wave) | `user/projects/megazillo-effects` | `E/meteors.cpp`, `components/zilloscope_fx/rock_game.cpp` |
| `megazillo/effects/meteors-neon` | the meteors_neon effect (style `neon`) | `user/projects/megazillo-effects` | `E/meteors.cpp`, `components/zilloscope_fx/rock_game.cpp` |
| `megazillo/effects/meteors-relief` | the meteors_relief effect (style `relief`) | `user/projects/megazillo-effects` | `E/meteors.cpp`, `components/zilloscope_fx/rock_game.cpp` |
| `megazillo/effects/meteors-deep` | the meteors_deep effect (style `deep`) | `user/projects/megazillo-effects` | `E/meteors.cpp`, `components/zilloscope_fx/rock_game.cpp` |
| `megazillo/effects/shooter` | the shooter effect (a side-scrolling shooter, 11 s from the start of a raid) | `user/projects/megazillo-effects` | `E/shooter.cpp` |
| `megazillo/effects/shooter-shadows` | the shooter_shadows effect (style `shadows`) | `user/projects/megazillo-effects` | `E/shooter.cpp` |
| `megazillo/effects/train` | the train effect (trains seen from outside, 6 s from the start of the tour) | `user/projects/megazillo-effects` | `E/train.cpp` |
| `megazillo/effects/train-steam` | the train_steam effect (style `steam`) | `user/projects/megazillo-effects` | `E/train.cpp` |
| `megazillo/effects/train-bullet` | the train_bullet effect (style `bullet`) | `user/projects/megazillo-effects` | `E/train.cpp` |
| `megazillo/effects/train-freight` | the train_freight effect (style `freight`) | `user/projects/megazillo-effects` | `E/train.cpp` |
| `megazillo/effects/train-night` | the train_night effect (style `night`) | `user/projects/megazillo-effects` | `E/train.cpp` |
| `megazillo/effects/train-frontier` | the train_frontier effect (style `frontier`) | `user/projects/megazillo-effects` | `E/train.cpp` |
| `megazillo/effects/train-metro` | the train_metro effect (style `metro`) | `user/projects/megazillo-effects` | `E/train.cpp` |
| `megazillo/effects/bombers` | the bombers effect (four players in a maze, 12 s from the start of a round) | `user/projects/megazillo-effects` | `E/bombers.cpp` |
| `megazillo/effects/bombers-dark` | the bombers_dark effect (style `dark`) | `user/projects/megazillo-effects` | `E/bombers.cpp` |
| `megazillo/effects/screensavers-pipes` | the screensavers effect, style `pipes`: pipes that fill the space | `user/projects/megazillo-effects` | `E/screensavers.cpp`, `E/screensavers_pipes.cpp` |
| `megazillo/effects/screensavers-flying` | the screensavers effect, style `flying`: winged television sets | `user/projects/megazillo-effects` | `E/screensavers.cpp`, `E/screensavers_flying.cpp` |
| `megazillo/effects/screensavers-lines` | the screensavers effect, style `lines`: shapes that bounce, and their echoes | `user/projects/megazillo-effects` | `E/screensavers.cpp`, `E/screensavers_lines.cpp` |
| `megazillo/effects/screensavers-logo` | the screensavers effect, style `logo`: the logo that bounces | `user/projects/megazillo-effects` | `E/screensavers.cpp`, `E/screensavers_logo.cpp` |
| `megazillo/effects/screensavers-maze` | the screensavers effect, style `maze`: the walk in the maze | `user/projects/megazillo-effects` | `E/screensavers.cpp`, `E/screensavers_maze.cpp` |
| `megazillo/effects/screensavers-skyline` | the screensavers effect, style `skyline`: the town's windows | `user/projects/megazillo-effects` | `E/screensavers.cpp`, `E/screensavers_skyline.cpp` |
| `megazillo/effects/marble-run` | the marble_run effect (the whole machine) | `user/projects/megazillo-effects` | `E/marble_run.cpp` |
| `megazillo/effects/marble-run-neon` | the marble_run_neon effect (`neon`) | `user/projects/megazillo-effects` | `E/marble_run.cpp` |
| `megazillo/effects/marble-run-close-up` | the marble_run_close_up effect (style `close_up`: a marble from the lift to the see-saw) | `user/projects/megazillo-effects` | `E/marble_run.cpp` |
| `megazillo/effects/fireworks` | the fireworks effect (the first shells of a show, over the town) | `user/projects/megazillo-effects` | `E/fireworks.cpp` |
| `megazillo/effects/fireworks-new-year` | the fireworks_new_year effect (`new_year`: the countdown, then the wishes) | `user/projects/megazillo-effects` | `E/fireworks.cpp` |
| `megazillo/effects/fireworks-close-up` | the fireworks_close_up effect (`close_up`) | `user/projects/megazillo-effects` | `E/fireworks.cpp` |
| `megazillo/effects/racer` | the racer effect (style `coast`: the car, from the start of a stage) | `user/projects/megazillo-effects` | `E/racer.cpp` |
| `megazillo/effects/racer-motorbike` | the racer_motorbike effect (`vehicle: motorbike`, in the desert) | `user/projects/megazillo-effects` | `E/racer.cpp` |
| `megazillo/effects/racer-formula` | the racer_formula effect (`vehicle: formula`: the lights, the start, the first cars overtaken) | `user/projects/megazillo-effects` | `E/racer.cpp` |
| `megazillo/effects/gold-runner` | the gold_runner effect (the glacier, from the start of the level, a guard in a hole) | `user/projects/megazillo-effects` | `E/gold_runner*` |
| `megazillo/effects/gold-runner-retro` | the gold_runner_retro effect (`style: retro`, the level of the mine) | `user/projects/megazillo-effects` | `E/gold_runner*` |
| `megazillo/effects/lightbikes` | the lightbikes effect (style `above`, from the start of a round) | `user/projects/megazillo-effects` | `E/lightbikes*` |
| `megazillo/effects/lightbikes-arena` | the lightbikes_arena effect (`style: arena`, from the start of a round) | `user/projects/megazillo-effects` | `E/lightbikes*` |
| `megazillo/effects/lightbikes-behind` | the lightbikes_behind effect (`style: behind`, from the start of a round) | `user/projects/megazillo-effects` | `E/lightbikes*` |
| `megazillo/effects/speedster` | the speedster and speedster_course effects (the side view: the large hare, then the small one, a loop in each of the four zones) | `user/projects/megazillo-effects` | `E/speedster*` |
| `megazillo/effects/speedster-pipe` | the speedster_pipe effect (`style: pipe`, seen from behind, in each of the four zones) | `user/projects/megazillo-effects` | `E/speedster*` |
| `megazillo/effects/blocks` | the blocks effect (two animals who play falling blocks, a stretch of a game) | `user/projects/megazillo-effects` | `E/blocks*` |
| `megazillo/effects/demons` | the demons effect (a soldier alone against demons, seen through his eyes, the start of a map in the moon base) | `user/projects/megazillo-effects` | `E/demons*` |
| `megazillo/effects/tiny-racers-cars` | the tiny_racers effect (four tiny racers seen from above: the cars, in each of their four places) | `user/projects/megazillo-effects` | `E/tiny_racers*` |
| `megazillo/effects/tiny-racers-boats` | the tiny_racers effect (the boats, in the bath, then on the pond) | `user/projects/megazillo-effects` | `E/tiny_racers*` |
| `megazillo/effects/tiny-racers-planes` | the tiny_racers effect (the planes, in the bedroom, then over the garden) | `user/projects/megazillo-effects` | `E/tiny_racers*` |
| `megazillo/effects/muncher` | the muncher effect (a hungry hero in a maze, hunted by four pursuers, a moment in each of the four worlds) | `user/projects/megazillo-effects` | `E/muncher*` |
| `megazillo/effects/muncher-retro` | the muncher_retro effect (`style: retro`, a moment in each of the four worlds) | `user/projects/megazillo-effects` | `E/muncher*` |
| `megazillo/effects/artillery` | the artillery effect (two teams of moles who shoot at each other, the first two shots of a battle in the canyon) | `user/projects/megazillo-effects` | `E/artillery*` |
| `megazillo/effects/crossing` | the crossing effect (animals who cross roads, rails and rivers by themselves, the start of a round in the country) | `user/projects/megazillo-effects` | `E/crossing*` |
| `megazillo/effects/dungeon` | the dungeon effect (`speed: 2`, four adventurers in a dungeon, seen through their eyes, from the start of a level in the temple to its first fight) | `user/projects/megazillo-effects` | `E/dungeon*`, `E/stones.h` |
| `megazillo/effects/storm-window` | the storm effect (behind a window, the city out of focus, the drops and the cat) | `user/projects/megazillo-effects` | `E/storm*` |
| `megazillo/effects/storm-street` | the storm effect (in the street, the shops, the umbrellas and a car) | `user/projects/megazillo-effects` | `E/storm*` |
| `megazillo/effects/storm-sea` | the storm effect (at sea, the lighthouse, the boat and two strikes of lightning) | `user/projects/megazillo-effects` | `E/storm*` |
| `megazillo/effects/vu-meter` | the vu_meter effect (`finish: cream`), a sound that grows, then silence (record.ts `sound`) | `user/home-assistant/voice-assistant`, `user/projects/megazillo-effects` | `E/vu_meter*` |
| `megazillo/effects/vu-meter-cassette` | the vu_meter_cassette effect, the same sound | `user/projects/megazillo-effects` | `E/vu_meter*` |
| `megazillo/effects/demo` | the demo effect (`chapter: copper`, the copper bars around the name, the words that go by) | `user/projects/megazillo-effects` | `E/demo.*`, `E/demo_*` |
| `megazillo/effects/demo-pc` | the demo_pc effect (`speed: 2`, the plate under its two lamps, then the cloud of dots) | `user/projects/megazillo-effects` | `E/demo.*`, `E/demo_*` |
| `megazillo/effects/rescue` | the rescue effect (`speed: 2`, the clockworks, the ice caves, the old mine, then under the garden: two bombs, a ramp, the way home) | `user/projects/megazillo-effects` | `E/rescue*` |
| `megazillo/effects/koi-day` | the koi effect (`style: day`, the carps of a pond in summer, the lines of light, the dragonfly) | `user/projects/megazillo-effects` | `E/koi*` |
| `megazillo/effects/koi-night` | the koi effect (`style: night`, the same pond under the lanterns and the moon) | `user/projects/megazillo-effects` | `E/koi*` |
| `megazillo/effects/orrery` | the orrery effect (from the whole Solar System down to Saturn, then down to Jupiter) | `user/projects/megazillo-effects` | `E/orrery*` |
| `megazillo/effects/orrery-orbit` | the orrery effect (`style: orbit`, `planet: earth`, by day, then as night falls and the cities light up) | `user/projects/megazillo-effects` | `E/orrery*` |
| `megazillo/effects/getaway` | the getaway effect (`district: downtown`, the chase by day, the helicopter, the leap over the road block) | `user/projects/megazillo-effects` | `E/getaway*` |
| `megazillo/effects/getaway-dynamic` | the getaway effect (`zoom_level: dynamic`, `time: cycling`, from the start of the car to full speed, the view that goes up) | `user/projects/megazillo-effects` | `E/getaway*` |
| `megazillo/effects/fretboard` | the fretboard effect (`stage: club`, a riff, then `stage: arena`, the chorus of the blue neck) | `user/projects/megazillo-effects` | `E/fretboard*` |
| `megazillo/effects/fretboard-horizontal` | the fretboard effect (`orientation: horizontal`, `stage: festival`, a riff, then `stage: club`, the chorus of the blue neck) | `user/projects/megazillo-effects` | `E/fretboard*` |
| `megazillo/effects/war-room` | the war_room effect (the end of the alert, the missiles over the world, the flash and the cloud) | `user/projects/megazillo-effects` | `E/war_room*` |
| `megazillo/effects/war-room-cinema` | the war_room_cinema effect (the countdown, the launch, the blast over the city) | `user/projects/megazillo-effects` | `E/war_room*` |
| `megazillo/effects/war-room-archive` | the war_room_archive effect (the leader, the launch, the cloud) | `user/projects/megazillo-effects` | `E/war_room*` |
| `megazillo/effects/ducks` | the ducks effect (two of the things that happen on the pond, by day and at sunset) | `user/projects/megazillo-effects` | `E/ducks*`, `E/toon*` |
| `megazillo/effects/ducks-bath` | the ducks_bath effect (the bathtub, then the large wave) | `user/projects/megazillo-effects` | `E/ducks*`, `E/toon*` |
| `megazillo/effects/ducks-dance` | the ducks_dance effect (three moves of the troupe) | `user/projects/megazillo-effects` | `E/ducks*`, `E/toon*` |
| `megazillo/effects/ducks-squadron` | the ducks_squadron effect (the loops by day, the duck under its balloons at sunset) | `user/projects/megazillo-effects` | `E/ducks*`, `E/toon*` |
| `megazillo/effects/ducks-popart` | the ducks_popart effect (the portraits, then the change of inks) | `user/projects/megazillo-effects` | `E/ducks*`, `E/toon*` |
| `megazillo/effects/llamas` | the llamas effect (a fall in the smoke, the jet of water on the glass) | `user/projects/megazillo-effects` | `E/llamas*` |
| `megazillo/effects/llamas-wool` | the llamas_wool effect (the gallop, the head that turns and spits) | `user/projects/megazillo-effects` | `E/llamas*` |
| `megazillo/effects/llamas-weaving` | the llamas_weaving effect (the fall, the llama in its hat and its jet of water) | `user/projects/megazillo-effects` | `E/llamas*` |
| `megazillo/effects/beach` | the beach effect (the cove, Nessie at the end of the day) | `user/projects/megazillo-effects` | `E/beach*`, `E/toon*` |
| `megazillo/effects/beach-sky` | the beach_sky effect (the lagoon from above, Nessie comes up) | `user/projects/megazillo-effects` | `E/beach*`, `E/toon*` |
| `megazillo/effects/beach-waterline` | the beach_waterline effect (half in the water, Nessie seen whole) | `user/projects/megazillo-effects` | `E/beach*`, `E/toon*` |
| `megazillo/home/aurora` | aurora, a 12 s seamless loop: background of the home page | `index` | `E/aurora.cpp` |
| `megazillo/home/matrix` | matrix, a 12 s seamless loop: background of the home page | `index` | `E/matrix.cpp` |
| `megazillo/home/sunset` | sunset, a 12 s seamless loop: background of the home page; its still is the social cards' picture | `index` | `E/sunset.cpp` |
| `megazillo/notifications/info` | an info notification, "TAXI" | `user/home-assistant/notifications` | `S/notification.cpp` |
| `megazillo/notifications/warning` | a warning notification, "BUS 5 MIN" | `user/home-assistant/notifications` | `S/notification.cpp` |
| `megazillo/notifications/alert` | an alert notification, "INTRUSION" | `user/home-assistant/notifications` | `S/notification.cpp` |
| `megazillo/notifications/doorbell-en` | the clock, the doorbell notification scrolling through in English, the clock | `user/start/everyday-use`, `user/home-assistant/notifications`, `user/home-assistant/automations`, `index` | `S/notification.cpp`, `S/clock_view.cpp` |
| `megazillo/notifications/doorbell-fr` | the same in French | `user/start/everyday-use`, `user/home-assistant/notifications`, `user/home-assistant/automations`, `index` | `S/notification.cpp`, `S/clock_view.cpp` |
| `megazillo/views/clock` | the clock mode's view | `index`, `user/customize/modes`, `user/projects/index`, `user/projects/megazillo`, `user/start/what-is-zilloscope` | `S/clock_view.cpp` |
| `megazillo/views/weather` | the weather mode's view | `index`, `user/home-assistant/automations`, `user/projects/megazillo`, `user/start/everyday-use` | `S/weather_view.cpp`, `S/weather_icons.cpp` |
| `megazillo/views/weather-conditions` | the same view, six conditions one after the other (sun, rain, storm, snow, fog, a clear night) | `user/customize/modes` | the same |
| `megazillo/views/tiles` | the tiles mode's view, four items in turn, with invented values (`scripts/live-recordings.ts`) | `user/customize/modes`, `user/projects/megazillo` | `S/tiles_view.cpp`, `components/zilloscope_mode_tiles/`, `projects/megazillo/assets/icons/`, the items of `megazillo.yaml` |
| `megazillo/views/tiles-change` | the same view, a counter that goes past its million: the digits roll, then the confetti (`scripts/live-recordings.ts`) | `user/customize/modes` | the same |
| `megazillo/views/paint` | the paint mode, a drawing being made: a house, HELLO, the moon (`scripts/live-recordings.ts`) | `user/customize/modes`, `user/projects/megazillo`, `user/web/paint` | `components/zilloscope_paint/`, `web/common/paint.ts`, `web/common/protocol.ts` |
| `megazillo/views/media` | the media mode's view: a track then a radio, invented, each with its cover (`inputs` of the list; the covers: `illustrations/covers/`, drawn by `scripts/covers.py`) | `user/customize/modes`, `user/home-assistant/automations`, `user/projects/megazillo` | `S/media_view.cpp` |
| `megazillo/views/flights` | the flights mode's view, the radar and the cards (the sky of `megazillo.simulator.json`'s inputs) | `user/customize/modes`, `user/projects/megazillo` | `S/flights_view.cpp`, `components/zilloscope_gfx/radar.cpp`, `components/zilloscope_mode_flights/` |
| `megazillo/views/flights-radar` | the same view, the radar alone (`card: false`) | `user/customize/modes` | the same |
| `megazillo/views/flights-board` | the same view, the departure board (`radar: false`) | `user/customize/modes` | the same |
| `megazillo/views/flights-nearby` | the same view, the radar and the cards, with an invented busy sky (`inputs` of the list): an aircraft about to pass overhead, a light aircraft, an emergency | `user/home-assistant/flights-integration` | the same, `components/zilloscope_mode_flights/flights_contract.h` (the sky's format) |
| `megazillo/screens/splash` | the start screen | `index`, `user/projects/megazillo` | `S/splash.cpp` |
| `megazillo/screens/waiting` | the waiting screen: Wi-Fi, Home Assistant, time | `user/home-assistant/device`, `user/appendix/troubleshooting`, `user/firmware/flash`, `index` | `S/waiting.cpp` |
| `megazillo/screens/ota` | an update's progress | `_stubs`, `index`, `user/appendix/troubleshooting`, `user/firmware/update`, `user/projects/megazillo`, `user/start/everyday-use` | `S/ota_stream.cpp` |
| `megazillo/screens/stream-waiting` | the stream mode, no stream yet | `user/streaming/e131` | `S/ota_stream.cpp` |
| `megazillo/screens/stream-remote` | the card during a stream, without relay | `user/home-assistant/card` | `S/ota_stream.cpp` |
| `megazillo/screens/offline` | the card when the device is offline | `user/home-assistant/card`, `user/appendix/troubleshooting`, `index` | `S/offline.cpp` |
| `megazillo/screens/no-capability` | an effect whose capability is missing: `marbles` without the motion capability, `NO MOTION` | `user/capabilities/overview` | `components/zilloscope/unavailable.cpp` |
| `megazillo/scenarios/boot` | power-on: the splash, the wait, the clock | `user/start/everyday-use`, `index` | `S/splash.cpp`, `S/waiting.cpp`, `controller.cpp` |
| `megazillo/scenarios/ota` | an update from the clock to the reboot | — | `S/ota_stream.cpp`, `controller.cpp` |
| `megazillo/scenarios/stream` | a pixel stream arriving and ending | `user/start/everyday-use`, `user/streaming/e131`, `index` | `S/ota_stream.cpp`, `controller.cpp`, `web/simulator/tools/record.ts` (the pattern) |

## Recordings of the Zillominee

| Image | Shows | Used in | Depends on |
|---|---|---|---|
| `zillominee/cover` | the Zillominee's time view, 35 × 25 | `index`, `user/projects/index`, `user/projects/zillominee` | `projects/zillominee/esphome/`, `illustrations/zillominee.yaml` |
| `zillominee/effects/feu` | the feu effect, 35 × 25 | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/fire.cpp`, `zillominee.yaml` |
| `zillominee/effects/aquarium` | the aquarium effect, 35 × 25 | `user/projects/zillominee`, `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/aquarium.cpp`, `zillominee.yaml` |
| `zillominee/effects/sapin` | the sapin effect, 35 × 25 | `user/projects/zillominee`, `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/sapin.cpp`, `zillominee.yaml` |
| `zillominee/effects/neige` | the neige effect, 35 × 25 | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/snow.cpp`, `zillominee.yaml` |
| `zillominee/effects/aliens` | the aliens effect, 35 × 25 | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/aliens.cpp`, `zillominee.yaml` |
| `zillominee/effects/aurora` | the aurora effect, 35 × 25 | `user/projects/zillominee`, `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/aurora.cpp`, `zillominee.yaml` |
| `zillominee/effects/matrice` | the matrice effect, 35 × 25 | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/matrix.cpp`, `zillominee.yaml` |
| `zillominee/effects/matrice-glyphes` | the matrice_glyphes effect, 35 × 25 | `user/projects/zillominee`, `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/matrix.cpp`, `zillominee.yaml` |
| `zillominee/effects/matrice-origine` | the matrice_origine effect, 35 × 25 | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/matrix.cpp`, `zillominee.yaml` |
| `zillominee/effects/plasma` | the plasma effect, 35 × 25 | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/plasma.cpp`, `zillominee.yaml` |
| `zillominee/effects/plasma-arc-en-ciel` | the plasma_arc_en_ciel effect, 35 × 25 | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/plasma.cpp`, `zillominee.yaml` |
| `zillominee/effects/plasma-lave` | the plasma_lave effect, 35 × 25 | `user/projects/zillominee`, `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/plasma.cpp`, `zillominee.yaml` |
| `zillominee/effects/plasma-neon` | the plasma_neon effect, 35 × 25 | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/plasma.cpp`, `zillominee.yaml` |
| `zillominee/effects/warp` | the warp effect, 35 × 25 | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/warp.cpp`, `zillominee.yaml` |
| `zillominee/effects/hyperespace` | the hyperespace effect, 35 × 25 | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/warp.cpp`, `zillominee.yaml` |
| `zillominee/effects/warp-tunnel` | the warp_tunnel effect, 35 × 25 | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/warp.cpp`, `zillominee.yaml` |
| `zillominee/effects/warp-arc-en-ciel` | the warp_arc_en_ciel effect, 35 × 25 | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/warp.cpp`, `zillominee.yaml` |
| `zillominee/effects/sunset` | the sunset effect, 35 × 25 | `user/projects/zillominee`, `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/sunset.cpp`, `zillominee.yaml` |
| `zillominee/effects/sunset-coucher` | the sunset_coucher effect, 35 × 25 | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/sunset.cpp`, `zillominee.yaml` |
| `zillominee/effects/sunset-ville` | the sunset_ville effect, 35 × 25 | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/sunset.cpp`, `zillominee.yaml` |
| `zillominee/effects/sunset-mer` | the sunset_mer effect, 35 × 25 | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/sunset.cpp`, `zillominee.yaml` |
| `zillominee/effects/briques` | the briques effect, 35 × 25, 12 s from the start of a level | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/bricks.cpp`, `zillominee.yaml` |
| `zillominee/effects/briques-duel` | the briques_duel effect, 35 × 25, 12 s from the start of a level | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/bricks.cpp`, `zillominee.yaml` |
| `zillominee/effects/briques-images` | the briques_images effect, 35 × 25, 12 s from the start of a level | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/bricks.cpp`, `zillominee.yaml` |
| `zillominee/effects/vie` | the vie effect (the Game of Life), 35 × 25, 12 s from the start of a board | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/life.cpp`, `components/zilloscope_fx/life.cpp`, `zillominee.yaml` |
| `zillominee/effects/vie-mandala` | the vie_mandala effect (the Game of Life), 35 × 25, 12 s from the start of a board | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/life.cpp`, `components/zilloscope_fx/life.cpp`, `zillominee.yaml` |
| `zillominee/effects/vie-machines` | the vie_machines effect (the Game of Life), 35 × 25, 12 s from the start of a board | `user/projects/zillominee-effects` | `projects/zillominee/esphome/components/zillominee_effects/life.cpp`, `components/zilloscope_fx/life.cpp`, `zillominee.yaml` |

## Home Assistant screenshots

| Image | Shows | Used in | Depends on |
|---|---|---|---|
| `home-assistant/dashboard-fr` | Megazillo's dashboard in Home Assistant, in French, the aurora effect on the card | `user/home-assistant/dashboard` | `projects/megazillo/home-assistant/dashboard.py`, `web/card/`, Home Assistant's interface |
| `home-assistant/dashboard-en` | the same in English | `user/home-assistant/dashboard` | the same |
| `home-assistant/cast-store-fr` | the app store with its menu open (Check for updates) and Zilloscope Cast alone under Local apps, in French | `user/home-assistant/cast-addon` | `addon/zilloscope_cast/config.yaml` (name, description), Home Assistant's interface |
| `home-assistant/cast-store-en` | the same in English | `user/home-assistant/cast-addon` | the same |
| `home-assistant/cast-config-fr` | the add-on's Configuration tab: Zillominee and Megazillo, the first common options, in French | `user/home-assistant/cast-addon` | `addon/zilloscope_cast/config.yaml` (schema), `translations/fr.yaml`, Home Assistant's interface |
| `home-assistant/cast-config-en` | the same in English | `user/home-assistant/cast-addon` | the same, `translations/en.yaml` |
| `home-assistant/cast-info-fr` | the add-on's Info tab, running: version, description, controls, in French | `user/home-assistant/cast-addon` | `addon/zilloscope_cast/config.yaml` (version, description), Home Assistant's interface |
| `home-assistant/cast-info-en` | the same in English | `user/home-assistant/cast-addon` | the same |

## Web page screenshots

Each one in two files, `-dark` and `-light`, shown in the site's theme of the same name (`{.zs-dark}`,
`{.zs-light}`, `.vitepress/theme/style.css`). The interface of the page is in English: the same images for both
languages.

| Image | Shows | Used in | Depends on |
|---|---|---|---|
| `web/home-dark` | the Home tab, 760 px wide: the display live (the clock), the quick buttons, the Modes section open | `user/web/overview` | `web/embed/src/elements/home/`, `web/embed/src/elements/app.ts` |
| `web/home-light` | the same, light theme | `user/web/overview` | the same |
| `web/paint-dark` | the Paint tab, 1280 px wide: a drawing (a house, HELLO, the moon), the tools, the colours | `user/start/everyday-use`, `user/web/paint` | `web/embed/src/elements/paint/` |
| `web/paint-light` | the same, light theme | `user/start/everyday-use`, `user/web/paint` | the same |
| `web/paint-images-dark` | the same, with the images drawer open on the display's images, the drawing saved | `user/web/paint` | `web/embed/src/elements/paint/paint-files.ts` |
| `web/paint-images-light` | the same, light theme | `user/web/paint` | the same |
| `web/setup-dark` | the Setup tab, 760 px wide: Megazillo's five assistants, none set | `user/web/setup` | `web/embed/src/elements/setup/`, the capabilities of `megazillo.yaml` |
| `web/setup-light` | the same, light theme | `user/web/setup` | the same |
| `web/setup-run-dark` | the motion assistant at its first step, with its live values (cropped) | `user/web/setup` | `components/zilloscope_motion/motion_setup.cpp`, `web/embed/src/elements/setup/` |
| `web/setup-run-light` | the same, light theme | `user/web/setup` | the same |
| `web/logs-dark` | the Logs tab of the Zillominee's page, 760 px wide, with typical log lines (invented: ESPHome's state lines and the core's messages, at their real tags and lines) | `user/web/overview` | `web/embed/src/elements/logs-view.ts`, `web/embed/src/logs.ts` |
| `web/logs-light` | the same, light theme | `user/web/overview` | the same |
| `web/esphome-dark` | the ESPHome tab of the Zillominee's page, 760 px wide: its entities left by the Home tab, its diagnostics | `user/web/overview` | `web/embed/src/elements/esphome-tab.ts` |
| `web/esphome-light` | the same, light theme | `user/web/overview` | the same |

## Diagrams and mock-ups in pages

| Page | Diagrams | Shows | Depends on |
|---|---|---|---|
| `user/home-assistant/overview` | 1 | the display, Home Assistant (entities, services, automations, dashboard and card, the Cast add-on), a phone; native API, E1.31, DLNA | the architecture: `components/zilloscope/`, `addon/`, `web/card/` |
| `user/home-assistant/device` | 1 | mock-up of Settings › Devices & services: the "Discovered" card of Megazillo, Add | Home Assistant's interface |
| `user/home-assistant/voice-assistant` | 1 | a voice command: the display's microphone waits for the wake word → Home Assistant (speech to text, agent, text to speech) → the display's speaker | the YAML of the page (ESPHome's `micro_wake_word`, `voice_assistant`) |
| `user/home-assistant/card` | 2 | mock-ups of the Dashboards page with its ⋮ › Resources menu, and of the Add resource dialog | Home Assistant's interface; the resource address (`tools/deploy_card.py`) |
| `user/streaming/relay-and-dlna` | 1 | the add-on's flow: Home Assistant's Media and a phone (DLNA) → DLNA player → E1.31 relay, another sender → relay; relay → display (E1.31) and card (WebSocket) | `addon/` (relay, cast), the card's `relay` option |

## Mock-ups of the home page

The home page's visuals (`visual:` in `index.md` and `fr/index.md`), drawn by `ZsVisual.vue`. The recordings they show
are in the tables above (`index`).

| Visual | Shows | Depends on |
|---|---|---|
| `ZsVisual:modes` | clock, weather, aurora, in turn | the recordings |
| `ZsVisual:effects` | the aliens effect | the recording |
| `ZsVisual:doorbell` | the doorbell notification, per language | the recordings; `DOORBELL` frame times in `ZsHome.vue` for the story |
| `ZsVisual:stream` | a pixel stream | the recording |
| `ZsVisual:system` | splash, waiting, OTA, offline, in turn | the recordings |
| `ZsVisual:entities` | Home Assistant entities of Megazillo, with values | entity names in `projects/megazillo/esphome/devices/megazillo.yaml` (`ENTITIES`) |
| `ZsVisual:card` | a dashboard with the card, the weather view | the recording |
| `ZsVisual:cast` | casting from a phone, the plasma effect | the recording |
| `ZsVisual:simulator` | the simulator in a browser, the boot scenario | the recording |
| `ZsVisual:code` | an excerpt of the plasma effect's code | `E/plasma.cpp` (`CODE.code`) |
| `ZsVisual:lambda` | a planned YAML lambda | `plans/study-custom-lambdas.md` (not in the code yet; `CODE.lambda`) |
| `ZsVisual:sizes` | the Zillominee and Megazillo side by side | the recordings |
| `ZsVisual:terminal` | creating a display with `tools/new_display.py` | `tools/new_display.py` (its output, `CODE.terminal`) |
| `ZsVisual:editor` | the plasma effect's code in an editor | `E/plasma.cpp` (`CODE.editor`) |
| `ZsVisual:output` | what the editor's code draws: plasma | the recording |
| `ZsVisual:agent` | a coding agent with the skills `/setup` writes | `.claude/setup/templates/` (`SKILLS`) |

## Social cards

`public/social-card-en.png` and `public/social-card-fr.png`: the preview of a link to the site (Open Graph). They show
the logo, the name, the tagline of each language (`DESCRIPTIONS` in `.vitepress/config.ts`) on the still of
`megazillo/home/sunset`. Redraw them with `scripts/social-card.py` (`README.md`) when one of these changes.

## Regenerating recordings

From `zilloscope-sdk`, which writes into this repository (`ZS_DOCS` of its `.env`, `../zilloscope-docs` by
default):

```sh
cd ../zilloscope-sdk
python3 tools/build_wasm.py                  # if the code changed
cd web && npm run illustrate -- megazillo    # only what changed (manifest); "zillominee" for its cover
```

The recordings in which something happens (`tiles`, `tiles-change`, `paint` in `megazillo/views/`) are not in the list nor
in the manifest: draw them again by hand when what they depend on changes, from the same folder:

```sh
npx tsx ../../zilloscope-docs/scripts/live-recordings.ts    # or some of them: paint tiles tiles-change
```

Then look at the changed images in the pages that use them (the tables above), in light and dark mode. If the
doorbell recordings change length, update `DOORBELL` in `ZsHome.vue`: the frame where the notification starts
(`from`), where it ends (`to`), and the frame count (`total`), at 15 frames per second (67 ms a frame).

## Regenerating web page screenshots

Taken on the page that Megazillo's simulator serves (`http://localhost:8783/`, its `web_port`), in a driven Chrome
(the user's global skill `navigateurs-windows`), at a device scale factor of 2, then turned into WebP (quality 88) in
`public/media/web/`.

1. Megazillo's simulator running (skill `simulator` of `zilloscope-sdk`), in the clock mode.
2. The page's theme is its own, kept in the browser: `localStorage['zilloscope-theme']` set to `dark` or `light`,
   then a reload (or the theme button of the header).
3. `home`: window 760 × 880, `#home`, the Modes section open, the others folded.
4. `paint`, `paint-images`: window 1280 × 760, `#paint`; the drawing is made through the page's own cell events
   (`cell-down`, `cell-move`, `cell-up` on `zs-paint-screen`, the tool and colour set on `zs-paint`: synthetic
   pointer events cannot capture the pointer), then saved on the Display store of the drawer.
5. `setup`: window 760 × 880, `#setup`. `setup-run`: the motion capability made present from the Capabilities card of
   the simulator's page (`http://localhost:8773/`), Start on the motion assistant, window 760 × 1500 (no scrollbar),
   cropped to its top 1180 pixels.
6. Afterwards: Cancel the assistant, the motion capability absent again, the clock mode back; delete the saved drawing.
1. `logs`, `esphome`: on the Zillominee's page (`http://zillominee.local/`, the real display), window 760 × 880.
   `esphome` as it is. `logs`: the display writes almost nothing at the INFO level while left alone, so the lines are
   invented and given to the tab (`zs-logs`: `lines = []`, then `add([{when, level, tag, text}, …])`): ESPHome's
   state lines (`'Mode' >> 'effects'`, level verbose) and the core's messages, at their real tags and line numbers.
   A reload of the page clears them.

## Regenerating Home Assistant screenshots

They are taken in the user's Home Assistant, from Megazillo's simulator, with temporary dashboards that are deleted
afterwards. The address of Home Assistant is `ZS_HA_HOST` in the `.env` of `zilloscope-sdk` (never committed). The
skills `simulator` and `card-deploy` of `zilloscope-sdk`, and a driven Chrome (the user's global skill
`navigateurs-windows`), do the work.

1. In `zilloscope-sdk`: `python3 tools/deploy_card.py --dry-run`: the card and `megazillo.js` on Home Assistant
   must be those of the code.
2. Here: `python3 scripts/ha-dashboard.py page` writes the dashboard's YAML into both pages (it runs Megazillo's
   `dashboard.py` in each language).
3. Start Megazillo's simulator (`python3 tools/simulator.py megazillo run`) and check that Home Assistant is connected
   to it (`python3 tools/simulator.py status`).
4. In a Home Assistant tab, with `hass = document.querySelector('home-assistant').hass`:
   - create two dashboards, `zs-doc-fr` and `zs-doc-en`: `lovelace/dashboards/create` with `mode: storage`,
     `show_in_sidebar: false`, `require_admin: true`;
   - save their configurations, the output of `python3 scripts/ha-dashboard.py simulator`, with
     `lovelace/config/save`;
   - start the aurora effect: `hass.callService('esphome', 'megazillo_sim_start_effect', {name: 'aurora'})`.
5. Window 1920 pixels wide, sidebar folded: a full-page screenshot of `/zs-doc-fr/megazillo`. For English, note
   `hass.selectedLanguage`, switch the interface to English (`hass-language-select` event, detail `en`, on the
   `home-assistant` element), take `/zs-doc-en/megazillo`, then switch back to the noted language.
6. `python3 scripts/ha-dashboard.py crop <screenshot> fr` (and `en`) writes `public/media/home-assistant/`.
7. Delete both dashboards (`lovelace/dashboards/delete`), and stop the simulator if it was started for this.

The add-on's screenshots (`cast-store`, `cast-config`, `cast-info`) are taken in the same Home Assistant, with the
add-on installed (skill `cast-addon` of `zilloscope-sdk`). Nothing of the user's Home Assistant shows: the other
apps and the simulators' displays (whose target is the PC's address) are hidden in the page only, and the sidebar
is cropped away. Nothing is saved in Home Assistant.

1. Emulate a 1100 x 760 viewport (`emulate`, `1100x760x1`).
2. `/config/apps/available`: hide every `supervisor-apps-repository` but the first (Local apps), and in it every
   `ha-card` but Zilloscope Cast; hide its `div.installed` badge (`visibility: hidden`); open the `ha-dropdown` menu
   of the header. Screenshot: `store`.
3. `/config/app/local_zilloscope_cast/config`: hide the `ha-list-item-base` rows of the simulators (`Sim ·`).
   Screenshot: `config`.
4. `/config/app/local_zilloscope_cast/info`, once the loading screen is gone. Screenshot: `info`.
5. Switch to English as for the dashboard, redo 2 to 4, then switch back to the noted language and clear the
   emulation.
6. Crop each one, sidebar and scrollbar left out:
   `python3 scripts/crop-screenshot.py <screenshot> public/media/home-assistant/cast-<name>-<language>.webp 57 0 1088 <bottom>`,
   with `<bottom>` 300 for `store`, 700 for `config`, 620 for `info`.
