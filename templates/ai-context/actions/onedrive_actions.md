# OneDrive Actions

OneDrive Actions allow interaction with OneDrive files and folders using Microsoft Graph API.

**Important:** To use these actions you must have Azure app credentials: Tenant ID, Client ID, and Client Secret. Actions expose returned values as state variables that can be read using the `$` prefix.

## onedrive.get_client

Create a GraphServiceClient instance to interact with OneDrive.

**Best practices:**
- **This is the first action to call** - all other OneDrive actions require the client returned by this action
- Store Azure credentials securely - never hardcode them in the code
- Access the client using `$client` after execution
- Store the client in a variable to reuse across multiple OneDrive operations
- Handle InvalidParameters, WrongVarType, AzureClientAuthenticationError, and ConnectionException appropriately

## onedrive.get_user_id

Get the OneDrive user ID for a specific email.

**Best practices:**
- **Use the client created with onedrive.get_client** as the first parameter
- Access the user ID using `$user_id` after execution
- Store the user ID to use in subsequent actions that require it
- Validate the email format before calling this action
- Handle MicrosoftGraphAPIError if the user doesn't exist or access is unauthorized
- Handle InvalidParameters and WrongVarType for parameter validation

## onedrive.get_drive_id

Get the OneDrive drive ID for a specific user.

**Best practices:**
- **Use the user_id obtained from onedrive.get_user_id** as the second parameter
- Access the drive ID using `$drive_id` after execution
- Store the drive ID to use in subsequent actions that require it
- Handle MicrosoftGraphAPIError if the drive cannot be accessed
- Handle OneDriveFolderNotFound if the user's OneDrive is not available

## onedrive.get_items_by_path

Get items from a OneDrive folder filtered by optional regex.

**Best practices:**
- **Use the drive_id obtained from onedrive.get_drive_id** as the second parameter
- Use `regex` to filter items by name pattern when needed
- Access the total count using `$total` to know how many items were found
- Access the items list using `$items` (contains name, id, type, lastModifiedDateTime)
- Validate if `total > 0` before processing items
- Handle OneDriveFolderNotFound if the path doesn't exist
- Use proper path format (e.g., "/folder/subfolder" or "folder/subfolder")

## onedrive.download_file_by_id

Download a file from OneDrive by its ID.

**Best practices:**
- **Always verify the file exists** before attempting download
- **Verify the destination path exists** or can be created before downloading
- Ensure there's enough disk space before downloading large files
- Use the item_id from onedrive.get_items_by_path or other actions
- Access the download path using `$download_path` after execution
- Handle OneDriveFolderNotFound if the file doesn't exist
- Validate the downloaded file after completion

## onedrive.move_item

Move an item in OneDrive to another folder.

**Best practices:**
- **Verify both source item and destination folder exist** before moving
- Use `new_name` to rename the item while moving if needed
- Access the moved item details using `$id`, `$name`, and `$parent_reference_id`
- Handle OneDriveFolderNotFound if source or destination doesn't exist
- Be careful with destructive operations - validate before executing
- The item_id and destination_id must be valid OneDrive item IDs
