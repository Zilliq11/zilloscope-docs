# Keeping the documentation up to date

This documentation is in a separate, public repository:
[`zilloscope-docs`](https://github.com/docteurzoidberg/zilloscope-docs). The SDK’s `CLAUDE.md` makes it a rule:
**a change that touches what the documentation describes updates it in the same work**, in both languages. The agent
applies it by itself, as long as it finds the repository.

## Placing it

Clone it next to the SDK:

```sh
git clone https://github.com/docteurzoidberg/zilloscope-docs.git ../zilloscope-docs
```

Elsewhere, give its path with the `ZS_DOCS` key of `.env` (relative to the SDK’s root).

## What the rule covers

| A change of… | updates… |
|---|---|
| services, entities, YAML options | the user guide (Home Assistant, Customise) and the reference |
| the behaviour of the modes, the effects, the notifications, the stream | the pages concerned in both guides |
| the card, the add-on | Home Assistant integration, Streaming images |
| a tool and its commands | The tools |
| a display project | its page in Projects |
| a project’s effects, or their options | its effects page, in Projects |
| the pixels of Megazillo or of the Zillominee | its illustrations |

A page not written yet is updated through its description, in `.vitepress/toc.ts`.

## Both languages

Each page exists in English and in French (`fr/`). `npm test`, in `zilloscope-docs`, checks that they move together:
a page changed without the other is reported, until it is translated or the change is accepted without translation
(`npm run languages:accept -- <page>`).

## The illustrations

The images of Megazillo and of the Zillominee are drawn from the simulator, in the look of their LEDs. After a change of
pixels, with the project’s name:

```sh
cd web
npm run illustrate -- megazillo
```

In detail, and what checks the documentation: [The documentation’s tools](/dev/tools/docs-tools).

## With the agent

Nothing more to ask: the agent updates the documentation with the change. For a whole page, the same approach as for
the code works well: a draft in the language of your choice, your review, then the translation. Changes to the
documentation are sent to the `zilloscope-docs` repository by pull request.
