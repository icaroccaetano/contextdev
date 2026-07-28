# Excel Actions

**Important:** To use excel.convert_to_xlsx and excel.execute_macro, Excel must be installed on the machine. Access returned values using `$` (e.g., `$workbook`, `$worksheet`).

## excel.open

Open an Excel file to start interacting.

**Best practices:**
- **Always save with excel.save after making modifications**
- Use `auto_update=True` to update formulas before loading
- If the file is in old format (.xls), convert first with excel.convert_to_xlsx
- Access workbook and worksheet using `$workbook` and `$worksheet`
- Handle FileNotFoundException and InvalidExcelFile

## excel.create_new

Create a completely new spreadsheet.

**Best practices:**
- **Always save with excel.save after creating** to persist the file
- Access workbook and worksheet using `$workbook` and `$worksheet`

## excel.save

Saves the Workbook with all updates.

**Best practices:**
- **Always use after making modifications to the workbook**
- Specify the full path including filename
- Handle FileNotFoundException if the path cannot be used
- Use before closing the flow to avoid losing changes

## excel.select_sheet

Selects a sheet to use with Excel file.

**Best practices:**
- Use when you need to work with a specific sheet
- If you don't specify `sheet_name`, returns the active sheet
- Access workbook and worksheet using `$workbook` and `$worksheet`

## excel.create_sheet

Create a new sheet on Excel file.

**Best practices:**
- **Always save with excel.save after creating new sheet**
- Access workbook and worksheet using `$workbook` and `$worksheet`

## excel.list_sheets

Returns a list of all sheets and which one is active.

**Best practices:**
- Use to check which sheets exist in the file
- Access the list using `$sheets` and the active sheet using `$active_sheet`

## excel.rename_sheet

Renames the given sheet.

**Best practices:**
- **Always save with excel.save after renaming**
- Access the updated worksheet using `$worksheet`

## excel.get_cell

Returns the value of a cell or a range of cells.

**Best practices:**
- Use Excel pattern for range (e.g., A1, A1:C3)
- Access values using `$values` (matrix where first index is row, second is column)
- Access positions using `$first_col`, `$first_row`, `$last_col`, `$last_row`
- Handle InvalidRange if the range is invalid

## excel.update_cell

Updates the value of a given cell.

**Best practices:**
- **Always save with excel.save after updating cells**
- Use Excel pattern for reference (e.g., A1)
- Access returned values using `$values`, `$first_col`, `$first_row`, etc.
- Handle InvalidRange if the cell is invalid

## excel.append

Append new lines to the end of spreadsheet.

**Best practices:**
- **Always save with excel.save after adding lines**
- Use `line_values` for a single line, `grid_values` for multiple lines
- Line is added after the last line with data

## excel.delete_rows

Deletes rows between start and end (inclusive).

**Best practices:**
- **Always save with excel.save after deleting rows**
- If you don't specify `end`, only the `start` row is deleted
- Be careful with destructive operations - validate before executing

## excel.last_line

Return the last line number of the worksheet.

**Best practices:**
- Use to find where to add new lines
- Access the result using `$last_line`
- Useful before using excel.append

## excel.get_dimensions

Return the used range of the sheet.

**Best practices:**
- Use to find the used area of the sheet
- Access range using `$range`, first cell with `$first_cell`, last with `$last_cell`

## excel.convert_to_xlsx

Convert any Excel-compatible file (XLS, CSV) to XLSX format.

**Best practices:**
- **Close all Excel windows before using this action**
- The converted file is saved in the same path with .xlsx extension
- Use when excel.open fails with old files
- Excel must be installed on the machine

## excel.execute_macro

Executes a macro via COM.

**Best practices:**
- Excel must be installed on the machine
- Use `save_after_execution=True` to save automatically after execution
- Make sure the macro exists in the file before executing

## excel.create_style_template

Creates a reusable style template.

**Best practices:**
- Use to create templates that will be applied in multiple places
- Access the template using `$template`
- Use excel.set_template to apply the created template

## excel.set_template

Apply a template to a range.

**Best practices:**
- **Always save with excel.save after applying template**
- Use the template created with excel.create_style_template
- Use Excel pattern for range (e.g., A1:C10)

## excel.set_style

Apply style properties to a cell or range.

**Best practices:**
- **Always save with excel.save after applying style**
- Use Excel pattern for range (e.g., A1, A1:C10)
- Valid values for underline: 'single', 'singleAccounting', 'doubleAccounting', 'double'
- Valid values for border_style: 'thin', 'none', 'double', 'thick', 'dashed', 'medium', 'dotted'

## excel.set_table_format

Apply header/odd/even line styles to a range.

**Best practices:**
- **Always save with excel.save after applying format**
- Use to format tables with different styles for header and lines
- Handle WrongVarType if the range is invalid
