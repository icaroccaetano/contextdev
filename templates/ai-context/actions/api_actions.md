# API Actions

## api.get

Do a request using GET method.

**Best practices:**
- Use for read operations that don't modify data
- Always define appropriate `timeout` to avoid hangs
- Check `status_code` before processing the response
- Use `headers` for authentication when needed
- Validate if `json` is not None before accessing properties when expecting JSON

## api.post

Do a request using POST method.

**Best practices:**
- Use to create new resources or send data
- Prefer `json` for structured data instead of `data` with strings
- Always check `status_code` to confirm success (200-299)
- Use `headers` to define Content-Type when needed
- Define appropriate `timeout`, especially for file uploads
- For uploads, use `files` with dictionary of files

## api.put

Do a request using PUT method.

**Best practices:**
- Use to update complete resources
- Always check `status_code` to confirm the update
- Use `json` for structured data
- Define appropriate `timeout`

## api.delete

Do a request using DELETE method.

**Best practices:**
- Use to remove resources
- Always check `status_code` to confirm removal (usually 200 or 204)
- Be careful with destructive operations - validate before executing
- Define appropriate `timeout`

## api.patch

Do a request using PATCH method.

**Best practices:**
- Use for partial resource updates
- Always check `status_code` to confirm the update
- Use `json` for structured data
- Define appropriate `timeout`
