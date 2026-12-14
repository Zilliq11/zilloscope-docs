# The card

The Home Assistant card `custom:zilloscope-card` and the projects’ mirror modules are served from
`/config/www/zilloscope/` of Home Assistant. What the card shows: [The card](/user/home-assistant/card).

| File | What it is | Changes when |
|---|---|---|
| `zilloscope-card.js` | the card, a dashboard resource | the code of `web/card/` changes |
| `<project>.js` | a project’s mirror module, its WebAssembly included | the YAML or the drawing code changes |

## With the agent

```text
Deploy the card.
Copy Megazillo’s mirror module again.
```

The `card-deploy` skill runs everything below: building, copying to Home Assistant only the files that changed, by
the method chosen at `/setup`, bumping the resource’s version when the card itself changed, then checking the card in
the browser. `/setup` writes it only if you have a Home Assistant ([The repository’s skills](/dev/agent/skills)).

## Building

```sh
cd web && npm run card
```

Vite builds the card, then `tools/build_card.py` gathers in `build/card/` the card and the mirror module of every
display built to WebAssembly (`build/wasm/<project>_web.mjs` becomes `<project>.js`). Any other file is removed from
it, such as a renamed project’s module: the folder keeps only what Home Assistant must serve.

## Copying to Home Assistant

```sh
python3 tools/deploy_card.py [--dry-run] [--no-build] [project…]
```

It builds the mirror modules (`build_wasm.py <project> web`) and the card, then copies into `/config/www/zilloscope/`
**only the files that changed** (compared by SHA-256):

- **the modules before the card**: a new card never looks for a missing module;
- **each file whole**: it is written under a temporary name, then renamed; a cut copy leaves the old file, never a
  truncated one;
- by default, every display but `testbed`.

The copy goes through `ZS_HA_COPY`: the Samba share (`unc` on Windows, `smb` with a user), a mounted folder (`mount`),
the SSH add-on (`ssh`), or `manual` (nothing is copied, the script says which files go where).

## The resource’s version

**A mirror module** needs nothing more: the card loads it as `<project>.js?v=<fingerprint>`, and the fingerprint
changes with the YAML and the drawing code.

**The card** is a dashboard resource, `/local/zilloscope/zilloscope-card.js?v=<n>`. When it changed, the script says
so, and its version must go up in Home Assistant, otherwise browsers keep the old one:

```sh
python3 tools/ha_api.py card-resource --bump
```
