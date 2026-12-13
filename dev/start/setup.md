# /setup

`/setup` is a skill of the repository, to run in Claude Code at the root of `zilloscope-sdk`. It sets up your
development environment with you, step by step, and writes skills fitted to your machine and your Home Assistant.

```text
survey ─► questions ─► .env, answers ─► recap ─► write ─► check
```

Three rules all along:

- **Nothing changes in Home Assistant**: the survey only reads. No mDNS, no firmware, no simulator started.
- **Secrets never go through the conversation**: the Home Assistant token and the Samba password are pasted into
  `.env` by you. The agent only knows whether they are set.
- **Nothing is overwritten silently**: a `.env` key that already has another value, or a file you changed, only
  changes with your agreement.

## 1. The survey

The agent surveys what your machine has: Python, Node, Emscripten, ESPHome, Rust, Docker, whether Home Assistant
answers, and the session’s MCP servers. It shows you a summary, one line per tool, with the command that would
install what is missing (`tools/doctor.py` gives the same lines).

## 2. The questions

Only what the survey cannot guess; what it already knows goes into the recap.

| Question | What it sets |
|---|---|
| The displays | the projects of `projects/` you use |
| The real devices | those you have as hardware; “none”: simulators only |
| The build tools | your machine’s, or the repository’s Docker image (the only choice on Windows and macOS) |
| Home Assistant | none, HA OS or Supervised, Container or Core; its address |
| Copying the files | how the card and the add-on reach Home Assistant: Samba share (`unc` on Windows, `smb`), SSH add-on (`ssh`), mounted folder (`mount`), or by hand (`manual`: no automatic method is required) |
| Acting in Home Assistant | a token in `.env` (only if you accept it), an MCP server of the session, or by hand |
| Visible changes | only when you ask for them, or within the tasks you start (deploying the card, for instance) |
| The simulators’ mDNS | never without asking you (recommended), or allowed: the announcement makes Home Assistant discover each simulator as a new device |

A last, optional question gathers what the agent should know about your installation (paths of the dashboards,
devices already added…).

## 3. `.env`

The agent writes the keys that follow your answers (`ZS_TOOLCHAIN`, `ZS_HA_HOST`, `ZS_HA_COPY` and those of the
method, `ZS_HA_ARCH` read from Home Assistant, `ZS_LANG`, `ZS_PC_HOST`…) with `tools/setup/settings.py`. For a secret, it adds the empty line, and you paste
the value after the `=`.

It also offers, and runs only on your agreement: the venv of the Python tools (a few minutes: ESPHome is large), the
path of an emsdk placed elsewhere, building the Docker image (long the first time).

## 4. The recap, then the writing

Before writing anything, the agent shows: the skills it will produce, those it leaves out and why, the files created
or changed, the `.env` keys, what stays to be done by hand. You validate, or go back to an answer.

It then writes:

| File | Content |
|---|---|
| `.env` | your settings (out of git) |
| `CLAUDE.local.md` | a managed block: your answers, for the agent (the rest of the file is never touched) |
| `.claude/skills/<skill>/` | the skills that fit your machine, produced from `.claude/setup/templates/`: `simulator`, `card-deploy`, `cast-addon`, `integration-deploy`, `new-display` |
| `.claude/setup/profile.json` | the survey and your answers, for next time |

A skill you wrote or changed by hand is not replaced without your agreement. What each skill does:
[The repository’s skills](/dev/agent/skills).

## 5. The check

The agent checks that nothing is left to change, then tries each skill without making anything visible in Home
Assistant (the list of simulators, a build of the card without copying it, reading the add-on). It then says what is
ready, what is missing, and what stays by hand. The new skills show in a new Claude Code session if they do not
appear in this one.

## Later

| When | What |
|---|---|
| After a `git pull` that changes a skill template | `/setup` again: only the new questions are asked |
| When a skill fails on your machine, or to see what would change | `/setup check`: it surveys again and shows the differences, writing nothing |
| You want to change a skill for everyone | change its template in `.claude/setup/templates/`, then `/setup` |

Next: [your first simulator](/dev/start/first-simulator).
