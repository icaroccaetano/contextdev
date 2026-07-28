# Action doc format

> This file is template-internal: it starts with `_`, so it is **not** copied into the
> user's project. It is a reference for whoever writes or updates the action docs.

One file per action module, named after the module: `vault_actions.md`, `excel_actions.md`.

Every file here also needs an entry in `../marvin-actions-index.md`. A module missing from
the index is a module the agent will not find — it does not list this directory on its own.

Keep each doc self-contained: the agent usually reads one file alone, without its neighbors.

---

## Template

```md
# <Module> Actions

<One or two sentences: what this module is for.>

**Important:** <optional — module-level rule that applies to every action below, e.g.
required setup, credentials, or conflicts with other modules.>

## <namespace>.<action_name>

<What it does, in one sentence. Use the real invocation name — `vault.get_password`,
not the Python path.>

**Best practices:**
- Preconditions that must hold before calling it.
- Which parameters matter and what they accept (`system`, `user`, `seconds`, ...).
- How to read the result (state variables via the `$` prefix, e.g. `$password`).
- Exceptions it can raise and what to do about them.
- When to prefer a different action instead.

## <namespace>.<next_action>

(repeat the block above for each action in the module)
```

## Conventions

- **Action heading = invocation name.** `## chrome.wait_element`, not
  `## chrome_actions.wait_element()` and not a prose title.
- **Return values are state variables.** Actions expose results through the `$` prefix
  (`$password`). Say explicitly which variable an action sets.
- **Best practices are prescriptive.** Write "use X to do Y", "never log the password",
  "verify Z before calling" — not neutral description. These bullets are what steers the
  agent at generation time.
- **Security notes are mandatory** whenever an action touches credentials, PII or
  destructive operations.
