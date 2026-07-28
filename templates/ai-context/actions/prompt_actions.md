# Prompt Actions

Prompt Actions are actions to interact with the user on the computer, asking for input information, alerting or confirmation messages.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## prompt.alert

Opens an alert screen presenting a message to notify the user.

**Best practices:**
- Use to notify users about important information or process status
- The process will be held until the user clicks the button
- Access the clicked button text using `$clicked_button` after execution
- Keep messages clear and concise
- Use descriptive `title` to help users understand the context
- Customize `button` text if needed (default is 'OK')
- Use for non-critical notifications that require user acknowledgment

## prompt.confirm

Open a screen presenting a message with customizable buttons for user confirmation.

**Best practices:**
- Use when you need user confirmation or choice between multiple options
- The process will be held until the user clicks a button
- Access the clicked button text using `$clicked_button` after execution
- Provide clear button labels that indicate the action (e.g., 'Yes', 'No', 'Cancel')
- Use `buttons` list to define multiple options (e.g., ['Yes', 'No', 'Cancel'])
- Always check which button was clicked before proceeding with actions
- Use descriptive `title` to help users understand the context
- Keep the message text clear about what is being confirmed

## prompt.password

Open a screen to get a password or any kind of secret information.

**Best practices:**
- Use for sensitive information that should be masked
- All text inserted will be masked for security
- Access the input value using `$input` after execution
- Use `default_value` to pre-fill the input if needed
- Customize `mask` character if needed (default is '*')
- **Never log or display the password value** - keep it secure
- Validate the password input before using it
- Use descriptive `title` to indicate what password is being requested

## prompt.prompt

Open a screen to get text information from the user.

**Best practices:**
- Use to collect user input during automation execution
- Access the input value using `$input` after execution
- Use `default_value` to provide a suggested or default value
- Validate the input before using it in your automation
- Use descriptive `title` to indicate what information is being requested
- Keep the message text clear about what input is expected
- Handle empty input if the field is required
