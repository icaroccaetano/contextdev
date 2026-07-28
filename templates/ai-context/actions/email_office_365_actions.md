# Email Actions (Office 365)

**Important:** To use these actions you must have Azure app credentials: Tenant ID, Client ID, Client Secret and User ID. Actions expose returned values as state variables that can be read using the `$` prefix.

## office365.create_office365_client

Create a new connection to Office 365 API and load the initial list of emails.

**Best practices:**
- **This is the first action to call** - all other email actions require the client returned by this action
- Store Azure credentials securely - never hardcode them in the code
- Access the client using `$email_client` after execution
- Access email count using `$emails_count` to know how many emails are in the folder
- Access current folder using `$current_folder` (default is "Caixa de Entrada" / Inbox)
- Adjust `pagination_limit` based on your needs (default: 50)
- Specify `folder_name` if you want to start in a different folder than Inbox
- Store the client in a variable to reuse across multiple email operations

## office365.get_current_email

Return details for the email at the client's current position (active email).

**Best practices:**
- **Always use this action before accessing email details**
- Access email fields using: `$id`, `$from`, `$from_address`, `$subject`, `$date`, `$has_attachments`, `$html_body`, `$check_read`
- Check `$has_attachments` before trying to download attachments
- Use `$check_read` to determine if the email has been read
- The `$html_body` contains the full HTML content of the email

## office365.next_email

Move the current position to the next (more recent) email and return its details.

**Best practices:**
- Use to navigate forward through emails
- Access email details using the same state variables as get_current_email
- Check if there are more emails by comparing position with `$emails_count`
- Always access email details after moving to ensure you have the current email data

## office365.previous_email

Move the current position to the previous (older) email and return its details.

**Best practices:**
- Use to navigate backward through emails
- Access email details using the same state variables as get_current_email
- Be aware of the current position to avoid going beyond the email list
- Always access email details after moving to ensure you have the current email data

## office365.list_folders

Return the list of folders available in the connected mailbox.

**Best practices:**
- Use to discover available folders before selecting one
- Access the folder list using `$folders`
- Validate if folders list is not empty before processing
- Use this before office365.select_folder to ensure the folder exists

## office365.select_folder

Select the specified folder and reload messages for that folder.

**Best practices:**
- **Use office365.list_folders first** to verify the folder exists
- Access the selected folder name using `$current_folder`
- Access the email count in the folder using `$emails_count`
- After selecting a folder, use office365.get_current_email to get the first email
- Folder names are case-sensitive - use exact names

## office365.move_to

Move the current email to another existing folder.

**Best practices:**
- **Verify the destination folder exists** using office365.list_folders before moving
- Use after processing an email to organize the mailbox
- This action doesn't return state variables - the email is moved silently
- The current position remains on the same email after moving

## office365.find_attachments

Return attachments from the current email or filter by partial name.

**Best practices:**
- **Always check `$has_attachments` first** using office365.get_current_email before searching
- Use `attach_name` to filter attachments by partial name match
- Access attachments list using `$attachments` (contains metadata with name, contentBytes, etc.)
- Access count using `$attachments_count`
- Attachments contain base64 content in `contentBytes` when you need to save files locally
- Validate `attachments_count > 0` before processing attachments

## office365.save_attachment

Save attachments from the current email to a local folder.

**Best practices:**
- **Always check if the email has attachments** using `$has_attachments` before saving
- **Verify the destination folder exists** or can be created before saving
- Use `attach_name` to filter and save only specific attachments
- If a file with the same name exists, it will be saved with -1, -2 suffix to avoid overwriting
- Access saved file paths using `$saved_files`
- Handle FileNotFoundException if no attachment is found to save
- Verify disk space before saving large attachments

## office365.send_email

Send an email using the connected account.

**Best practices:**
- **Always validate recipients** before sending
- Use `to` as a list for multiple recipients, or string for single recipient
- Provide either `text` or `html` body (or both)
- Use `attachments` list to attach files - verify files exist before sending
- Access send status using `$email_sent` (boolean)
- Check `$status_code` to verify successful send
- Read `$message_status` for detailed sending result information
- Always validate the send was successful before continuing the flow
