/* Records the illustrations of Megazillo in which something happens during the recording, which the entries of
   illustrations/megazillo.yaml cannot say: a drawing made stroke by stroke, a value that changes, items
   chosen. The display is the
   simulator's own WebAssembly, in virtual time at the date of record.ts: the same images every time.

   From zilloscope-sdk's web/, after tools/build_wasm.py, both repositories side by side:

     npx tsx ../../zilloscope-docs/scripts/live-recordings.ts [paint] [tiles] [tiles-change]

   Writes public/media/megazillo/views/<name>.webp and .png (rendered by zilloscope-sdk's make_gif.py). */
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

process.argv[2] ??= '';
const names = process.argv.slice(2).filter(Boolean);
process.env.ZS_PROJECT = 'megazillo';
process.argv.splice(2);  // project.ts reads a project's name there

const WEB = process.cwd();
const MEDIA = resolve(dirname(fileURLToPath(import.meta.url)), '../public/media/megazillo/views');
const sdk = (path: string) => import(pathToFileURL(join(WEB, path)).href);
const { Firmware } = await sdk('simulator/server/firmware.ts');
const { deviceSettings, projectConfig, simulatorSettings } = await sdk('simulator/server/project.ts');
const { writeFrames } = await sdk('simulator/tools/record.ts');
const { python } = await sdk('simulator/tools/local-env.ts');
const { resolveLook } = await sdk('common/display.ts');
const { HEADER, VERSION } = await sdk('common/protocol.ts');
const { Writer } = await sdk('common/paint.ts');

type Point = [number, number];
type Rgb = [number, number, number];

const FPS = 15;
const STEP_MS = 10;
const CLOCK = new Date(2026, 10, 25, 12, 30, 0).getTime();  // record.ts's
const OPS = 16;  // the paint feature's message (zilloscope_paint/paint_feature.h)

/* The display started, in the mode `mode`: run() records, `each` called before every step with the time since the start
   of the recording (ms) */
async function start(mode: string, inputs: Record<string, string>) {
  const config = projectConfig(), settings = simulatorSettings();
  const fw = await Firmware.load(deviceSettings(config, settings));
  for (const [key, value] of Object.entries(inputs)) fw.input(key, value);
  let now = 0;
  const step = () => {
    fw.showTime(CLOCK + now);
    fw.step(STEP_MS, CLOCK + now);
    now += STEP_MS;
  };
  while (['splash', 'waiting'].includes(fw.status().state) || now < 1000) step();
  if (!fw.service('mode', { name: mode })) throw new Error(`the display has no mode ${mode}`);
  for (let i = 0; i < 100; i++) step();
  const run = (ms: number, each: (t: number) => void) => {
    const frames: Uint8Array[] = [];
    for (let t = 0; t < ms; t += STEP_MS) {
      each(t);
      step();
      if (t >= frames.length * 1000 / FPS) frames.push(fw.frame());
    }
    return { width: fw.width, height: fw.height, fps: FPS, frames, look: resolveLook(settings.led ?? config.led) };
  };
  return { fw, run };
}

/* A drawing made from the Paint tab: the house, HELLO and the moon of its screenshot (web/paint-dark) */
async function paint() {
  const { fw, run } = await start('paint', {});
  let sequence = 0;
  const send = (draw: (writer: InstanceType<typeof Writer>) => void) => {
    const writer = new Writer();
    draw(writer);
    const message = new Uint8Array(HEADER + 2 + writer.bytes.length);
    message.set([VERSION, OPS, 0, sequence & 0xff, sequence >> 8]);
    message.set(writer.bytes, HEADER + 2);
    sequence++;
    const replies = fw.web(1, message) as { data: Uint8Array }[];
    if (!replies.some(({ data }) => data[1] === OPS + 1)) throw new Error('the display refused a stroke');
  };

  const NIGHT: Rgb = [4, 8, 36], GRASS: Rgb = [12, 92, 28], WALL: Rgb = [160, 58, 8], ROOF: Rgb = [255, 112, 84];
  const LIGHT: Rgb = [255, 220, 120], LETTERS: Rgb = [60, 180, 255], STAR: Rgb = [255, 255, 255];
  const rows = (x0: number, x1: number, y0: number, y1: number, size: number): Point[] => {
    const points: Point[] = [];
    for (let y = y0, left = true; y <= y1; y += size, left = !left) points.push([left ? x0 : x1, y], [left ? x1 : x0, y]);
    return points;
  };
  const arc = (cx: number, cy: number, rx: number, ry: number, from: number, to: number): Point[] =>
    Array.from({ length: 25 }, (_, i) => {
      const a = (from + (to - from) * i / 24) * Math.PI / 180;
      return [Math.round(cx + rx * Math.cos(a)), Math.round(cy + ry * Math.sin(a))];
    });
  /* Each stroke: when it starts and how long it takes (ms), its brush and its points */
  const strokes: { ms: number; size: number; color: Rgb; points: Point[] }[] = [
    { ms: 900, size: 10, color: GRASS, points: [[0, 59], [191, 59]] },
    { ms: 900, size: 2, color: WALL, points: rows(22, 42, 39, 53, 2) },
    { ms: 500, size: 2, color: ROOF, points: [[16, 39], [32, 26], [48, 39]] },
    { ms: 300, size: 2, color: LIGHT, points: rows(29, 34, 43, 47, 2) },
    ...([[[64, 18], [64, 34]], [[74, 18], [74, 34]], [[64, 26], [74, 26]],
      [[90, 18], [80, 18], [80, 34], [90, 34]], [[80, 26], [88, 26]],
      [[96, 18], [96, 34], [106, 34]], [[112, 18], [112, 34], [122, 34]]] as Point[][])
      .map((points) => ({ ms: 260, size: 2, color: LETTERS, points })),
    { ms: 450, size: 2, color: LETTERS, points: arc(133, 26, 6, 8, -90, 270) },
    { ms: 150, size: 16, color: LIGHT, points: [[168, 14]] },  // the moon: a disc, then the night over a part of it
    { ms: 150, size: 14, color: NIGHT, points: [[174, 11]] },
    ...([[10, 8], [52, 6], [31, 14], [101, 9], [131, 5], [145, 20], [183, 34], [154, 40], [58, 44], [118, 46]] as Point[])
      .map((point) => ({ ms: 80, size: 1, color: STAR, points: [point] })),
  ];
  /* Every stroke cut into the points the pointer goes through */
  const PAUSE_MS = 90;
  let at = 300;
  const moves: { at: number; size: number; color: Rgb; points: Point[] }[] = [];
  for (const { ms, size, color, points } of strokes) {
    const dense: Point[] = [points[0]];
    for (let i = 1; i < points.length; i++) {
      const [a, b] = [points[i - 1], points[i]];
      const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / 3));
      for (let k = 1; k <= n; k++)
        dense.push([Math.round(a[0] + (b[0] - a[0]) * k / n), Math.round(a[1] + (b[1] - a[1]) * k / n)]);
    }
    for (let i = 0; i < dense.length; i++)
      moves.push({ at: at + ms * i / dense.length, size, color, points: dense.slice(Math.max(0, i - 1), i + 1) });
    at += ms + PAUSE_MS;
  }
  send((writer) => writer.clear(NIGHT));
  return {
    still: (at + 1000) / 1000,
    recording: run(at + 2000, (t) => {
      while (moves.length && moves[0].at <= t) {
        const { size, color, points } = moves.shift()!;
        send((writer) => writer.stroke(size, color, points));
      }
    }),
  };
}

/* The tiles mode's items in turn, as in Megazillo's YAML but quicker, with invented values: two counters, then two items
   of two rows. The Wi-Fi item has no value, so it is skipped: its icon is kept on the display, which has none here.
   Chosen by the `item` service, not by a `dwell` of the test bench, which loses the lists of a mode's options
   (thresholds, show_if) */
async function tiles() {
  const { fw, run } = await start('tiles', {
    'tiles.i0.r0': '1229870', 'tiles.i1.r0': '248',
    'tiles.i2.r0': '76', 'tiles.i2.r0.detail': '2026-11-25T13:42:00Z',
    'tiles.i2.r1': '41', 'tiles.i2.r1.detail': '2026-11-28T08:00:00Z',
    'tiles.i3.if': 'printing', 'tiles.i3.r0': '63', 'tiles.i3.r0.detail': '5220', 'tiles.i3.r1': '184',
  });
  const ITEMS = ['YouTube', 'GitHub', 'Claude', 'U1 printing'], EACH_MS = 3500;
  const show = (i: number) => {
    if (!fw.service('item', { name: ITEMS[i] })) throw new Error(`the display has no item ${ITEMS[i]}`);
  };
  show(0);
  run(1000, () => undefined);
  let shown = 0;
  return {
    still: 9,
    recording: run(ITEMS.length * EACH_MS, (t) => {
      if (Math.floor(t / EACH_MS) > shown) show(++shown);
    }),
  };
}

/* The tiles mode, a counter that goes past its million (on_change: celebrate, milestone: 1000000): its digits roll,
   then the confetti. The other items have no value: they are skipped */
async function tilesChange() {
  const { fw, run } = await start('tiles', { 'tiles.i0.r0': '999958' });
  let changed = false;
  return {
    still: 2.6,
    recording: run(6000, (t) => {
      if (t >= 1500 && !changed) {
        changed = true;
        fw.input('tiles.i0.r0', '1000274');
      }
    }),
  };
}

const RECORDINGS: Record<string, () => Promise<{ still: number; recording: Parameters<typeof writeFrames>[1] }>> =
  { paint, tiles, 'tiles-change': tilesChange };
const scratch = join(WEB, '../build/illustrations/megazillo');
mkdirSync(scratch, { recursive: true });
for (const name of names.length ? names : Object.keys(RECORDINGS)) {
  if (!RECORDINGS[name]) throw new Error(`${name}: not one of ${Object.keys(RECORDINGS).join(', ')}`);
  const { still, recording } = await RECORDINGS[name]();
  const frames = join(scratch, `live-${name}.bin`);
  writeFrames(frames, recording);
  // cell and max-mb: the defaults of illustrations/megazillo.yaml
  const out = execFileSync(python(), [join(WEB, 'simulator/tools/make_gif.py'), frames, join(MEDIA, `${name}.webp`),
    '--cell', '4', '--max-mb', '3', '--still', String(still), join(MEDIA, `${name}.png`)], { encoding: 'utf8' });
  console.log(out.trim());
}
