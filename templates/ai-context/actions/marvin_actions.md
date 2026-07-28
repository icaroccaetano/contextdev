# Marvin Actions

Marvin Actions help you to interact with Marvin RPA functions.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## marvin.execute

Add a new process to Marvin execution queue.

**Best practices:**
- Use to trigger other automation scripts from within a script
- Access the execution ID using `$executionId` after execution
- Pass `vars` as a dictionary to set variables at script start
- If execution is on the same robot, keep `robotKey` and `robotSecret` as None
- If execution is on a different robot, provide valid `robotKey` and `robotSecret`
- Store the execution ID to track the queued process
- Use for orchestrating multiple scripts or parallel executions

## marvin.import_module

Imports Python modules that are not natively included with Marvin.

**Best practices:**
- **Use for importing external Python modules** not included with Marvin
- Access the imported module using the same name as `import_name` (e.g., if import_name="pandas", access with `$pandas`)
- For simple imports, use only `import_name` (e.g., "pandas", "requests")
- For "from" imports, use both `from_name` and `import_name` (e.g., from_name="bs4", import_name="BeautifulSoup")
- **Specify `version` to automatically install the module** before import if not already installed
- Version operators supported: `==`, `>=`, `<=`, `~=`, `!=`
- Use `~=` for compatible versions (e.g., `~=1.2.0` means `>=1.2.0, <1.3.0`)
- Handle ModuleNotInstalled if the module cannot be installed or imported
- If version is specified, the module will be automatically installed before import
- Sometimes the import name differs from the installation name - verify if errors occur

## marvin.install_module

Install modules that are not natively included with Marvin.

**Best practices:**
- **Use to install Python modules** before importing them
- This is analogous to `pip install <module>` in Python
- Specify `version` to install a specific version or use version operators
- Version operators supported: `==`, `>=`, `<=`, `~=`, `!=`
- Use `>=` for minimum version requirements
- Use `~=` for compatible version ranges
- Use `!=` to exclude specific versions
- Sometimes the module name for installation differs from the import name - verify if errors occur
- Install modules before importing if you need specific versions
- Consider using marvin.import_module with version parameter instead, as it installs automatically
