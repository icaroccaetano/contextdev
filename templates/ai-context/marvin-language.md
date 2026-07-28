# Marvin language and runtime

## What Marvin is

Marvin is an RPA platform that bundles many automation tools (called **actions**) behind a
single runtime. It runs as a persistent executable (`.exe`) on the machine, and scripts are
launched from a central console.

Everything a script needs — the Python interpreter, every action namespace, every bundled
library — lives inside that executable. This has one consequence that drives most of the
rules below: **a script is not a standalone Python program.** It only runs inside Marvin.

## Project structure

Each script lives in its own folder, named after the script:

```
scripts/
└── clicar_windows/
    ├── script.mvn          # entry point — always this exact name
    ├── fail.mvn            # optional — runs automatically if script.mvn fails
    └── assets/
        └── windows.png     # images and resources used by the script
```

- **`script.mvn`** is always the entry point. Execution always starts here.
- **`fail.mvn`** is optional. Marvin runs it automatically when `script.mvn` fails with an
  unhandled error.
- **`assets/`** holds images and other resources, mainly for screen-recognition and mouse
  actions.

Where the `scripts/` folder itself lives is Marvin infrastructure configuration and does not
affect how you write a script.

## The language: Python, plus two extensions

Scripts are written in **Python** and run inside the Marvin runtime. Despite the `.mvn`
extension, the code is ordinary Python syntax and semantics — standard library and
third-party libraries both work.

There are exactly two things that are **not** plain Python:

1. **Action namespaces are pre-injected globals** (see below) — there are no imports.
2. **Process variables are read with a `$` prefix** (see below) — `$` is not valid Python
   syntax and is resolved by the Marvin runtime before execution.

Everything else you know about Python applies unchanged.

## Actions: never write an import

Action namespaces are already available as globals inside the runtime. Call them directly:

```python
mouse.click_image("windows.png")
```

**Do NOT write any import for actions.** All of the following are wrong and will not work:

```python
import mouse                              # WRONG
from marvin_actions import mouse_actions  # WRONG
from marvin import mouse                  # WRONG
```

This applies only to actions. Regular Python imports for standard or third-party libraries
(`import json`, `import pandas`) work normally.

## Namespaces are NOT derivable from the module name

Each action module is documented in `.ai-context/actions/<module>_actions.md`, but the
namespace you call in code is **not** the file name with `_actions` removed. Most modules
follow that pattern; several do not, and two use a second level:

| Documentation file | Namespace to call in code |
|---|---|
| `mouse_actions.md` | `mouse.` |
| `windows_actions.md` | `windows.` |
| `vault_actions.md` | `vault.` |
| `ai_actions.md` | `ia.` — **not** `ai.` |
| `email_office_365_actions.md` | `office365.` |
| `s3_actions.md` | `aws.s3.` — two levels |
| `google_sheets_actions.md` | `google.sheets.` — two levels |

**Never infer a namespace from the file or module name.** Every entry in
[marvin-actions-index.md](marvin-actions-index.md) carries a `**Namespace:**` line with the
exact prefix to type. That index is the next step after this file — go there to pick the
modules your task needs, then open only those module docs.

## Process variables: the `$` prefix

Marvin keeps a **process variable store** alongside normal Python variables. Entries in that
store are read with a `$` prefix. This is the single most important Marvin-specific construct
— it appears in almost every script.

### Reading

`$name` can be used **anywhere a normal Python expression is valid**. All of these are correct:

```python
config = $yaml                          # right-hand side of an assignment
helper.open_yaml_config($ymlfile)       # argument to an action
printar_valor($x)                       # argument to your own function
soma = 1 + $x                           # inside an arithmetic expression
console.log(f"O valor vale {$x}")       # inside an f-string
```

**Types are preserved.** A process variable holds a real Python value, not a string:
`helper.set_process_var('x', 1)` followed by `1 + $x` evaluates to `2`, not `"11"`.

Mechanically, the runtime rewrites `$name` into a function call that fetches the value from the
store. That is why it composes like any other expression — and why it can never be assigned to.

### Writing

Create or update a process variable with `helper.set_process_var(name, value)`. The name is
passed as a **plain string, without the `$`** — the `$` is only for reading:

```python
helper.set_process_var('ymlfile', r'C:\Program Files\Marvin\scripts\coleta\config.yml')
helper.open_yaml_config($ymlfile)
config = $yaml
```

**Never assign to `$name` directly.** Because `$name` compiles to a function call, assigning to
it is a `SyntaxError`:

```python
$y = 'tchauu'                          # WRONG — SyntaxError
helper.set_process_var('y', 'tchauu')  # correct
```

This failure happens at **compile time, before any line of the script runs**. Two consequences:

- `try`/`except` cannot catch it. Wrapping `$y = ...` in a `try` block does not help — the
  script never starts.
- Nothing executes at all, so no process variable gets set, and `fail.mvn` sees an empty store.

### The store is global — Python scoping does not apply

Process variables are not Python locals. They live in a single flat store, so a function can
read and write them with no parameters, no `global` keyword, and no return value:

```python
def printar_valor():
    console.log(f"O valor de x vale {$x}")   # reads the store directly

def criar_var_y():
    helper.set_process_var('y', 'tchauu')    # writes the store directly

helper.set_process_var('x', 'oiiii')
printar_valor()                              # logs: O valor de x vale oiiii
criar_var_y()
console.log(f"O valor de y vale {$y}")       # logs: O valor de y vale tchauu
```

`$y` is visible at module level after `criar_var_y()` returns, even though it was set inside the
function.

### Reading a name that was never set returns `None`

Reading an unset process variable does **not** raise — it evaluates to `None`:

```python
console.log(f"valor: {$nunca_definido}")     # logs: valor: None
```

This is a silent failure mode: a typo in a `$` name produces `None` instead of an error, and the
script keeps running with bad data. Check the spelling against the action's doc, and guard
explicitly when a variable may legitimately be unset.

### Overwriting

Setting an existing name replaces the previous value, and every later `$name` read sees the
new one. Values are read at the moment the line executes:

```python
helper.set_process_var('x', 'valor 1')
console.log(f"O valor vale {$x}")       # logs: O valor vale valor 1

helper.set_process_var('x', 1)
soma = 1 + $x                           # $x is now 1, so soma = 2
helper.set_process_var('x', soma)
printar_valor($x)                       # logs: O valor vale 2
```

The same applies to actions that write into the store: calling `screen.find_image` twice
overwrites `$x` and `$y` with the second result. **If you need a value after another call
that writes the same name, copy it into a normal Python variable first.**

### Action results land in the same store

Actions do not return values the way Python functions do. An action that produces a result
publishes it into a **predefined** process variable:

```python
windows.get_clipboard()
texto = $clipboard

mouse.click_image("windows.png")
posicao_x = $x
posicao_y = $y
```

The name is fixed by the action — it is not chosen by the caller. `vault.get_password` sets
`$password`, `screen.find_image` sets `$x`, `$y`, `$width` and `$height`, `b1.login` sets
`$b1_connection`, and so on.

**Always look up the variable name in the action's doc.** Do not guess it from the action name.

## Assets: reference images by bare filename

Images live in the script's own `assets/` folder, and are referenced in code by **bare
filename only** — no path, no `assets/` prefix. Marvin resolves the file against the current
script's `assets/` folder.

Given this layout:

```
scripts/clicar_windows/
├── script.mvn
└── assets/
    └── windows.png
```

`script.mvn` refers to that image as:

```python
mouse.click_image("windows.png")          # correct
```

Not as:

```python
mouse.click_image("assets/windows.png")                        # WRONG
mouse.click_image("scripts/clicar_windows/assets/windows.png")  # WRONG
mouse.click_image("C:/scripts/clicar_windows/assets/windows.png")  # WRONG
```

## Failure handling: `fail.mvn`

When `script.mvn` raises an unhandled error, Marvin automatically runs `fail.mvn` if that file
exists in the script folder.

**`fail.mvn` can read the process variables set by `script.mvn`.** The store survives the
failure, so `$` values are available for cleanup, logging or notification:

```python
# script.mvn
helper.set_process_var('x', 'oiiii')
console.log(f"O valor vale {$x}")
msaonbdujawe                    # NameError

# fail.mvn
console.error(f"Falha no script - Mas a variavel ta aqui: {$x}")
```

```
O valor vale oiiii
failed to execute script, exiting with error => builtins.NameError,
  with message: name 'msaonbdujawe' is not defined, at line line 7
Falha no script - Mas a variavel ta aqui: oiiii
```

This makes the store the way to pass context to the failure handler: set a process variable at
each meaningful step of `script.mvn`, and `fail.mvn` reports exactly where it stopped.

### The store is only as complete as the point of failure

`fail.mvn` sees whatever was set **before** the error. Anything not yet reached reads as `None`
(see above) — so never assume a variable is populated there.

The extreme case is a **`SyntaxError`**: the script fails to compile, no line ever executes, and
`fail.mvn` finds the whole store empty. Every `$` read there returns `None`. A failure handler
that assumes `$documento_atual` holds a real value will log `None` rather than crash, which is
easy to misread as data loss when it was actually a compile error.

## Constraints and failure modes

- Scripts always start at `script.mvn`.
- Scripts are stateful and drive real UI elements — order of operations matters, and a step
  that assumes the wrong window or screen state will fail.
- Image-based actions (`screen.*`, `mouse.click_image`) depend on screen resolution, display
  scaling and the current UI state. They fail when the expected element is not visible.
- Never use `print()` for logging or debugging. Use `console.*` actions, so that output is
  captured by the orchestrator.
