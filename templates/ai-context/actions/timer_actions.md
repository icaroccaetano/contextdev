# Timer Actions

Timer Actions are actions to handle with timers.

## timer.wait_for

Stops the execution for a given number of seconds.

**Best practices:**
- Use to add delays between operations when needed
- Use to wait for external processes or systems to complete
- Use to avoid overwhelming systems with rapid requests
- Specify `seconds` as a number (can be decimal for fractions of seconds)
- Consider using more specific wait actions (e.g., chrome.wait_element) when waiting for specific conditions
- Use sparingly - prefer waiting for specific conditions rather than fixed delays when possible
