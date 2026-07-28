# SFTP Actions

SFTP Actions allow Marvin to interact with SFTP file servers.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## sftp.connect

Open a new connection to SFTP server.

**Best practices:**
- **This is the first action to call** - all other SFTP actions require the client returned by this action
- Access the SFTP client using `$sftp` after execution
- Store the client in a variable to reuse across multiple SFTP operations
- Use `password` for password authentication or `private_key` for key-based authentication
- Specify `port` if the server uses a non-standard port (default is 22)
- Use `default_path` to set the initial directory after connection
- Provide `private_key_pass` if your private key is password-protected
- Store credentials securely - never hardcode them in the code
- **Always close the connection with sftp.close** at the end of the flow

## sftp.close

Closes connection to SFTP server.

**Best practices:**
- **Always close the connection at the end of the flow** to free resources
- Use in finally blocks or at the end of the process to ensure closure even in case of error
- Use the same SFTP client returned by sftp.connect

## sftp.change_dir

Change the current directory on SFTP.

**Best practices:**
- **Use the SFTP client obtained with sftp.connect** as the first parameter
- Use relative paths (e.g., '../newFolder') or absolute paths (e.g., '/base_path/newFolder')
- Access the new current folder using `$current_folder` after execution
- Verify the directory exists before changing if needed
- Use sftp.chdir as an alternative (same functionality)

## sftp.chdir

Change the current directory on SFTP.

**Best practices:**
- **Use the SFTP client obtained with sftp.connect** as the first parameter
- Use relative paths (e.g., '../newFolder') or absolute paths (e.g., '/base_path/newFolder')
- Access the new current folder using `$current_folder` after execution
- Verify the directory exists before changing if needed
- Same functionality as sftp.change_dir

## sftp.current_folder

Return the path of current folder.

**Best practices:**
- **Use the SFTP client obtained with sftp.connect** as the first parameter
- Access the current folder path using `$current_folder` after execution
- Use to verify your current location before operations
- Useful for logging and debugging

## sftp.create_folder

Creates a new folder on SFTP Server.

**Best practices:**
- **Use the SFTP client obtained with sftp.connect** as the first parameter
- **Always verify if the folder already exists** using sftp.folder_exists before creating
- Use complete path for `remote_path` (e.g., '/base_folder/newFolder/')
- Specify `mode` for file access permissions if needed (default is 777)
- Ensure parent directories exist before creating nested folders

## sftp.delete

Deletes the given file or folder.

**Best practices:**
- **Use the SFTP client obtained with sftp.connect** as the first parameter
- **Always verify if the file/folder exists** before deleting using sftp.file_exists or sftp.folder_exists
- Use relative or absolute paths for `remote_path`
- Be careful with destructive operations - validate before executing
- For folders, ensure they are empty or use recursive deletion if supported

## sftp.upload

Uploads a local file to SFTP Server on the current folder.

**Best practices:**
- **Use the SFTP client obtained with sftp.connect** as the first parameter
- **Always verify if the local file exists** before uploading using file.file_exists
- **Verify the destination folder exists** or navigate to the correct folder first
- File is uploaded to the current folder - use sftp.change_dir to set the destination
- Ensure there's enough space on the server before uploading large files
- Verify the upload was successful after completion

## sftp.download

Downloads a file from SFTP Server.

**Best practices:**
- **Use the SFTP client obtained with sftp.connect** as the first parameter
- **Always verify if the remote file exists** before downloading using sftp.file_exists
- **Don't forget to include file name on local_path** - specify the full path with filename
- **Verify the destination folder exists** or can be created before downloading
- Ensure there's enough disk space before downloading large files
- Access the download path using `$download_path` after execution
- Validate the downloaded file after completion

## sftp.file_exists

Verify if a file exists on SFTP Server.

**Best practices:**
- **Use the SFTP client obtained with sftp.connect** as the first parameter
- **Always check existence before operations** that require the file (download, delete)
- Access the result using `$exists` (True/False)
- Use relative or absolute paths for `remote_path`
- Use before sftp.download or sftp.delete

## sftp.folder_exists

Verify if a folder exists on SFTP Server.

**Best practices:**
- **Use the SFTP client obtained with sftp.connect** as the first parameter
- **Always check existence before operations** that require the folder (create, change_dir)
- Access the result using `$exists` (True/False)
- Use relative or absolute paths for `remote_path`
- Use before sftp.create_folder or sftp.change_dir

## sftp.list

List all files and folders on current path or on the given remote path.

**Best practices:**
- **Use the SFTP client obtained with sftp.connect** as the first parameter
- If `remote_path` is not specified, lists the current folder
- Access the items list using `$items` after execution
- Validate if the list is not empty before processing
- Use to get both files and folders in one operation

## sftp.list_files

List all files on current path or on the given remote path.

**Best practices:**
- **Use the SFTP client obtained with sftp.connect** as the first parameter
- If `remote_path` is not specified, lists files in the current folder
- Access the files list using `$files` after execution
- Validate if the list is not empty before processing
- Use when you only need files, not folders

## sftp.list_folders

List all folders on current path or on the given remote path.

**Best practices:**
- **Use the SFTP client obtained with sftp.connect** as the first parameter
- If `remote_path` is not specified, lists folders in the current folder
- Access the folders list using `$folders` after execution
- Validate if the list is not empty before processing
- Use when you only need folders, not files
