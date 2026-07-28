# Text Actions

Text Actions are actions to interact and replace texts.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## text.only_numbers

Remove all characters from a text, remaining only the numbers.

**Best practices:**
- Use to extract numeric values from mixed text (e.g., phone numbers, IDs, codes)
- Access the result using the variable name you provided in `outvar` (e.g., if outvar="phone", access with `$phone`)
- The output variable name will be the same as the `outvar` parameter
- Useful for cleaning user input or extracting numbers from formatted strings
- All non-numeric characters are removed, including spaces, letters, and special characters
