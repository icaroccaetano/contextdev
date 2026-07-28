# Google Sheets Actions

Google Sheets actions are actions to interact with G Suite Google Sheets solution, an online and collaborative solution for spreadsheets.

**Important:** After starting to use these actions, it is important to have a Service Account and share your spreadsheet with the service account. Actions expose returned values as state variables that can be read using the `$` prefix.

## google.sheets.open

Open an online Google Spreadsheet to start using it.

**Best practices:**
- **This is the first action to call** - all other Google Sheets actions require the spreadsheet returned by this action
- **You need a Google GCP service account JSON file** to authenticate - create it following the Google Sheets API setup tutorial
- Extract the spreadsheet ID from the URL: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
- Share your spreadsheet with the service account email address and give appropriate privileges (Editor if you want to modify data)
- Access the spreadsheet object using `$spreadsheet` after execution
- Store the spreadsheet in a variable to reuse across multiple operations
- Specify `current_sheet` to set the default sheet name
- Handle GoogleSheetsException if authentication fails or spreadsheet cannot be accessed

## google.sheets.append

Append new lines to the spreadsheet.

**Best practices:**
- **Use the spreadsheet object obtained with google.sheets.open** as the first parameter
- If you set `cell_range` as A1, Marvin will append new content on the first blank line after A1, without overwriting data
- Use `line_values` for a single row, `grid_values` for multiple rows
- Access updated range using `$updated_range`, `$first_col`, `$first_row`, `$last_col`, `$last_row`
- Use `value_input_option='USER_ENTERED'` if you want values parsed as if typed in the UI
- Use `value_input_option='RAW'` (default) to store values as-is
- Handle InvalidParameters if neither line_values nor grid_values are provided
- Handle GoogleSheetsException if API error occurs

## google.sheets.get_cell

Return the value of a specific cell or range.

**Best practices:**
- **Use the spreadsheet object obtained with google.sheets.open** as the first parameter
- Use A1 notation for `cell_range` (e.g., "A1", "B2:C4")
- Access values using `$values` (matrix where first index is row, second is column)
- Access positions using `$first_col`, `$first_row`, `$last_col`, `$last_row`
- Use `value_render_option='FORMATTED_VALUE'` (default) to get formatted values as displayed
- Use `value_render_option='UNFORMATTED_VALUE'` to get raw values
- Use `value_render_option='FORMULA'` to get formulas instead of calculated values
- Handle GoogleSheetsException if API error occurs

## google.sheets.update

Update (replace) values in the given range.

**Best practices:**
- **Use the spreadsheet object obtained with google.sheets.open** as the first parameter
- **This action replaces existing values** - be careful not to overwrite important data
- Use `line_values` for a single row, `grid_values` for multiple rows
- Access updated range using `$updated_range`, `$first_col_updated`, `$first_row_updated`, `$last_col_updated`, `$last_row_updated`
- Use `value_input_option='USER_ENTERED'` if you want values parsed as if typed in the UI
- Use `value_input_option='RAW'` (default) to store values as-is
- Handle InvalidParameters if neither line_values nor grid_values are provided
- Handle GoogleSheetsException if API error occurs
- Validate the range before updating to avoid overwriting unintended cells

## google.sheets.delete_rows

Delete rows from start to end (inclusive).

**Best practices:**
- **Use the spreadsheet object obtained with google.sheets.open** as the first parameter
- **Be careful with destructive operations** - validate before executing
- If you don't specify `end`, only the `start` row is deleted
- Row numbers are 1-based (first row is 1, not 0)
- This action doesn't return state variables
- Handle GoogleSheetsException if API error occurs
- Consider backing up important data before deleting rows
