# Add your project

Have you built a display on Zilloscope? It can join the [list of projects](./), with its card and its page, as
Megazillo and the Zillominee have.

## What to send

| Information | Example |
|---|---|
| the display's **name** | Megazillo |
| a **sentence** that introduces it | A wall display of six HUB75 panels. |
| its **creator**, and a link to them (website, GitHub profile…) | DrZoid |
| its **size**, in pixels | 192 × 64 |
| its **LEDs** | six 64 × 32 HUB75 panels |
| its **board** | ESP32-S3 |
| **photos** or **GIFs** of the display lit; one of them will be its thumbnail in the list | a photo of the clock |
| a link to its **repository**, if it is public | |

Anything else is welcome: its story, its enclosure, its power supply, its own screens and effects.

## How to send it

By a **pull request** on the repository of this documentation,
[docteurzoidberg/zilloscope-docs](https://github.com/docteurzoidberg/zilloscope-docs):

1. the project's page and the page of its effects, in both languages: `<name>.md` and `<name>-effects.md`, in
   `user/projects/` and in `fr/user/projects/`, on the model below;
2. its card in the list, in the header of `user/projects/index.md` and of `fr/user/projects/index.md`;
3. its images in `public/media/<name>/`, each one noted in `illustrations/MAP.md` with the pages that show it.

The repository's `README.md` says how to run the site locally (`npm run dev`) and check it: `npm test` checks that
both languages move together and that every image is noted.

## Its pages

Every project has the same pages, so that one can move easily from one to another. The first one introduces it:

| Section | What it says |
|---|---|
| the summary, at the top | the size, the LEDs, the board, the creator, an image |
| **Its story** | where the display comes from |
| **The hardware** | the LEDs, the board, the power supply, the enclosure |
| **Its ESPHome configuration** | extracts of its YAML: what sets it apart |
| **Its screens** | its screens and the view of each mode, then their types and their options |
| **Its effects** | a few images, and a link to the second page |

The second page, “…’s effects”, shows them all:

| Section | What it says |
|---|---|
| **one per effect type** | each of its effects: its name, its options in the YAML, what it shows, its image |
| **Type options** | a table: the options of each type, their values, the default one |

See [Megazillo](./megazillo) and [its effects](./megazillo-effects), [the Zillominee](./zillominee) and
[its effects](./zillominee-effects).

## In the list

The list of projects is made of cards, one per display: the thumbnail, the name, the sentence that introduces it, its
size, its LEDs, its board and its creator. Once the pull request is accepted, the published site shows the project to
everyone.
