# Vault Actions

Vault Actions are used to interact with Windows Credential Manager and retrieve password information.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## vault.get_password

Return the password for the defined system/user key set in Windows Credential Manager.

**Best practices:**
- **Credentials must be set in Windows Credential Manager first** - use "Manage Windows Credentials" and "Add generic credential"
- Access the password using `$password` after execution
- Store credentials securely in Windows Credential Manager instead of hardcoding in code
- Use descriptive `system` and `user` names to identify credentials clearly
- Handle PasswordNotFound exception if the system/user key is not found in Credential Manager
- **Never log or display the password value** - keep it secure
- Use for retrieving stored credentials during automation execution
- Verify credentials exist in Credential Manager before calling this action
