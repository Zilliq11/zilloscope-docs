# The repository’s skills

A **skill** is a procedure Claude Code loads before a task: the commands, the rules, the pitfalls, what to check. The
repository has two kinds: those in git, the same for everyone, and those `/setup` writes for your machine, from
templates.

## In git

| Skill | When it loads | What it does |
|---|---|---|
| `setup` | you type `/setup` or `/setup check` | sets up your environment and writes the other skills ([/setup](/dev/start/setup)) |
| `new-effect` | writing, porting, mocking up or speeding up an effect | animated mock-ups first, then the C++ on the drawing kits, the render budget and the measurement ([Writing an effect](/dev/agent/new-effect)) |
| `new-icon` | drawing, changing or checking an icon of the tiles mode | one style for every icon: a module of `tools/icons/` on the shared kit, the GIFs at each project's size, a preview sheet beside the other icons, `tests/icons/` |
| `zilloscope-review` | reviewing the repository by domain | a read-only review, then the corrections lot by lot ([Reviewing the repository](/dev/agent/review)) |

## Written by `/setup`

Each one is written only if your machine and your answers allow it; `/setup` says why it leaves one out.

| Skill | It needs | What it does |
|---|---|---|
| `simulator` | Node, emsdk, ESPHome (or the Docker image) | build, run, stop, watch and test the simulators |
| `card-deploy` | Home Assistant; Node, emsdk, ESPHome | build the card and the mirror modules, copy those that changed, raise the dashboard resource’s version |
| `cast-addon` | Home Assistant with a Supervisor (HA OS or Supervised); Rust and its musl target (or the image) | rebuild the Cast add-on, copy it, install the update, add a display to its options |
| `integration-deploy` | Home Assistant | copy the repository's Home Assistant integrations (`integrations/zilloscope-<name>/`) to `custom_components/`, restart Home Assistant with your agreement, check their entities ([Integrations](/dev/tools/integrations)) |
| `new-display` | nothing | create a display project and take it all the way to Home Assistant ([Creating a display](/dev/agent/new-display)) |

These skills carry the facts of your installation: your copy method, your Home Assistant, your displays. They live in
`.claude/skills/`, out of git.

## Loading them

The agent loads a skill by itself when your request matches its description; you can also name it (“with the
simulator skill, …”). A newly written skill shows in a new Claude Code session.

## Changing them

| You want to | Where |
|---|---|
| Change a skill for everyone | its template, `.claude/setup/templates/<skill>/SKILL.md`, then `/setup` to write it again on your machine; a skill in git, directly in `.claude/skills/<skill>/` |
| Change a skill for yourself only | your copy in `.claude/skills/<skill>/`: `/setup` then refuses to overwrite it without your agreement |
| See whether your skills are up to date after a `git pull` | `/setup check` |

## Adding a template

A skill written by `/setup` is a folder of `.claude/setup/templates/<skill>/` with two files; `tools/setup/render.py`
writes it from your answers, the same answers always giving the same file.

- **`SKILL.md`**, the skill's text, with values and blocks (no loops):
  - <code v-pre>{{ha.url}}</code>: a value of the context (`context()` in `render.py`: the system, the build tools' mode, Home
    Assistant's address and copy method, the tools found, the MCP servers...);
  - `<!-- if ha.copy == "smb" -->`, then `<!-- elif ... -->`, `<!-- else -->`, `<!-- end -->`: a block kept when its
    condition is true. A condition joins terms by `and` and `or` (`and` first, no parentheses); a term is `KEY` (true
    when its value is), `not TERM`, `KEY == "text"` or `KEY != "text"`. A directive alone on its line takes the line
    with it.
  - A key missing from the context is an error, in a value or in a condition: a typing error never passes silently.
- **`manifest.json`**:
  - `requires`: the conditions without which the skill is not written, each with the reason `/setup` gives
    (`{"ha": "no Home Assistant"}`; `{}`: always written);
  - `questions`: the answers of `/setup` its text depends on (`["ha.kind", "ha.copy"]`). Nothing reads them yet: they
    say which skills to look at again when a question of `/setup` changes.

```json
{
  "requires": { "ha": "no Home Assistant" },
  "questions": ["ha.kind", "ha.copy", "ha.token", "ha.changes"]
}
```

Then `python3 tools/setup/render.py --dry-run` shows what it would write on your machine, `/setup` writes it, and
`/setup check` tells the others, after their `git pull`, that a template changed. The template is in English, for
every user; a value that is a fact of your machine comes from the survey, never written in the template.

Next: [trying and shipping](/dev/agent/try-and-ship).
