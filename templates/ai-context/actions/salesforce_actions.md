# Salesforce Actions

Salesforce actions enable interactions with the Salesforce API.

**Important:** All Salesforce actions must use the Salesforce connection instance created by the login action. Actions expose returned values as state variables that can be read using the `$` prefix.

## salesforce.login

Establishes a connection to Salesforce using provided credentials.

**Best practices:**
- **This is the first action to call** - all other Salesforce actions require the connection returned by this action
- Store Salesforce credentials securely - never hardcode them in the code
- Access the connection using `$sf_connection` after execution
- Store the connection in a variable to reuse across multiple Salesforce operations
- Provide `client_id` for custom apps if needed
- Specify `domain` if using a custom Salesforce domain
- Use `organizationId` for multi-tenant access scenarios
- The security token is required for API authentication

## salesforce.query

Executes a SOQL query and retrieves data from Salesforce, handling pagination.

**Best practices:**
- **Use the connection obtained with salesforce.login** as the first parameter
- Access the result list using `$result` after execution
- Access total record count using `$total_size` to know how many records match
- **For queries that may return many records, use salesforce.get_all_pages** to handle pagination automatically
- Validate SOQL query syntax before executing
- Use proper SOQL syntax and field names
- Validate if `total_size > 0` before processing results
- Handle large result sets appropriately

## salesforce.get_all_pages

Retrieve all records from a Salesforce SOQL query, handling pagination automatically.

**Best practices:**
- **Use after salesforce.query** to get all records across multiple pages
- Pass the initial response from salesforce.query as the `response` parameter
- Provide an empty list for `data` parameter - it will be filled with all records
- Access the complete data using `$data` after execution
- The "attributes" field is automatically removed from records
- Use for queries that may return more records than fit in a single page
- More efficient than manually handling pagination

## salesforce.update

Updates or inserts a record in the Salesforce Contact object.

**Best practices:**
- **Use the connection obtained with salesforce.login** as the first parameter
- Provide `id` to update an existing record, omit to insert a new record
- **Always validate required fields** before updating
- Pass `values` as a dictionary with field names and new values
- Access the operation status using `$status` after execution
- Validate the status to confirm successful update/insert
- Use proper field API names in the values dictionary
- Handle errors appropriately if the update fails

## salesforce.describe

Retrieves metadata for the Contact object or a specific Contact record layout.

**Best practices:**
- **Use the connection obtained with salesforce.login** as the first parameter
- Use without `id` to get metadata for the Contact object
- Use with `id` to get layout description for a specific Contact record
- Access the field metadata using `$items` after execution
- Each item contains: `label`, `name`, `type`, and `referenceTo` (if applicable)
- Use to discover available fields and their types before querying or updating
- Useful for dynamic field discovery and validation
