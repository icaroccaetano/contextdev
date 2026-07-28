# Zendesk Actions

Zendesk Actions allow you to interact with tickets and other resources through the Zendesk API.

**Important:** All Zendesk actions must use the Zendesk connection instance created by the connect action. Actions expose returned values as state variables that can be read using the `$` prefix.

## zendesk.connect

Establish a connection with Zendesk API using provided credentials.

**Best practices:**
- **This is the first action to call** - all other Zendesk actions require the connection returned by this action
- Use `email` and `password` for basic authentication
- Use `token` for API token authentication (recommended for API access)
- Use `oauth_token` for OAuth authentication
- Provide `subdomain` to specify your Zendesk instance
- Access the connection using `$zendesk` after execution
- Store the connection in a variable to reuse across multiple Zendesk operations
- Store credentials securely - never hardcode them in the code

## zendesk.search

Search for tickets in Zendesk based on provided criteria.

**Best practices:**
- **Use the connection obtained with zendesk.connect** as the first parameter
- Pass search filters and criteria as `kwargs` (keyword arguments)
- Access the tickets list using `$tickets` after execution
- Validate if the list is not empty before processing
- Use Zendesk search syntax for filtering tickets
- Each ticket in the list is represented as a dictionary with ticket fields

## zendesk.add_tags

Add tags to a specific Zendesk ticket.

**Best practices:**
- **Use the connection obtained with zendesk.connect** as the first parameter
- **Always verify the ticket exists** before adding tags
- Pass `tags` as a list of strings or a single string
- Handle ValueError if tags parameter is not a string or a list
- Use descriptive tag names for better organization
- Tags are added to existing tags, not replaced

## zendesk.change_status

Change the status of a specific Zendesk ticket.

**Best practices:**
- **Use the connection obtained with zendesk.connect** as the first parameter
- **Always verify the ticket exists** before changing status
- Use valid status values (e.g., "solved", "open", "pending", "closed")
- Validate the new_status value before calling
- Use to update ticket workflow during automation
- Common statuses: "new", "open", "pending", "hold", "solved", "closed"
