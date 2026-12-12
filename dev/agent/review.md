# Reviewing the repository

The `zilloscope-review` skill makes a **review of the repository by domain**, read-only: the core, the projects, the
web page, the add-on, the tools, and the contracts that pass from one language to another. It finds what can break,
what has aged, what lacks tests; the corrections come next, lot by lot, at your request.

## What to ask

| A request | The review |
|---|---|
| “Do a new full review of the repository by domain.” | **full**: one file per domain, and an overview |
| “Review the add-on and the web page.” | **targeted, by domains**: only those, redone |
| “A security review.” “A review of the tests.” | **targeted, by theme**: one file across the domains |

## How it goes

```text
domains proposed ─► your agreement ─► reviews ─► overview ─► report
```

1. The agent proposes the domains, what each one covers and its findings’ prefix (two letters), then asks you to
   start the review.
2. The previous series is archived.
3. An agent in the background reviews each domain, one after the other; a second one writes the overview: the
   synthesis, the priorities, the order of the correction lots.
4. The agent reports to you.

During the review, nothing changes: no file tracked by git, no firmware, no deployment, nothing announced on the
network, no secret read. Only the review files are written, in `plans/`, out of git.

| File | Content |
|---|---|
| `plans/REVIEW-<DOMAIN>.md` | the findings of a domain, each with its id (`CO3`, `WB7`…), its severity and its proposed fix |
| `plans/REVIEW-<THEME>.md` | a review by theme |
| `plans/REVIEWS.md` | the overview, which also tracks the corrections |

## Correcting

You choose the lots to correct; the agent can write their plan (`plans/plan-review-fixes.md`, one step per lot,
marked when done). Each lot is corrected
in its own commit, then the finding is marked corrected in its review, with the commit, and the overview keeps the
count: “N findings corrected out of M”. Deliveries to the device or to Home Assistant are grouped, for a single flash
at the end.

## What to check

- The domains cover the whole repository, or say what they leave out.
- A surprising finding is checked in the code before it is corrected: the review can be wrong.
- The overview is up to date after each lot.
