# File Actions

Access returned values using `$` (e.g., `$exists`, `$filename`).

## file.file_exists

Check if a file exists.

**Best practices:**
- **Always check existence before operations that require the file**
- Access the result using `$exists`
- Use before file.delete, file.copy, file.move

## file.folder_exists

Check if a folder exists.

**Best practices:**
- **Always check existence before creating or accessing folders**
- Access the result using `$exists`
- Use before file.create_folder

## file.create_folder

Create a new folder in the given path.

**Best practices:**
- **This action only creates the last folder in the path** - make sure parent folders exist
- Use file.folder_exists before to check if it already exists
- Handle FileNotFoundException if the path cannot be created

## file.copy

Copy a file or folder.

**Best practices:**
- **Always verify if the source file/folder exists** before copying
- Check if there's enough space in the destination
- Handle FileNotFoundException if source or destination are invalid

## file.move

Move a file or folder.

**Best practices:**
- **Always verify if the source file/folder exists** before moving
- Check if there's enough space in the destination
- Handle FileNotFoundException if source or destination are invalid

## file.rename

Rename a file or folder.

**Best practices:**
- **Always verify if the file/folder exists** before renaming
- Handle FileNotFoundException if source or destination are invalid
- Internally calls file.move

## file.delete

Delete a file or folder.

**Best practices:**
- **Always check existence before deleting** using file.file_exists or file.folder_exists
- Be careful with destructive operations - validate before executing
- Handle FileNotFoundException if the path doesn't exist

## file.download

Download a file from a URL to a local path.

**Best practices:**
- Check if there's enough space in the destination
- Validate the URL before downloading
- Use to download files from APIs or websites

## file.list_files

List files matching a pattern (supports *).

**Best practices:**
- Use glob patterns like `c:/temp/*.txt` to filter files
- Access the list using `$files` and the count using `$files_count`
- Check `files_count` before iterating over files

## file.list_folders

List folders matching a pattern.

**Best practices:**
- Use patterns to filter folders
- Access the list using `$folders` and the count using `$folders_count`
- Check `folders_count` before iterating

## file.list

List items (files and folders) matching a pattern.

**Best practices:**
- Use when you need to list both files and folders
- Access the list using `$items` and the count using `$items_count`
- Check `items_count` before iterating

## file.newest_file

Return the newest file path in a folder.

**Best practices:**
- Use patterns to filter files (e.g., `c:/temp/*.pdf`)
- Access the path using `$path`
- Useful to find the most recent file in a folder

## file.get_filename

Return the filename from a filepath.

**Best practices:**
- Resolves assets internally
- Access the filename using `$filename`
- Useful to extract just the filename from a full path

## file.get_file_extension

Return the file extension (without the dot).

**Best practices:**
- Access the extension using `$extension`
- Useful to validate file types or process by extension

## file.size

Return file size in bytes, KB and MB.

**Best practices:**
- **Always verify if the file exists** before getting the size
- Access bytes using `$size`, KB using `$sizeKB`, MB using `$sizeMB`
- Useful to validate size before uploads or processing

## file.to_base64

Convert file content to a base64 string.

**Best practices:**
- **Always verify if the file exists** before converting
- Access the base64 string using `$base64`
- Useful to send files via API or store in text format

## file.unzip

Extract a ZIP file to a destination folder.

**Best practices:**
- **Always verify if the ZIP file exists** before extracting
- Check if there's enough space in the destination
- Make sure the destination folder exists or will be created
