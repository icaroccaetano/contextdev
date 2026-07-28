# Config Actions

Config actions can change or include new configurations to script execution, without overriding the default configuration set in app.yaml.

**Important:** All changes applied using config actions are only valid for a single script execution, with no influence on other scripts executions.

## config.log_receivers

Set all addresses that should receive the e-mail with script execution log.

**Best practices:**
- **This action doesn't override app.yaml configuration** - it adds email addresses to those already configured
- Use a string with email addresses separated by comma (`,`) or semicolon (`;`)
- Or use a list of strings, where each element is a single email address
- **To clear all email addresses, pass a blank parameter `''`**
- Validate email format before calling this action
- Handle WrongVarType if email parameter is not a string or a list of strings
- Use this action early in the script execution if you need to modify log receivers
- Remember that changes only apply to the current script execution
