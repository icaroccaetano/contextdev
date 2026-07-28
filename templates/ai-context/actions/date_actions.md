# Date Actions

**Date masks:** Use `%Y` (4-digit year), `%m` (2-digit month), `%d` (2-digit day). Examples: `%Y-%m-%d` = 2020-05-30, `%d/%m/%Y` = 30/05/2020

## date.today

Return today's date as text.

**Best practices:**
- **Always specify the mask** to avoid format ambiguity
- Use consistent masks throughout the flow
- Access the result using `$date`

## date.convert_date_format

Convert date format to another format.

**Best practices:**
- **Always specify input_mask and output_mask** to avoid conversion errors
- Use when you need to convert between different formats
- Validate the input date before converting
- Access the result using `$date`

## date.delta_days

Return a new date considering the desired interval (years, months, days).

**Best practices:**
- Use positive numbers for future dates, negative for past dates
- **Always specify the mask** to ensure consistent format
- If you don't specify `date`, uses today as base
- Access the result using `$date`

## date.delta_business_days

Return a date considering how many business days before or after.

**Best practices:**
- Use positive numbers for future business days, negative for past
- **Always specify the mask** to ensure consistent format
- If you don't specify `date`, uses today as base
- Access the result using `$date`

## date.first_day_of_month

Return the first day of the month for the given month and year.

**Best practices:**
- If you don't specify `years` and `months`, uses current month/year
- **Always specify the mask** to ensure consistent format
- Access the result using `$date`

## date.last_day_of_month

Return the last day of the month for the given month and year.

**Best practices:**
- If you don't specify `years` and `months`, uses current month/year
- **Always specify the mask** to ensure consistent format
- Access the result using `$date`
