# MD5 Actions

MD5 Actions help you to create checksums for files, allowing better control over file changes.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## md5.file_checksum

Generates a MD5 checksum hash, allowing to be compared in the future to check if any change was made on file.

**Best practices:**
- **Always verify if the file exists** before generating checksum using file.file_exists
- Access the MD5 hash using `$hash_md5` after execution
- Store the hash value to compare with future checksums
- Use to verify file integrity after downloads or transfers
- Use to detect if a file has been modified between operations
- Compare stored hash with new hash to detect changes
- MD5 hash is a 32-character hexadecimal string
- Useful for validating file integrity in automation workflows
