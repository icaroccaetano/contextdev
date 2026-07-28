# Teams Actions

Teams Actions allow you to interact with Microsoft Teams messaging.

**Important:** To use Teams actions, you need to create a webhook in your Teams channel first. Actions expose returned values as state variables that can be read using the `$` prefix.

## teams.send_message

Send message to a specific Teams channel.

**Best practices:**
- **Create a webhook in your Teams channel first** - go to channel settings, add "Incoming Webhook" connector
- Store webhook URLs securely - never hardcode them in the code
- Use the webhook URL provided by Teams after creating the connector
- Keep messages clear and concise for better readability
- Handle NotificationFailed exception if message delivery fails
- Use for notifications, alerts, or status updates in Teams channels
- Webhook URLs are channel-specific - use the correct webhook for each channel
