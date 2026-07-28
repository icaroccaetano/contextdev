# CSV Actions

CSV Actions to interact with CSV files.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## csv.open

Open a CSV file to start interacting with other CSV Actions.

**Best practices:**
- **Always verify if the file exists** before opening using file.file_exists
- Access the CSV instance using `$csv` after execution
- Store the CSV instance in a variable to reuse across multiple CSV operations
- Specify `encoding` if the file uses a different encoding than UTF-8 (e.g., 'latin-1', 'cp1252')
- **Always close the file with csv.close** after finishing operations
- Handle file encoding issues by specifying the correct encoding parameter

## csv.get_lines

Return all lines of the CSV file.

**Best practices:**
- **Use the CSV instance obtained with csv.open** as the first parameter
- Access all lines using `$lines` (list of lists)
- Access headers using `$headers` when `first_line_header=True` (default)
- Specify `delimiter` if the CSV uses a different delimiter than comma (e.g., ';', '\t')
- When `first_line_header=True`, headers are separated from data lines
- Validate if `lines` is not empty before processing
- Use `first_line_header=False` if the CSV doesn't have a header row

## csv.close

Closes the CSV file.

**Best practices:**
- **Always close the file at the end of operations** to free resources
- Use the CSV instance returned by csv.open
- Use in finally blocks or at the end of the process to ensure closure even in case of error
- Close the file after all read/write operations are complete
