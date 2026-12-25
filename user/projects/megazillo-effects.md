# Megazillo’s effects

Every effect of [Megazillo](/user/projects/megazillo), one by one: what it shows, its image, and what sets it.

Megazillo has 105 effects, made from 46 effect types: one type gives several effects with different options. In
brackets, the options of each one in the YAML.

::: info The images are excerpts
The animations on this page do not show everything. Each one is cut to a few seconds, some join several moments, and the
effects have too many variants (places, styles, colours, random draws) to show them all. They can also have fewer frames
per second than the display, which draws 30, so that the page stays light: on the display, the movement is smoother.
:::

## Fire

Flames pushed by the wind, with sparks (type `fire`). The three effects differ by the size of the squares that draw
the fire.

**`fire`**: squares of 2 × 2 pixels.

![The fire effect](/media/megazillo/effects/fire.webp)

**`fire_fine`** (`block: 1`): one square per pixel, for finer flames.

![The fire_fine effect](/media/megazillo/effects/fire-fine.webp)

**`fire_coarse`** (`block: 4`): large squares of 4 × 4 pixels.

![The fire_coarse effect](/media/megazillo/effects/fire-coarse.webp)

## Bubbles

**`bubbles`**: bubbles of five sizes rise from a sandy floor, among seaweed, and pop at the surface, where rays of
light come down from.

![The bubbles effect](/media/megazillo/effects/bubbles.webp)

## The aquarium

A trip under water (type `aquarium`). The camera glides along a world that loops in 85 seconds: a lit reef, with its
corals, its yellow fish, its anemone and its clownfish; a slope of kelp; then the abyss, with its jellyfish, a crab
and a chest letting out bubbles.

**`aquarium`**: the trip alone.

![The aquarium effect](/media/megazillo/effects/aquarium.webp)

**`aquarium_full`** (`depth: true`, `inhabitants: true`, `life: true`): a dark near plane passes in front, with rays
of light; a wreck, an anglerfish, garden eels and a shoal of silver fish join in, and a sea turtle passes every 45
seconds.

![The aquarium_full effect](/media/megazillo/effects/aquarium-full.webp)

## The village in the snow

**`snow`**: a winter village in the moonlight, under snowflakes pushed by a slow wind. Santa’s sleigh crosses the sky
about every 26 seconds.

![The snow effect](/media/megazillo/effects/snow.webp)

## Snow crystals

**`crystals`**: twenty-two crystals with six arms spin and sway as they fall, in front of a fine snowfall, on a
night-blue sky. A glint lights up in their heart now and then.

![The crystals effect](/media/megazillo/effects/crystals.webp)

## The rain of characters

Green columns falling, each at its own speed (type `matrix`).

**`matrix`**: characters with a white head, whose green trail slowly fades.

![The matrix effect](/media/megazillo/effects/matrix.webp)

**`matrix_origin`** (`style: origin`): the Zillominee’s original effect, made larger: lines falling over a dark green
background, the longer ones faster than the others.

![The matrix_origin effect](/media/megazillo/effects/matrix-origin.webp)

## Christmas trees

**`trees`**: five trees in the snow, at night, with their presents and a star shining on the tallest. Their bulbs
change animation every 8 seconds: they twinkle, chase each other, or go from one colour to the next in waves.

![The trees effect](/media/megazillo/effects/trees.webp)

## Aliens

**`aliens`**: on a purple planet, under a ringed giant, creatures hop, walk or float. About every 26 seconds, a saucer
passes and sweeps the ground with its beam.

![The aliens effect](/media/megazillo/effects/aliens.webp)

## Northern lights

**`aurora`**: a green curtain whose rays end in violet, and a paler one above it, over snowy mountains and pines. It
all reflects in a rippling lake.

![The aurora effect](/media/megazillo/effects/aurora.webp)

## Hyperspace

A flight through the stars (type `warp`). Every 14 seconds, a jump into hyperspace stretches them into streaks and
tints the view blue.

**`warp`**: with a head-up display: a sight, the speed and the heading.

![The warp effect](/media/megazillo/effects/warp.webp)

**`hyperspace`** (`hud: false`): the stars alone, slightly more of them.

![The hyperspace effect](/media/megazillo/effects/hyperspace.webp)

**`warp_tunnel`** (`hud: false`, `tunnel: true`): during the jump, rings rush past around the stars.

![The warp_tunnel effect](/media/megazillo/effects/warp-tunnel.webp)

**`warp_rainbow`** (`hud: false`, `colors: true`): during the jump, each streak takes the colour of its direction.

![The warp_rainbow effect](/media/megazillo/effects/warp-rainbow.webp)

**`warp_ludicrous`** (`ludicrous: tour`): another jump, every 23 seconds, which goes on after light speed. At ridiculous
speed the streaks take on colours; at ludicrous speed they weave a tartan, and the ship rushes down a tunnel of cloth.
Then the brakes, a full stop, and off again. Another tartan at each jump, four of them in turn. The display shows the
name of each speed, the warp factor and its gauge.

![The warp_ludicrous effect](/media/megazillo/effects/warp-ludicrous.webp)

## Sunset

A striped sun, in the style of the 1980s, under a sky going from violet to orange (type `sunset`).

**`sunset`**: the sun behind two mountain ranges, and a magenta grid rolling toward you.

![The sunset effect](/media/megazillo/effects/sunset.webp)

**`sunset_cycle`** (`cycle: true`): the sun goes down behind the horizon and rises again, in 90 seconds; in between,
it is night.

![The sunset_cycle effect](/media/megazillo/effects/sunset-cycle.webp)

**`sunset_city`** (`background: city`): a city in place of the mountains, with windows that light up and go out.

![The sunset_city effect](/media/megazillo/effects/sunset-city.webp)

**`sunset_sea`** (`foreground: sea`): the sea in place of the grid, with the sun’s reflection.

![The sunset_sea effect](/media/megazillo/effects/sunset-sea.webp)

**`sunset_all`** (`cycle: true`, `background: city`, `foreground: sea`): all three at once: the city, the sea, and the
sun that sets and rises again.

![The sunset_all effect](/media/megazillo/effects/sunset-all.webp)

## Plasma

Shapes of colour that slowly change (type `plasma`).

**`plasma`**: the classic plasma, waves in the colours of the rainbow.

![The plasma effect](/media/megazillo/effects/plasma.webp)

**`plasma_lava`** (`style: lava`): a lava lamp: thirteen blobs of wax rise, sink and merge.

![The plasma_lava effect](/media/megazillo/effects/plasma-lava.webp)

**`plasma_neon`** (`style: neon`): only the outlines, in neon lines from magenta to blue.

![The plasma_neon effect](/media/megazillo/effects/plasma-neon.webp)

## Marbles

**`marbles`**: glass marbles roll on green felt when the display is tilted, knock into each other and bounce off the
edges. A tap on the frame makes them jump. The [motion](/user/capabilities/motion) capability is required. In the
image, the display is tilted to the right, then to the left, laid flat and turned in a circle, stood up again, then
tapped.

![The marbles effect](/media/megazillo/effects/marbles.webp)

## The brick breaker

A brick breaker that plays by itself (type `bricks`). A new wall falls into place every 45 seconds; it is always
cleared in time, with the help of extra balls, a wider paddle, a fire ball or lasers.

**`bricks`**: a paddle at the bottom, and four walls in turn.

![The bricks effect](/media/megazillo/effects/bricks.webp)

**`bricks_duel`** (`style: duel`): two paddles at the sides, the wall between them; each one’s score shows behind the
game.

![The bricks_duel effect](/media/megazillo/effects/bricks-duel.webp)

**`bricks_pictures`** (`style: pictures`): the wall is a picture in small bricks, hearts or cats for instance.

![The bricks_pictures effect](/media/megazillo/effects/bricks-pictures.webp)

## The Game of Life

Conway’s Game of Life: cells are born and die according to the number of their neighbours (type `life`). Every 22
seconds, a ring of light clears the board and another one begins.

**`life`**: colonies of five colours grow, meet and take land from each other.

![The life effect](/media/megazillo/effects/life.webp)

**`life_mandala`** (`style: mandala`): a kaleidoscope, whose colours flow from the middle.

![The life_mandala effect](/media/megazillo/effects/life-mandala.webp)

**`life_machines`** (`style: machines`): the famous patterns, in four scenes in turn: two glider guns, the word ZILLO
dissolving, a fleet of spaceships, pulsars hit by gliders.

![The life_machines effect](/media/megazillo/effects/life-machines.webp)

## The platform game

**`plumber`**: a platform game that plays by itself: a new level every 48 seconds, always won, in four worlds in turn
(day, cave, forest and castle).

![The plumber effect](/media/megazillo/effects/plumber.webp)

## The field of rocks

A ship alone among the rocks, that plays by itself (type `meteors`): it aims, dodges, and jumps elsewhere when it is
cornered. A shot rock breaks into smaller ones, and two saucers cross each wave. A new wave comes every 45 seconds; a
ring of light sweeps away what is left of the previous one.

**`meteors`**: bare lines of light, as on the first arcade screens.

![The meteors effect](/media/megazillo/effects/meteors.webp)

**`meteors_neon`** (`style: neon`): coloured tubes over a grid, which every blast bends.

![The meteors_neon effect](/media/megazillo/effects/meteors-neon.webp)

**`meteors_relief`** (`style: relief`): cratered rocks turning in the light, fireballs, and a planet behind.

![The meteors_relief effect](/media/megazillo/effects/meteors-relief.webp)

**`meteors_deep`** (`style: deep`): the same drawing in a world larger than the screen, which follows the ship; a radar
shows the rest.

![The meteors_deep effect](/media/megazillo/effects/meteors-deep.webp)

## The shooter

A side-scrolling shooter that plays by itself (type `shooter`): a new raid every 48 seconds, in four worlds in turn (a
belt of rocks, a hive, the clouds and a foundry). The ship fights its way through the waves, picks up new weapons, then
faces the boss of the world, which one last beam always brings down.

**`shooter`**: shaded sprites in painted worlds.

![The shooter effect](/media/megazillo/effects/shooter.webp)

**`shooter_shadows`** (`style: shadows`): the same game as dark shapes against a bright sky.

![The shooter_shadows effect](/media/megazillo/effects/shooter-shadows.webp)

## The trains

Trains seen from outside, crossing a landscape (type `train`). The camera slides along the cars and comes back; bridges,
towns and stations go by, the day passes in four minutes, from morning to night, and the weather changes. Each train has
its own landscape; the `landscape` option takes any of them through another.

**`train`**: the six trains in turn, 40 seconds each. A cliff passing close by hides the change.

![The train effect](/media/megazillo/effects/train.webp)

**`train_steam`** (`style: steam`): a steam engine and its coaches, by the fields, a village, the sea and a forest.

![The train_steam effect](/media/megazillo/effects/train-steam.webp)

**`train_bullet`** (`style: bullet`): a high-speed train among rice fields, tea and cherry trees, below a volcano.

![The train_bullet effect](/media/megazillo/effects/train-bullet.webp)

**`train_freight`** (`style: freight`): two diesels and a long line of wagons on the great plains, with a storm now and
then.

![The train_freight effect](/media/megazillo/effects/train-freight.webp)

**`train_night`** (`style: night`): an express in the snow, under northern lights.

![The train_night effect](/media/megazillo/effects/train-night.webp)

**`train_frontier`** (`style: frontier`): an old engine and its wooden coaches in a red desert.

![The train_frontier effect](/media/megazillo/effects/train-frontier.webp)

**`train_metro`** (`style: metro`): an elevated line in a city of neon signs, in the rain, always at night.

![The train_metro effect](/media/megazillo/effects/train-metro.webp)

## The bombers

Four players in a maze, who play by themselves (type `bombers`): a new round every 49 seconds, in four arenas in turn (a
garden, ice, a factory and a beach). They break crates with their bombs, pick up what these hide (a longer flame, one
more bomb, quicker boots), trap each other and run from the flames. Each player has two hearts. The line at the top is
the time left: after 24 seconds, blocks fall in a spiral and close the maze, and every round ends with one winner.

**`bombers`**: the maze in broad daylight.

![The bombers effect](/media/megazillo/effects/bombers.webp)

**`bombers_dark`** (`style: dark`): the same rounds in a dark maze, lit by the players’ lamps, the fuses and the
flames.

![The bombers_dark effect](/media/megazillo/effects/bombers-dark.webp)

## The screen savers

Six screen savers of the nineties, on an old tube (type `screensavers`). The one effect in the list, `screensavers`,
plays them all, 45 seconds each, in a new order each round; between two of them, the picture shrinks to a line then a
dot, as when the set was switched off, and opens again on the next one. An option leaves one out, or stays on a single
one (`style`).

**`pipes`**: pipes that grow in every direction, turn at random and fill the space.

![The screensavers effect, pipes saver](/media/megazillo/effects/screensavers-pipes.webp)

**`flying`**: television sets with wings, doughnuts and slices of toast that cross the night.

![The screensavers effect, flying saver](/media/megazillo/effects/screensavers-flying.webp)

**`lines`**: two shapes whose corners bounce on the edges, with their echoes behind them.

![The screensavers effect, lines saver](/media/megazillo/effects/screensavers-lines.webp)

**`logo`**: a logo that bounces and changes colour at each edge. Everybody hopes to see it hit a corner: it does, once each time
it comes round, with fireworks.

![The screensavers effect, logo saver](/media/megazillo/effects/screensavers-logo.webp)

**`maze`**: a walk in a brick maze seen from inside, to the way out, a door of light reached just before the end.

![The screensavers effect, maze saver](/media/megazillo/effects/screensavers-maze.webp)

**`skyline`**: a town at night drawn by its windows alone, which light up one by one, then go out.

![The screensavers effect, skyline saver](/media/megazillo/effects/screensavers-skyline.webp)

## The marble run

A machine that marbles go through, one every 1.3 seconds (type `marble_run`): a lift, a loop, then a see-saw that
shares them out. To the left, a zigzag and four metal bars that light up when a marble bounces on them; to the right, a
jump through a ring, then a big wheel and its bell, or a bowl where the marble goes round down to the hole. A gutter
takes them all back to the lift.

**`marble_run`**: the whole machine, in wood and steel in front of a brick wall.

![The marble_run effect](/media/megazillo/effects/marble-run.webp)

**`marble_run_neon`** (`neon: true`): the same machine in lines of light in the dark, a trail behind each marble.

![The marble_run_neon effect](/media/megazillo/effects/marble-run-neon.webp)

**`marble_run_close_up`** (`style: close_up`): the machine twice as large, a toy in the open air. The display follows a
marble from the lift to the end of the gutter, then another one, which takes another way.

![The marble_run_close_up effect](/media/megazillo/effects/marble-run-close-up.webp)

## The fireworks

A firework show, another one every 45 seconds (type `fireworks`): shells one by one, then in pairs, then over three
fountains, a volley, and five golden willows to end. There are fourteen kinds of shells, among them peonies, rings,
hearts, stars, spirals and smiles.

**`fireworks`**: over a town at night, with its clock tower and its big wheel; the shells light up the roofs, and the
river mirrors the sky.

![The fireworks effect](/media/megazillo/effects/fireworks.webp)

**`fireworks_new_year`** (`new_year: true`): each show opens with a countdown drawn in sparks while the clock reaches
midnight, then HAPPY NEW YEAR written in the sky.

![The fireworks_new_year effect](/media/megazillo/effects/fireworks-new-year.webp)

**`fireworks_close_up`** (`close_up: true`): no town, shells almost twice as large that go over the edges, with longer
trails.

![The fireworks_close_up effect](/media/megazillo/effects/fireworks-close-up.webp)

## The racer

A road race seen from behind, that plays by itself (type `racer`): bends, hills and other vehicles to overtake. The
speed is at the top right; at the top left, the seconds left in the stage, or our position in the race.

**`racer`**: an open car, on a road by the sea with palm trees, in a red desert, in a city at night, then in the
mountains. A stage lasts 45 seconds, and a tunnel leads from one place to the next.

![The racer effect](/media/megazillo/effects/racer.webp)

**`racer_motorbike`** (`vehicle: motorbike`): the same road on a motorbike, whose rider leans in the bends.

![The racer_motorbike effect](/media/megazillo/effects/racer-motorbike.webp)

**`racer_formula`** (`vehicle: formula`): a grand prix on its own circuit: five red lights, a start from the back of the
grid, seven cars to overtake one by one, then the chequered flag.

![The racer_formula effect](/media/megazillo/effects/racer-formula.webp)

## The gold runner

A game of ladders that plays by itself (type `gold_runner`): the runner takes all the gold of a level, climbs, goes along
bars hand over hand, and digs holes in the bricks, where the guards fall. A brick grows back after five seconds, and a
guard still in the hole is lost, then comes back at the top. Once all the gold is taken, a ladder leads out through the
top. Every level is won, in about 25 seconds, then comes the next one.

**`gold_runner`**: the whole level, in four worlds in turn: a mine, a temple, a glacier and a castle. The name of the
level is at the bottom left, the gold taken at the bottom right.

![The gold_runner effect](/media/megazillo/effects/gold-runner.webp)

**`gold_runner_close_up`** (`close_up: true`): the same levels twice as large; the picture goes with the runner.

**`gold_runner_retro`** (`style: retro`): the same levels in flat colours on black, as on a home computer of the
eighties, with a line of score at the bottom.

![The gold_runner_retro effect](/media/megazillo/effects/gold-runner-retro.webp)

## The light bikes

A game of walls that plays by itself (type `lightbikes`): four riders, cyan, orange, pink and green, each leave a wall
of light behind them. Who runs into a wall is out, and their wall burns away; the last one to ride wins. When a round
goes on, the sides of the arena turn red, then close in. A round lasts 25 seconds, the name of the winner included, and
each colour wins as often as the others.

**`lightbikes`**: the whole arena, seen from above.

![The lightbikes effect](/media/megazillo/effects/lightbikes.webp)

**`lightbikes_arena`** (`style: arena`): the same rounds in perspective, from the stands. At the top left, the riders
still in the race.

![The lightbikes_arena effect](/media/megazillo/effects/lightbikes-arena.webp)

**`lightbikes_behind`** (`style: behind`): the camera rides behind one of the four, takes another when they are out,
then goes round the winner. The map of the arena is at the top right.

![The lightbikes_behind effect](/media/megazillo/effects/lightbikes-behind.webp)

## The speedster

A race against the clock that plays by itself (type `speedster`): a turquoise hare with an orange scarf runs very fast
up and down the hills, round loops and off springs. It takes the golden rings on its way, bounces on machines and sets
free the bird that each one holds, then goes through the gate. A new run starts every 45 seconds, in four zones in
turn: a meadow, a canyon, a harbour at night and a glacier.

**`speedster`**: a large hare; the loops are taller than the display, and the camera goes round them with it. At the
top, the rings and the time.

**`speedster_course`** (`style: course`): a smaller hare, with the whole loops on the display and more of the way ahead.

![The speedster and speedster_course effects, in the four zones](/media/megazillo/effects/speedster.webp)

**`speedster_pipe`** (`style: pipe`): the hare seen from behind, in a half pipe that winds in the same four zones. It
goes from one side to the other to take the 144 rings, and keeps away from the bombs.

![The speedster_pipe effect, in the four zones](/media/megazillo/effects/speedster-pipe.webp)

## The falling blocks duel

Two animals who play falling blocks against each other, by themselves (type `blocks`): a fox, an owl, a frog or a
panda, a new game every 44 seconds. A full line goes; two lines or more at once send grey lines to the other side,
which rise from the bottom. Who has no room left has lost. When a game goes on, everything gets faster. The animals,
the look of the blocks and the scenery are drawn at random for each game, and each side wins as often as the other.

**`blocks`**: four looks of blocks (gems, neon, candy, wooden cubes) and four sceneries (a cave of crystals, a town at
night, hills of cream, a nursery), each drawn on its own.

![The blocks effect](/media/megazillo/effects/blocks.webp)

## The soldier and the demons

A soldier alone against demons, seen through his eyes, who plays by himself (type `demons`), another map every 45
seconds. Rooms of all heights, with pillars, pools, crates and stairs, lead to a courtyard under the sky, where a horned
lord waits; behind it, the gate, then the score. On the way, the soldier finds a medical kit, shells and an armour, and
another weapon with each. The barrels blow up with the demons next to them.

**`demons`**: four places in turn, a moon base, a citadel, a foundry and an inferno. A bar under the view shows the
shells, the life, the soldier’s face, which looks where he turns, his armour and the demons killed.

![The demons effect](/media/megazillo/effects/demons.webp)

## The tiny racers

Four tiny racers at home and around it, seen from above, who play by themselves (type `tiny_racers`), a new race every
45 seconds. The picture follows the first one; whoever is left behind and goes out of the picture is out, and the last
one still racing scores a point. Then all four start again from there, and three points win the race. On the way, they
slide in the bends, spin on what is spilt on the road and jump over a ramp.

**`tiny_racers`**: eight places in turn. Each one has its own vehicles, its own road and the things that lie around it.
The points of the four racers are in the corner.

Cars race on the breakfast table, on the desk, on the workbench and on the billiard table:

![The tiny_racers effect, the cars](/media/megazillo/effects/tiny-racers-cars.webp)

Boats race in the bath and on the pond:

![The tiny_racers effect, the boats](/media/megazillo/effects/tiny-racers-boats.webp)

Planes race in the bedroom and over the garden:

![The tiny_racers effect, the planes](/media/megazillo/effects/tiny-racers-planes.webp)

## The maze of crumbs

A hungry hero in a maze, who plays by himself (type `muncher`). He eats every crumb while four pursuers hunt him, each
in its own way. Four large crumbs turn the hunt round: for five seconds, the pursuers are afraid and slow, and it is the
hero who catches them, for twice as many points each time. One who is caught goes home, two eyes in a bubble, then comes
out again. A tunnel leads from one side of the maze to the other, and the hero has three lives. He nearly always
wins, in another maze each time; about one game in eight is lost, when there was almost nothing left to eat. Then the
hunt goes by in large, and the next level begins, every 55 seconds.

**`muncher`**: four worlds in turn, each with its hero and its pursuers. A hamster runs from cats between the hedges of a
garden, a puffer fish from sharks in the coral, a pumpkin from ghosts in a dark manor, where the light follows it, and a
robot from drones between the tubes of light of a factory. The lives are on the left, the crumbs eaten on the right.

![The muncher effect](/media/megazillo/effects/muncher.webp)

**`muncher_retro`** (`style: retro`): the same levels in thin lines and flat colours on black.

![The muncher_retro effect](/media/megazillo/effects/muncher-retro.webp)

## The artillery

Two teams of three moles who shoot at each other on an island, and play by themselves (type `artillery`). When its turn
comes, a mole takes a few steps, aims against the wind and fires a rocket, a grenade that bounces, or a shell that opens
into five on its way down. Once a battle, each team can also call a bomber. Every blast digs a hole in the island and
throws whoever is near; a barrel that is hit blows up as well, and whoever falls into the sea is gone. The last team
standing wins, then comes another island, every 55 seconds.

**`artillery`**: the whole island, in four places in turn: a meadow, a canyon, the snow and the moon, where everything
falls more slowly. The points of each mole are over its head, those of the two teams at the top, with the wind between
them.

![The artillery effect](/media/megazillo/effects/artillery.webp)

**`artillery_close_up`** (`close_up: true`): the same battles twice as large; the picture goes from the mole that fires
to its shot, then to what it hits.

## The crossing

Animals who cross roads, rails and rivers by themselves, from left to right (type `crossing`): a frog, a rabbit, a hen,
a hedgehog and a duck. Each one waits for a gap between the cars, minds the signals of the trains, and rides on what
floats to get over the water. Nobody is hurt: whoever is bumped flies off, in a burst of stars or a splash, then starts
again. Once all are home, on the right, another crossing begins, every 30 seconds.

**`crossing`**: four places in turn, with other vehicles and other things that float in each: the country, with its
tractors, its logs and its water lilies; the city at night, with its taxis, its barges and its street lamps; the
jungle, with its tracks and its crocodiles, who bite nobody; the snow, with its snow ploughs and its ice floes. From one
to ten animals cross, another number each time; one alone crosses twice. At the top right, a dot for each crossing to
make takes the colour of the animal once it is made.

![The crossing effect](/media/megazillo/effects/crossing.webp)

## The dungeon

Four adventurers in a dungeon, seen through their eyes, who play by themselves (type `dungeon`), another level every 45
seconds. They walk through a maze by the light of their lamp and of the torches, pick up gold and a potion, wait for a
door to go up, open a chest, and fight two monsters blow by blow: the sword, the ball of fire, the arrow and the mace
against the claws. Nobody dies, and every level ends with the stairs that go down to the next one.

**`dungeon`**: four places in turn, each with its walls and its monsters: a crypt, sewers, a temple and a forge. The
four faces are in the lower corners, with their life under them: one goes up when it strikes and turns red when it is
hurt. The map, at the top right, fills in on the way, and a line of text says what has just happened. The image below
goes twice as fast.

![The dungeon effect](/media/megazillo/effects/dungeon.webp)

## The storm

A storm by night, over a city and at sea (type `storm`). It rains without a pause, and the lightning strikes several
times a scene: for an instant everything lights up, often with a bolt across the sky. Another scene every 40 seconds,
with other lights and other colours.

**`storm`**: three places in turn.

Behind a window (`place: window`), the city is out of focus, and every drop that runs down the glass holds a small
picture of it, sharp and upside down; on the sill, a mug steams, and a cat turns its head to follow the drops.

![The storm effect, behind a window](/media/megazillo/effects/storm-window.webp)

In the street (`place: street`), people walk by under their umbrellas in front of the shops, cars go past, now and then
a bus, and the wet road shows it all again, neon signs included.

![The storm effect, in the street](/media/megazillo/effects/storm-street.webp)

At sea (`place: sea`), a lighthouse turns its beam through the rain, and a small boat rides the waves.

![The storm effect, at sea](/media/megazillo/effects/storm-sea.webp)

## The VU meters

The sound of the room, on the front of an old hi-fi machine (type `vu_meter`). The
[mic](/user/capabilities/mic) capability is required. In both images, the sound is made up: beats that grow, then
silence.

**`vu_meter`**: two dials and their needles. The left one follows the level, and it has weight: a sudden sound throws it
a little past its mark. The right one keeps the peak, holds it for a moment, then comes back slowly. When it is loud, a
red lamp lights in the corner of the right dial; after three seconds of silence, the lamps behind the dials go down. The
finish is drawn at the start: cream, blue, green or night.

![The vu_meter effect](/media/megazillo/effects/vu-meter.webp)

**`vu_meter_cassette`** (`style: cassette`): a cassette deck. Two bars of light follow the sound, and under them its
last seconds go by. The reels turn, the tape goes from one to the other and the counter runs; after three seconds of
silence, the tape stops, and starts again with the first sound. The cassette is one of four, drawn at the start.

![The vu_meter_cassette effect](/media/megazillo/effects/vu-meter-cassette.webp)

## The demos

What computers once showed off with (type `demo`): small scenes with nothing to win, made to be watched. A chapter lasts
10 seconds; a white flash, and the next one begins. The first one is drawn at the start; once all have been shown, they
come back in other colours.

**`demo`**: the home computer, eight chapters in turn. Copper bars go up and down around the name in chrome, over the
words that go by; large letters wave above water, which mirrors them; four tiles turn and zoom; three solids turn over a
mirror; a chequered ball bounces in a room of lines; shining beads dance; a ribbon full of holes twists; two sets of
circles cross. The `text` option changes the words that go by: capitals (small letters become capitals), digits and
`. , : ! ? - '`, with `*` for a star, `<` for a heart and `@` for a face; any other sign, an accented letter too, leaves
a blank. The image shows the copper bars.

![The demo effect](/media/megazillo/effects/demo.webp)

**`demo_pc`** (`style: pc`): the PC, some years later, five chapters in turn. A tunnel of bricks, whose far end moves; a
flight over mountains and lakes; a knot of polished metal; the name on a metal plate, under two lamps that pass; a cloud
of dots that goes from one shape to the next. The image shows the last two, twice as fast.

![The demo_pc effect](/media/megazillo/effects/demo-pc.webp)

## The rescue

Twenty gnomes who go home by themselves, through a cave on three floors (type `rescue`). They fall in one by one through
a trapdoor, walk straight on, and turn back at walls. Where the way is cut, the first one to get there goes to work: it
builds a bridge over the water, digs a tunnel through a wall, a shaft or a ramp down to the next floor, or lays a bomb.
For a bridge or a bomb, another one holds the others back in the meantime. Everybody gets home, and another cave comes
every 57 seconds.

**`rescue`**: four places in turn. At the top right, the number of gnomes who are home; four corners frame the one who
works, or the one who is ahead.

- `place: mine`: an old mine, its props of wood, its lamps that flicker, a gem here and there in the rock;
- `place: garden`: under a garden, the first floor in the open, under the clouds; below it, roots hang in the earth;
- `place: ice`: ice caves, covered with snow, where the ice glitters;
- `place: works`: clockworks, plates and rivets, wheels that turn in the background, a green water that boils.

The image goes from one place to the next, twice as fast.

![The rescue effect, its four places](/media/megazillo/effects/rescue.webp)

## The koi pond

A pond seen from above (type `koi`). Carps with coats of many colours swim over the pebbles, their shadows on the bed
below them. Every 43 seconds, crumbs fall on the water: all the carps come, turn around them until nothing is left, then
go their own way.

**`koi`**: a whole day in 86 seconds. The mist of the dawn lifts, the sun crosses the water, the evening turns to gold,
then the night comes, and the mist again. Each day has another season, whose name shows in the mist. In spring, petals
float on the water. In summer, the water lilies are in flower, a dragonfly comes by and a shower falls. In autumn, red
and yellow leaves drift. In winter, ice and snow cover the banks, and snow falls.

By day (`style: day` to stay there), the water is clear, and the waves throw lines of light on the pebbles.

![The koi effect, by day](/media/megazillo/effects/koi-day.webp)

By night (`style: night` to stay there, with fewer and larger carps), three lanterns drift and light up what swims near
them, the moon shows in the water, and fireflies pass over it.

![The koi effect, by night](/media/megazillo/effects/koi-night.webp)

## The Solar System

The Sun and its planets, Pluto included (type `orrery`). Each one is a globe that turns in the light of the Sun, with
its own ground or its own clouds. The sizes and the distances are squeezed to fit the display; the figures written are
the real ones.

**`orrery`**: a journey from body to body, 16.5 seconds each. The whole system turns, seen from afar, then the view
dives towards the Sun or a planet, until its globe and its moons are close. Its name appears with three figures: for a
planet, its year, its day and the time that sunlight takes to get there. Then the view goes back to the whole system,
and on to the next one.

![The orrery effect, the journey to Saturn, then to Jupiter](/media/megazillo/effects/orrery.webp)

**`orrery_orbit`** (`style: orbit`): a probe flies low around a world that fills the bottom of the display, 14 seconds
each: the planets, Pluto and the Moon. The Sun rises, the ground goes by, then night falls. On the Earth, the continents
pass under the clouds, and the cities light up in the dark.

![The orrery effect, a low orbit around the Earth](/media/megazillo/effects/orrery-orbit.webp)

## The getaway

A city seen from the sky, and a car on the run through it (type `getaway`). The buildings lean as the view passes over
them, the traffic stops at the red lights, people walk on the pavements. Every 50 seconds, another car in another
district: downtown and its towers, the suburbs and their gardens, or the harbour and its containers. Nobody is hurt:
people step aside, and the cars that get bumped are only pushed away.

**`getaway`**: by day. A pager gives the job, somebody gets into a parked car, and drives off. When the alarm goes, the
stars go up at the top of the display, from one to four: up to four police cars follow, then a helicopter. Most of the
time, a road block closes a street, and the car leaps over it. The yellow arrow shows where the paint shop is: the car
goes in, the police go by, and it comes out in another colour.

![The getaway effect, the helicopter and the road block](/media/megazillo/effects/getaway.webp)

**`getaway_night`** (`time: night`): the same jobs by night, under the street lamps. The headlights go ahead of the
cars, windows and signs are lit, the red and blue of the police sweeps over the walls, and the helicopter follows the
car with its searchlight.

**`getaway_dynamic`** (`time: cycling`, `zoom_level: dynamic`): the faster the car goes, the higher the view. It is close
to the car when somebody gets in, and shows several blocks at full speed. A whole day goes by in two jobs: night falls
at the end of the first one, and the day comes back at the end of the second.

![The getaway_dynamic effect, the view that goes up with the speed](/media/megazillo/effects/getaway-dynamic.webp)

## The fretboard

Notes of five colours come down the neck of a guitar, while a band plays on its stage (type `fretboard`). Each colour
has its ring: the note is struck as it goes through it, on the beat, and a flame leaps up; for a long note, the flame
stays. The effect plays by itself and makes no sound; now and then, it misses a note. Every 50 seconds, another song on
another stage: a club, an arena or a festival.

Each note scores, up to four times more after a long streak without a miss, and the needle shows how much the crowd
likes it. Once a song, for a whole chorus, the neck turns blue and the points count double. The song ends with its
result: one to five stars, the share of the notes struck and the longest streak.

**`fretboard`**: the neck is in the middle, in perspective, and the notes come towards us. The singer and the guitarist
are on its left, the drummer and the bass player on its right. While the neck is blue, fire shoots up from the stage.

![The fretboard effect, the neck in perspective](/media/megazillo/effects/fretboard.webp)

**`fretboard_horizontal`** (`orientation: horizontal`): the neck lies along the display, and the notes come from the
right. The whole band plays above it.

![The fretboard_horizontal effect, the neck along the display](/media/megazillo/effects/fretboard-horizontal.webp)

## The war room

The end of the world, from the alert to the mushroom cloud, in three styles (type `war_room`). It changes a little each
time: the ways of the missiles, or the city. The effect makes no sound.

**`war_room`**: followed from a war room, on a green phosphor screen, in 42 seconds. The alert first: a radar fills up,
while DEFCON goes from 5 to 1. Then the launches: a first missile, soon many others, over the map of the world, with a
count of the impacts. Last, the explosion: a flash, a mushroom cloud, and GAME OVER.

![The war_room effect: the alert, the missiles over the world, the mushroom cloud](/media/megazillo/effects/war-room.webp)

**`war_room_cinema`** (`style: cinema`): in colour, as in a film, in 43.5 seconds. A red alert and its countdown, a
missile that leaves its pad by night, then its fall on a city: the flash, the shock wave that brings the buildings down,
the cloud that rolls and cools, and the ash.

![The war_room_cinema effect: the countdown, the launch, the blast over the city](/media/megazillo/effects/war-room-cinema.webp)

**`war_room_archive`** (`style: archive`): the same launch and the same fall on an old brown reel, with its grain, its
scratches and its specks, after the leader that counts from 5 to 1, in 34.5 seconds.

![The war_room_archive effect: the leader of the reel, the launch, the cloud](/media/megazillo/effects/war-room-archive.webp)

## The ducks

Cartoon ducks, in five styles, each a little world of its own (type `ducks`). They wear any of ten costumes, from the
pirate's hat to the propeller cap, and what they say shows in a balloon. The effect makes no sound.

**`ducks`**: a mother and her ducklings swim in a line, while the day goes by over the pond, from the sun to the moon.
Every 10 seconds, something happens: they answer their mother one by one, they dive one after the other, the last one
falls asleep and has to catch up, a dragonfly makes them jump, or the mother comes back with a fish.

![The ducks effect: a mother duck and her ducklings on the pond, by day and at sunset](/media/megazillo/effects/ducks.webp)

**`ducks_bath`** (`style: bath`): rubber ducks in fancy dress on the waves of a bathtub, among the foam and the bubbles.
Every 13 seconds, a large wave lifts them all.

![The ducks_bath effect: rubber ducks on the waves of a bathtub, bubbles, a large wave](/media/megazillo/effects/ducks-bath.webp)

**`ducks_dance`** (`style: dance`): a troupe on the beat, under a mirror ball, on a floor that lights up. Seven moves in
turn, and now and then a wave that runs from one end of the line to the other.

![The ducks_dance effect: ducks that dance in a line under a mirror ball](/media/megazillo/effects/ducks-dance.webp)

**`ducks_squadron`** (`style: squadron`): ducks fly in formation over fields and farms, while the day goes by. Every 12
seconds, something happens: a roll call, loops one after the other, a tired duck that falls and comes back under three
balloons, or a cloud that leaves its wool on them.

![The ducks_squadron effect: ducks that fly in formation over the fields, loops, a duck under three balloons](/media/megazillo/effects/ducks-squadron.webp)

**`ducks_popart`** (`style: popart`): large portraits like screen prints, that talk in turn, their eyes on whoever
speaks. The inks change every 5.6 seconds, and from time to time they all shout together.

![The ducks_popart effect: four portraits of ducks in bright inks, that talk in turn](/media/megazillo/effects/ducks-popart.webp)

## The llamas

Llamas graze in a field under the Andes, in three styles of drawing (type `llamas`). They look up, twitch an ear and walk
a few steps; when its mother turns round, the baby gallops three times around her. About every 32 seconds, another llama
comes, and the herd watches it. It gallops across the front, and one time in two it falls: nose to the ground, rump in
the air, it slides in a cloud of smoke, gets up, shakes itself and goes. Or it comes right up to the glass, in profile,
chews, turns its head to you, lays its ears back and spits a jet of water, which runs down the glass until a wiper
passes; now and then, it only blows a bubble of gum.

The coats are drawn at random: white, cream, brown, russet, grey, black, spotted or in two colours, and sometimes a rare
one: a hat and a blanket of the Incas, a piñata of coloured paper that drops its sweets, a llama just shorn, another with
its fringe over its eyes.

**`llamas`**: as pixel art, with dark outlines and three tones.

![The llamas effect: a fall in the smoke, then a jet of water on the glass](/media/megazillo/effects/llamas.webp)

**`llamas_wool`** (`style: wool`): in soft volumes, with curls in the wool.

![The llamas_wool effect: the gallop, then the head that turns and spits](/media/megazillo/effects/llamas-wool.webp)

**`llamas_weaving`** (`style: weaving`): the whole scene woven in an Andean blanket, under a sunset.

![The llamas_weaving effect: a fall, then the head and its jet of water, in threads of wool](/media/megazillo/effects/llamas-weaving.webp)

## The beach

Rest by the sea, in three scenes (type `beach`). About once a minute, Nessie, the Loch Ness monster, goes by, slows
down and goes on her way. She changes every time: a tartan beret, her baby with her, sunglasses and a rubber ring, or
nothing at all.

**`beach`**: a cove, where a day goes by in three minutes, from the afternoon sun to a night by the fire. The waves come
up the sand and leave it wet, dolphins leap, a crab runs past. A llama naps in a hammock between two palms, and lifts
its sunglasses when Nessie goes by.

![The beach effect: a cove at the end of the day, a llama in a hammock, Nessie off the shore](/media/megazillo/effects/beach.webp)

**`beach_sky`** (`scene: sky`): the beach from above, with its parasols, the swell that rolls in and a llama asleep in a
rubber ring. Nessie is first a long shadow under the lagoon, then she comes up in front of the beach.

![The beach_sky effect: a lagoon and parasols from above, Nessie who comes up in front of the beach](/media/megazillo/effects/beach-sky.webp)

**`beach_waterline`** (`scene: waterline`): half in the water. Above, an island and a llama on an inflatable flamingo;
below, corals, fish and a chest that lets bubbles out. Here Nessie is seen whole, from the head to the flippers.

![The beach_waterline effect: a llama on an inflatable flamingo, corals under the water, Nessie seen whole](/media/megazillo/effects/beach-waterline.webp)

## Type options

All options are optional. `speed` sets the pace of the whole effect: from `0.25` (four times slower) to `4` (four times
faster), `1` by default, unless stated otherwise.

| Type | Options |
|---|---|
| `aliens` | `speed` |
| `aquarium` | `depth`: a near plane passing in front, soft light shafts, the fish beating their tails; `inhabitants`: a wreck, an anglerfish, garden eels, sponges and urchins; `life`: a second clownfish, a silver shoal, a sea turtle (all `false` by default, they combine freely); `speed` |
| `artillery` | `close_up`: twice as large, following the shots (`false` by default); `place`: `tour` (the four places in turn, the default) or the one to stay in, in both views: `meadow`, `canyon`, `snow` or `moon`; `hud`: the points and the wind (`true` by default; without them, the name of the place and that of the winner stay); `speed` (at `1`, a new battle every 55 s) |
| `aurora` | `speed` |
| `beach` | `scene`: `cove` (a day by the sea in three minutes, the default), `sky` (from above) or `waterline` (half in the water); `speed` (at `1`, Nessie goes by about once a minute) |
| `blocks` | `blocks`: the look of the blocks, `random` (another one each game, the default), `gems`, `neon`, `candy` or `wood`; `scene`: the scenery, `random` (another one each game, the default), `gems` (the cave), `neon` (the town at night), `candy` (the hills of cream) or `wood` (the nursery); the two combine freely; `speed` (at `1`, a new game every 44 s) |
| `bombers` | `style`: `classic` (in daylight, the default) or `dark` (lit by the lamps, the fuses and the flames); `arena`: `tour` (the four arenas in turn, the default) or the one to stay in: `garden`, `ice`, `factory` or `beach`; `speed` (at `1`, a new round every 49 s) |
| `bricks` | `style`: `classic` (a paddle at the bottom, the default), `duel` (two paddles at the sides, the wall between them, each one’s bricks counted) or `pictures` (the wall is a picture in small bricks); `speed` (at `1`, a new wall every 45 s) |
| `bubbles` | `speed` |
| `crossing` | `animals`: how many cross, `random` (another number each time, the default) or from `1` to `10`; `place`: `tour` (the four places in turn, the default) or the one to stay in: `country`, `city`, `jungle` or `winter`; `hud`: the dots of the crossings made (`true` by default; without them, the name of the place and the words at the end stay); `speed` (at `1`, a new crossing every 30 s) |
| `crystals` | `speed` |
| `demo` | `style`: `home` (the home computer, the default) or `pc`; `chapter`: `tour` (the chapters of the style in turn, the default) or the one to stay in: `copper`, `scroller`, `rotozoom`, `solids`, `ball`, `beads`, `twister` or `circles` with `home`, `tunnel`, `land`, `knot`, `bump` or `dots` with `pc` (the configuration refuses a chapter of the other style); `text`: the words that go by in `copper` and `scroller`, 255 characters at most (a greeting by default): about 40 pass in a chapter, and the next ones when it comes back; `speed` (at `1`, a new chapter every 10 s) |
| `demons` | `place`: `tour` (the four places in turn, the default) or the one to stay in: `base` (the moon base), `citadel`, `foundry` or `inferno`; `hud`: the bar under the view (`true` by default; without it, the view takes the whole height, and only the weapon, the name of the place and the score at the end stay); `speed` (at `1`, a new map every 45 s) |
| `ducks` | `style`: `pond` (a mother and her ducklings, the default), `bath` (the bathtub), `dance` (the troupe), `squadron` (in formation in the sky) or `popart` (the portraits); `ducks`: how many, from `2` to `9`, `6` by default (the ducklings of the pond; at most 7 in the dance; 2 to 6 portraits); `plumage`: `mixed` (the default) or the one they all have: `yellow`, `white`, `mallard`, `pink` or `blue` (not with `popart`); `costume`: `random` (each its own, the default), `none`, or the one they all wear: `party`, `crown`, `top_hat`, `pirate`, `cap`, `propeller`, `viking`, `santa`, `bow` or `shades`; `time`: `cycling` (a day in 96 s, the default), `day`, `sunset` or `night` (`pond` and `squadron` only); `quack`: what they say, `quack` (the default), `coin` (in French) or `none`; `gags`: what happens to them from time to time (`true` by default); `bubbles`: from `0` to `30`, `14` by default (`bath` only); `speed`. The configuration refuses an option that the style does not have |
| `dungeon` | `place`: `tour` (the four places in turn, the default) or the one to stay in: `crypt`, `sewers`, `temple` or `forge`; `hud`: the four faces and their life, the map and the line of text (`true` by default; without them, the name of the place stays, and in a fight the name of the monster, its strength and the figures of the blows); `speed` (at `1`, a new level every 45 s) |
| `fire` | `block`: the size of the fire’s cells, `1`, `2` (default) or `4` pixels; `speed`: `2` at most (a faster fire computes more steps per frame) |
| `fireworks` | `new_year`: a countdown and wishes made of sparks at the start of each show; `close_up`: no town, shells almost twice as large (both `false` by default, they combine freely); `speed` (at `1`, a new show every 45 s) |
| `fretboard` | `orientation`: `vertical` (the neck in perspective, the band on both sides, the default) or `horizontal` (the neck along the display, the band above); `stage`: `tour` (the three stages in turn, the default) or the one to stay on: `club`, `arena` or `festival`; `hud`: the score, the multiplier, the streak and the needle (`true` by default; without them, the title of the song, the countdown and the result stay); `speed` (at `1`, another song every 50 s) |
| `getaway` | `time`: `day` (the default), `night` or `cycling` (a whole day in two jobs); `zoom_level`: from `0.5` (seen from higher, more of the city and more cars) to `1.5`, `1` by default, or `dynamic` (the faster the car, the higher the view); `district`: `tour` (the three districts in turn, the default) or the one to stay in: `downtown`, `suburbs` or `harbour`; `hud`: the stars, the money and the pager (`true` by default; without them, the arrow and the large words stay); `speed` (at `1`, another job every 50 s) |
| `gold_runner` | `style`: `modern` (a painted world for each level, the default) or `retro` (flat colours on black); `close_up`: twice as large, following the runner, in both styles (`false` by default); `world`: `tour` (the four worlds in turn, the default) or the one to stay in: `mine`, `temple`, `ice` or `castle`; `hud`: the gold counter and the small name of the level, or the line of score of `retro` (`true` by default); `false` keeps the large words that open and close a level in `modern`; `speed` (at `1`, a new level every 25 s or so) |
| `koi` | `style`: `cycling` (a whole day, from dawn to the night, the default), `day` or `night` (always that hour); `season`: `tour` (the four seasons in turn, the default) or the one to stay in: `spring`, `summer`, `autumn` or `winter`; `rain`: the shower of the summer (`true` by default); `hud`: the name of the season as it begins (`true` by default); `speed` (at `1`, a day lasts 86 s; with `day` or `night`, another season every 43 s) |
| `life` | `style`: `colonies` (five colours that grow, meet and take land from each other, the default), `mandala` (a kaleidoscope) or `machines` (the famous patterns, four scenes in turn); `speed`: `2` at most (at `1`, a new board every 22 s) |
| `lightbikes` | `style`: `above` (the whole arena from above, the default), `arena` (in perspective, from the stands) or `behind` (behind one of the riders); `speed` (at `1`, a new round every 25 s) |
| `llamas` | `style`: `pixel` (outlines and three tones, the default), `wool` (soft volumes) or `weaving` (an Andean blanket); `speed` |
| `marble_run` | `style`: `workshop` (the whole machine, the default) or `close_up` (twice as large, following a marble, then another); `neon`: lines of light in the dark and trails behind the marbles, in both styles (`false` by default); `speed` (at `1`, a marble every 1.3 s) |
| `marbles` | `count`: the number of marbles, from `4` to `80` (`34` by default); no `speed`; requires the [motion](/user/capabilities/motion) capability |
| `matrix` | `style`: `megazillo` (Megazillo’s glyph rain, the default) or `origin` (the Zillominee’s original effect, lines falling over a dark green background); `speed` |
| `meteors` | `style`: `arcade` (bare lines of light, the default), `neon` (coloured tubes over a grid that bends), `relief` (rocks in relief, a planet behind) or `deep` (the screen follows the ship, with a radar); `ships`: `1` (default) or `2`, each with its own score; `hud`: the score and the ships left (`true` by default); `speed` (at `1`, a new wave every 45 s) |
| `muncher` | `style`: `modern` (hedges, coral, stone or tubes of light, the default) or `retro` (thin lines on black); `world`: `tour` (the four worlds in turn, the default) or the one to stay in, in both styles: `garden`, `reef`, `manor` or `factory`; `hud`: the lives and the gauge of the crumbs (`true` by default; without them, the large words and the points of a pursuer who is caught stay); `speed` (at `1`, a new level every 55 s) |
| `orrery` | `style`: `journey` (from the whole system down to a body, then back, the default) or `orbit` (a probe around a world that fills the bottom of the display); `planet`: `tour` (each one in turn, the default) or the one to stay with: `mercury`, `venus`, `earth`, `mars`, `jupiter`, `saturn`, `uranus`, `neptune`, `pluto`, `sun` (with `journey` only) or `moon` (with `orbit` only); `hud`: the marks, the names and the figures (`true` by default); `speed` (at `1`, another body every 16.5 s, or another world every 14 s with `orbit`) |
| `plasma` | `style`: `megazillo` (Megazillo’s own plasma, the default), `lava` (a lava lamp in a wide tank) or `neon` (the contour lines of a plasma, in neon); `speed` |
| `plumber` | `world`: `tour` (the four worlds in turn, the default) or the one to stay in: `day`, `cave`, `forest` or `castle`; `hud`: the coins and the time left at the top (`true` by default); `speed` (at `1`, a new level every 48 s) |
| `racer` | `vehicle`: `car` (an open car, the default), `motorbike` or `formula` (a grand prix); `style`: `tour` (the four places in turn, the default) or the one to stay in: `coast`, `desert`, `city` or `alps` (no effect with `vehicle: formula`, which has its own circuit); `hud`: the time or the position, the speed and the name of the stage (`true` by default); `speed` (at `1`, a new stage every 45 s) |
| `rescue` | `place`: `tour` (the four places in turn, the default) or the one to stay in: `mine`, `garden`, `ice` or `works` (the clockworks); `hud`: the number of gnomes who are home and the corners around one of them (`true` by default; without them, the name of the place and the words at the end stay); `speed` (at `1`, a new cave every 57 s) |
| `screensavers` | `style`: `tour` (the six savers in turn, the default) or the one to stay on: `pipes`, `flying`, `lines`, `logo`, `maze` or `skyline`; `pipes`, `flying`, `lines`, `logo`, `maze`, `skyline`: `false` leaves that one out of the tour (`true` by default; at least one must stay); `shuffle`: a new order each round (`true` by default), or always the order above; `duration`: the seconds of each one, from `20` to `55` (`45` by default); `tube`: the old tube that shuts and opens again between two savers (`true` by default), or a plain cut; `speed` |
| `shooter` | `style`: `console` (shaded sprites in painted worlds, the default) or `shadows` (dark shapes against a bright sky); `world`: `tour` (the four worlds in turn, the default) or the one to stay in: `belt`, `hive`, `clouds` or `foundry`; `hud`: the score, the charge of the big shot and the boss’s strength (`true` by default); `speed` (at `1`, a new raid every 48 s) |
| `snow` | `speed` |
| `speedster` | `style`: `run` (a large hare, the default), `course` (a small one, the whole loops on the display) or `pipe` (seen from behind in a half pipe); `zone`: `tour` (the four zones in turn, the default) or the one to stay in, in the three styles: `meadow`, `canyon`, `neon` (the harbour at night) or `glacier`; `hud`: the rings and the time, or the rings alone in `pipe` (`true` by default); `false` keeps the large words that open and close a run; `speed` (at `1`, a new run every 45 s) |
| `storm` | `place`: `tour` (the three places in turn, the default) or the one to stay in: `window`, `street` or `sea`; `cat`: the cat at the window and its mug (`true` by default); `speed` (at `1`, a new scene every 40 s) |
| `sunset` | `cycle`: the sun sets and rises again over 90 s (`false` by default); `background`: `mountains` (default) or `city`; `foreground`: `grid` (default) or `sea` (they combine freely); `speed` |
| `sweep` | `speed`; a bar of light, the example of the [developer guide](/dev/custom/component-effect): in the code, not in the list of effects |
| `tiny_racers` | `place`: `tour` (the eight places in turn, the default) or the one to stay in: `breakfast` (the breakfast table), `desk`, `workbench`, `billiards`, `bath`, `pond`, `bedroom` or `garden`; `hud`: the points of the four racers, in the corner (`true` by default; without them, the name of the place, the point just scored and the winner’s screen stay); `speed` (at `1`, a new race every 45 s) |
| `train` | `style`: `tour` (the six trains in turn, the default), `steam`, `bullet`, `freight`, `night`, `frontier` or `metro`; `landscape`: `own` (each train’s own, the default), or the one that every train crosses: `country`, `bay`, `plains`, `north`, `desert` or `city`; `light`: `cycle` (a day in 4 minutes, the default), `morning`, `day`, `evening` or `night` (the city is always at night); `weather`: petals, snow, rain and storms (`true` by default); `speed` |
| `trees` | `speed` |
| `vu_meter` | `style`: `dials` (two needles, the default) or `cassette` (a cassette deck); `finish`: `random` (drawn at the start, the default), `cream`, `blue`, `green` or `night` (of the dials only: the configuration refuses it with `style: cassette`); `speed`: the pace of the needles, the bars and the tape; requires the [mic](/user/capabilities/mic) capability |
| `war_room` | `style`: `phosphor` (the green screen, the default), `cinema` (in colour) or `archive` (an old brown reel); `speed` (at `1`, a round every 42 s, 43.5 s or 34.5 s, by the style) |
| `warp` | `hud`: Megazillo’s HUD (`true` by default); `tunnel`: rings rushing past during the jump; `colors`: rainbow streaks during the jump (`false` by default; they combine freely); `ludicrous`: a longer jump, which ends in a tunnel of tartan: `tour` (another tartan at each jump) or the one to keep: `red`, `green`, `blue` or `gold` (without it, the usual jump). With `ludicrous`, `hud` shows the names of the speeds, the warp factor and its gauge, and the configuration refuses `tunnel: true` and `colors: true`; `speed` |

## Choosing them

Choosing the display’s effects, their names and their order: [Effects](/user/customize/effects).
