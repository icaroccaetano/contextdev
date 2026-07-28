# Outlook Actions

Outlook Actions are used to interact with Outlook e-mails.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## outlook.open

Create a new connection to Outlook.

**Best practices:**
- **This is the first action to call** - all other Outlook actions require the client returned by this action
- Access the client using `$email_client` after execution
- Access current folder using `$current_folder` (default is 'inbox')
- Access email count using `$emails_count` to know how many emails are in the folder
- Store the client in a variable to reuse across multiple email operations
- Specify `default_folder` if you want to start in a different folder than inbox

## outlook.get_current_email

Return the e-mail message at current position in the e-mail client.

**Best practices:**
- **Always use this action before accessing email details**
- Access email fields using: `$date`, `$from`, `$from_address`, `$has_attachments`, `$attachments_count`, `$body`, `$html_body`, `$subject`
- Check `$has_attachments` before trying to download attachments
- Use `$attachments_count` to know how many attachments exist
- The `$html_body` contains the full HTML content, `$body` contains plain text

## outlook.next_email

Return next e-mail on current mailbox.

**Best practices:**
- Use to navigate forward through emails
- Access email details using the same state variables as get_current_email
- Check if there are more emails by comparing position with `$emails_count`
- Always access email details after moving to ensure you have the current email data

## outlook.previous_email

Return the previous e-mail on current mailbox.

**Best practices:**
- Use to navigate backward through emails
- Access email details using the same state variables as get_current_email
- Be aware of the current position to avoid going beyond the email list
- Always access email details after moving to ensure you have the current email data

## outlook.update_mailbox

Update e-mail information for current mailbox.

**Best practices:**
- Use to refresh email count after operations that may change the mailbox
- Access updated email count using `$emails_count`
- Use after deleting emails or when expecting new emails
- Useful to sync with Outlook state

## outlook.list_folders

Return a list of all folders available on connected e-mail account.

**Best practices:**
- Use to discover available folders before selecting one
- Access the folder list using `$folders`
- Validate if folders list is not empty before processing
- Use this before outlook.select_folder to ensure the folder exists

## outlook.select_folder

Select an e-mail folder to search for emails.

**Best practices:**
- **Use outlook.list_folders first** to verify the folder exists
- Access the selected folder name using `$current_folder`
- Access the email count in the folder using `$emails_count`
- After selecting a folder, use outlook.get_current_email to get the first email
- Folder names are case-sensitive - use exact names

## outlook.select_account

Select account to connect with.

**Best practices:**
- Use to switch between multiple Outlook accounts
- Access the current folder using `$current_folder`
- Access email count using `$emails_count`
- Specify `folder` to select a specific folder after switching accounts

## outlook.search

Search for desired e-mail.

**Best practices:**
- Use to filter emails by search criteria
- Access matching email count using `$emails_count`
- After search, use outlook.get_current_email to access the first matching email
- Use Outlook search filter syntax for `search_filter`
- Search results update the current mailbox view

## outlook.search_unread

Search for unread e-mails.

**Best practices:**
- Use to find only unread emails in the current folder
- Access unread email count using `$emails_count`
- After search, use outlook.get_current_email to access the first unread email
- Useful for processing new or unprocessed emails

## outlook.move_to

Move current message to another folder.

**Best practices:**
- **Verify the destination folder exists** using outlook.list_folders before moving
- Use after processing an email to organize the mailbox
- Use `message` parameter to move a specific message instead of the current one
- The current position remains on the same email after moving

## outlook.find_attachments

Return all attachments on the current e-mail or search a specific attachment by name.

**Best practices:**
- **Always check `$has_attachments` first** using outlook.get_current_email before searching
- Use `filter` to search for attachments by partial name match
- Access attachments list using `$attachments`
- Access count using `$attachments_count`
- Validate `attachments_count > 0` before processing attachments

## outlook.save_attachment

Save attach files to filesystem.

**Best practices:**
- **Always check if the email has attachments** using `$has_attachments` before saving
- **Verify the destination folder exists** or can be created before saving
- Use `attach_name` to filter and save only specific attachments by partial name
- Access saved file paths using `$saved_files`
- Verify disk space before saving large attachments
- Validate saved files after completion
