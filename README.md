# Zilloscope documentation

The documentation site of the Zilloscope displays: a static VitePress site, published on GitHub Pages by
`.github/workflows/docs.yml`. This file is not a page of the site.

The code of the displays (base, projects, simulator, tools) lives in the
[`zilloscope-sdk`](https://github.com/docteurzoidberg/zilloscope-sdk) repository; this repository only holds the site.

## Commands

```sh
npm install
npm run dev        # local site, reloaded on every change
npm test           # language script, and both languages kept in step
npm run build      # site in .vitepress/dist (DOCS_BASE=/<repository>/ for GitHub Pages)
```

## Two languages

- English at the root, French under `fr/`, with the **same file names** (`guide/x.md` and `fr/guide/x.md`). Pages
  are drafted in French, then translated.
- `npm run check` rejects a page without its twin, and a page that changed without the other since the pair was
  last accepted (`.vitepress/translations.json`). Once both are up to date: `npm run languages:accept`. For a change
  that needs no translation (a typo): `npm run languages:accept -- guide/x.md`.
- A page not translated yet holds the other language's text and `untranslated: true` in its frontmatter: a banner
  tells the reader.
- Language shown (`.vitepress/language.ts`): the choice made in the language menu, remembered; without a choice, the
  browser's language. A link opened in the other language leads to the same page in the chosen language.

## Illustrations

Megazillo is the reference display: its images illustrate the whole site. The list is in
`illustrations/megazillo.yaml`; the images (animated WebP and still PNG) are drawn on the PC and committed in
`public/media/megazillo/`, and a page calls them by `/media/megazillo/effects/fire.webp`.

They are drawn from the `zilloscope-sdk` repository, which finds this one through the `ZS_DOCS` key of its
`.env` (`../zilloscope-docs` by default, both repositories side by side):

```sh
cd ../zilloscope-sdk
python3 tools/build_wasm.py                  # if the code changed
cd web && npm run illustrate -- megazillo    # only redraws what changed (manifest)
```

An illustration holds no text specific to one language: the same images serve both. The exceptions are the doorbell
notification of the home page and the screenshots of Home Assistant, one per language.

**`illustrations/MAP.md`** maps every illustration of the site (recordings, diagrams and mock-ups in the pages, the
home page's mock-ups, screenshots of Home Assistant, social cards): what it shows, the pages that use it, how to
regenerate it and what in `zilloscope-sdk` it depends on. `npm test` checks that it matches the site
(`npm run illustrations:check` alone).

The screenshots of Megazillo's dashboard (`public/media/home-assistant/`) are taken in Home Assistant from
Megazillo's simulator; `scripts/ha-dashboard.py` writes the dashboard's YAML into its pages, the dashboards for the
simulator, and crops the screenshots (procedure in the map).

The covers of the media mode's image (`illustrations/covers/`) are drawn by `scripts/covers.py`, with Pillow: invented
albums, since a real cover is protected.

The social cards (`public/social-card-en.png`, `public/social-card-fr.png`) are the images shown when a link to the
site is posted on Discord, Mastodon, Slack... (Open Graph tags, `.vitepress/config.ts`). They hold the tagline, so
there is one per language. Redraw them with the site's fonts (Google Fonts) and Pillow:

```sh
python3 scripts/social-card.py --tiny5 'Tiny5[BLED,JITT,ROND,wdth,wght].ttf' --inter 'Inter[opsz,wght].ttf'
```

## License

- The code of the site (`.vitepress/`, `scripts/`, `.github/`): MIT License, see `LICENSE`.
- The pages and the images (`public/`): Creative Commons Attribution 4.0 (CC BY 4.0), see `LICENSE-CONTENT`. The
  code snippets shown in the pages may also be used under the MIT License.
