# PDF Actions

PDF Actions are actions to interact with PDF files during automations.

**Important:** Marvin uses the concept of Text Boxes to easily identify and work with PDF files. A Text Box is a square that rounds all texts on a PDF file. Actions expose returned values as state variables that can be read using the `$` prefix.

**Search Box:** A Search Box is a rectangle defined by 4 coordinates (X1, Y1, X2, Y2) where Marvin searches for texts. Use pdfparser.exe tool to highlight text boxes and get coordinates using an image editor.

## pdf.open_file

Opens a PDF file and returns it as an object for future usage on other actions.

**Best practices:**
- **Always verify if the file exists** before opening using file.file_exists
- **This is the first action to call** - other PDF actions can use the PDF object or file path
- Access the PDF object using `$pdf` after execution
- Store the PDF object in a variable to reuse across multiple PDF operations
- Using the PDF object is more efficient than passing file paths repeatedly

## pdf.get_text

Get all text boxes inside the search box area.

**Best practices:**
- **Use pdfparser.exe tool to identify text box coordinates** before using this action
- Define search box with coordinates: X1 (left), Y1 (top), X2 (right), Y2 (bottom)
- Pages always start from 1 (not 0)
- Access extracted text using `$text` after execution
- If multiple text boxes are found, text is separated by `[text]` line
- Use `intersection_mode` to control how text boxes are considered inside the search area
- Adjust `factor` based on your intersection mode needs
- Can use PDF object from pdf.open_file or file path directly

## pdf.get_text_at

Get all text boxes that cross the given X, Y position.

**Best practices:**
- **Use when you know the exact position** of the text you want to extract
- Use pdfparser.exe tool to get precise X, Y coordinates
- Access extracted text using `$text` after execution
- If multiple text boxes cross the position, text is separated by `[text]` line
- Pages always start from 1 (not 0)
- Can use PDF object from pdf.open_file or file path directly

## pdf.get_text_by_reference

Get all text boxes inside a search box area defined relative to a reference text.

**Best practices:**
- **Use when text position is relative to another known text** on the PDF
- First find the reference text position, then define offsets from it
- Use negative offsets for left/upper side, positive for right/down side
- Access extracted text using `$text` after execution
- Access position information using `$position` (ordered by x.min, y.min, x.max, y.max)
- If multiple text boxes are found, text is separated by `[text]` line
- Use `intersection_mode` and `factor` to fine-tune the search
- Pages always start from 1 (not 0)
- Can use PDF object from pdf.open_file or file path directly

## pdf.get_texts

Retrieve more than one information at the same time using multiple search boxes.

**Best practices:**
- **Use when you need to extract multiple values from different areas** in one operation
- Define each search box with a process variable name in the boxes list
- Format: `[{'proc_var1': (X1, Y1, X2, Y2)}, {'proc_var2': (X1, Y1, X2, Y2)}]`
- Access each extracted text using the process variable name you defined (e.g., `$proc_var1`, `$proc_var2`)
- More efficient than calling pdf.get_text multiple times
- Use `intersection_mode` and `factor` to fine-tune all searches
- Pages always start from 1 (not 0)
- Can use PDF object from pdf.open_file or file path directly

## pdf.split_pages

Splits all pages of a PDF into separate files.

**Best practices:**
- **Use the PDF object from pdf.open_file** as the first parameter
- **Verify the output path exists** or can be created before splitting
- Access saved file names using `$files` after execution
- Specify `file_name` to customize the naming pattern (default is 'document-page')
- Files will be named with page numbers (e.g., document-page-1.pdf, document-page-2.pdf)
- Ensure there's enough disk space before splitting large PDFs

## pdf.page_to_file

Splits a specific page of a PDF into a separate file.

**Best practices:**
- **Use the PDF object from pdf.open_file** as the first parameter
- **Verify the output path exists** or can be created before splitting
- Pages always start from 1 (not 0)
- Specify `file_name` for the output file
- Access saved file name using `$files` after execution
- Use to extract a single page instead of splitting all pages
