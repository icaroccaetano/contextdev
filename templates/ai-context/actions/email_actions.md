# Email Actions

Email Actions are used to interact with e-mail servers sending and receiving messages.

**Important:** To send e-mails you need SMTP credentials. To receive e-mails, you need IMAP or POP3 credentials. We strongly recommend using IMAP connections for receiving e-mails, as it's a newer protocol with more functionalities and better control. Actions expose returned values as state variables that can be read using the `$` prefix.

## email.send_email

Send an e-mail using SMTP.

**Best practices:**
- **Always validate recipients** before sending
- Use `to` as a string with semicolons (`;`) or as a list for multiple recipients
- Provide either `text` or `html` body (or both)
- Use `attach_path` to attach files - verify files exist before sending
- Use `to_cc` and `to_bcc` for additional recipients
- Set `tls=True` for STARTTLS, or leave `tls=False` for SSL connections
- Specify correct `smtp_port` (default 25, but 587 for STARTTLS, 465 for SSL)
- Handle AuthorizationException on SMTP authentication failure
- Handle MarvinRuntimeException on other SMTP errors
- Use `no_auth=True` only if the server doesn't require authentication

## email.create_imap_client

Create and connect an IMAP client.

**Best practices:**
- **This is the first action to call for receiving emails** - all other email actions require the client returned by this action
- **IMAP is strongly recommended** over POP3 for better functionality and control
- Access the client using `$email_client` after execution
- Access email count using `$emails_count` to know how many emails are in the folder
- Access current folder using `$current_folder` (default is 'inbox')
- Store the client in a variable to reuse across multiple email operations
- Specify `default_folder` if you want to start in a different folder
- Use default port 995 for SSL, or 993 for TLS

## email.create_pop_client

Create and connect a POP3 client.

**Best practices:**
- Use only if IMAP is not available - **IMAP is strongly recommended**
- Access the client using `$email_client` after execution
- Access email count using `$emails_count`
- Store the client in a variable to reuse across multiple email operations
- **When closing, use `quit=True` in email.close** to persist all read e-mails and deletions
- POP3 has limited functionality compared to IMAP

## email.get_current_email

Return the email fields from the current position in the client.

**Best practices:**
- **Always use this action before accessing email details**
- Access email fields using: `$from`, `$from_address`, `$to`, `$subject`, `$date`, `$body`, `$html_body`, `$attachments_count`, `$has_attachments`
- Check `$has_attachments` before trying to download attachments
- Use `$attachments_count` to know how many attachments exist
- The `$html_body` contains the full HTML content, `$body` contains plain text

## email.next_email

Move to next message and return the same fields as get_current_email.

**Best practices:**
- Use to navigate forward through emails
- Access email details using the same state variables as get_current_email
- Check if there are more emails by comparing position with `$emails_count`
- Always access email details after moving to ensure you have the current email data

## email.previous_email

Move to previous message and return the same fields as get_current_email.

**Best practices:**
- Use to navigate backward through emails
- Access email details using the same state variables as get_current_email
- Be aware of the current position to avoid going beyond the email list
- Always access email details after moving to ensure you have the current email data

## email.update_mailbox

Refresh mailbox information for the current folder.

**Best practices:**
- Use to refresh email count after operations that may change the mailbox
- Access updated email count using `$emails_count`
- Use after deleting emails or when expecting new emails
- Useful to sync with server state

## email.delete

Delete the current message.

**Best practices:**
- **Always confirm before deleting** - this is a destructive operation
- Access updated email count using `$emails_count` after deletion
- For POP3, use `quit=True` in email.close to persist deletions
- For IMAP, deletions are typically immediate

## email.close

Close the active connection with the Mail Server.

**Best practices:**
- **Always close the connection at the end of operations** to free resources
- Use in finally blocks or at the end of the process to ensure closure even in case of error
- **For POP3, use `quit=True`** to persist all read e-mails and deletions
- For IMAP, `quit` parameter is not needed

## email.list_folders

List folders available in the connected account.

**Best practices:**
- **IMAP only** - not available for POP3
- Use to discover available folders before selecting one
- Access the folder list using `$folders`
- Validate if folders list is not empty before processing
- Use this before email.select_folder to ensure the folder exists

## email.select_folder

Change current folder.

**Best practices:**
- **IMAP only** - not available for POP3
- **Use email.list_folders first** to verify the folder exists
- Access the selected folder name using `$current_folder`
- Access the email count in the folder using `$emails_count`
- After selecting a folder, use email.get_current_email to get the first email
- Folder names are case-sensitive - use exact names

## email.search

Execute an IMAP search with the provided filter.

**Best practices:**
- **IMAP only** - not available for POP3
- Use IMAP RFC3501 search filter syntax
- Access matching email count using `$emails_count`
- Use to filter emails by criteria (e.g., date, sender, subject)
- After search, use email.get_current_email to access the first matching email

## email.move_to

Move the current message to another folder.

**Best practices:**
- **IMAP only** - not available for POP3
- **Verify the destination folder exists** using email.list_folders before moving
- Use after processing an email to organize the mailbox
- Access updated email count using `$emails_count`
- The current position remains on the same email after moving

## email.store

Execute an IMAP STORE command for server-specific flags.

**Best practices:**
- **IMAP only** - not available for POP3
- Use for server-specific operations and flag management
- Consult IMAP RFC3501 documentation for valid commands
- Use with caution as this is a low-level IMAP operation

## email.find_attachments

Return attachments from the current email, filtered by name and/or mime type.

**Best practices:**
- **Always check `$has_attachments` first** using email.get_current_email before searching
- Use `attach_name` to filter attachments by partial name match
- Use `mime_type` to filter by MIME type (e.g., 'application/pdf', 'image/png')
- Set `only_attachments=True` (default) to return only attachments, not embedded images
- Access attachments list using `$attachments`
- Access count using `$attachments_count`
- Validate `attachments_count > 0` before processing attachments

## email.save_attachment

Save attachments from the current email to disk.

**Best practices:**
- **Always check if the email has attachments** using `$has_attachments` before saving
- **Verify the destination folder exists** or can be created before saving
- Use `attach_name` to filter and save only specific attachments
- Use `mime_type` to filter by MIME type
- Access saved file paths using `$saved_files`
- Handle FileNotFoundException if no attachments match the filters
- Verify disk space before saving large attachments
- Validate saved files after completion
