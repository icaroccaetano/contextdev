# Console Actions

**General rule:** When you need to make any log, **DO NOT use print()** - end users don't have access to the terminal. **ALWAYS use console actions** to make any kind of log. It's important that the log is always direct and easy to understand.

## console.log

Log a message to user.

**Best practices:**
- Use for general information and debug
- Keep messages clear and objective
- Use to track flow progress

## console.success

Log a success message to user.

**Best practices:**
- Use to indicate successfully completed operations
- Use after successful validations or completion of important steps
- Keep messages positive and informative

## console.warning

Log a warning message to user.

**Best practices:**
- Use to alert about situations that may cause problems
- Use when something is not ideal but doesn't prevent execution
- Keep messages that guide about what may happen

## console.error

Log an error message to user.

**Best practices:**
- Use for errors that prevent normal execution
- Use before throwing exceptions or interrupting the flow
- Keep messages that explain the problem clearly
