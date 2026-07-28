# SQL Server Actions

SQL Server actions are used to interact with tables on SQL Server.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## sqlserver.open

Creates a new connection to SQL Server.

**Best practices:**
- **Always open connection before any database action**
- **Always close connection with sqlserver.close at the end**
- Access the connection using `$connection` after execution
- Store the connection in a variable to reuse across multiple database operations
- Specify `port` if your server uses a non-standard port
- Handle ConnectionException if there are connection problems
- Store credentials securely - never hardcode them in the code

## sqlserver.close

Closes connection with SQL Server.

**Best practices:**
- **Always close the connection at the end of the flow** to free resources
- Use in finally blocks or at the end of the process to ensure closure even in case of error
- Use the same connection returned by sqlserver.open

## sqlserver.select

Execute a SQL SELECT query on SQL Server.

**Best practices:**
- **Always validate results before continuing** - check `$count` before processing
- Use for read operations (SELECT)
- Access results using `$result` (grid) and `$count` (number of rows)
- Validate if `count > 0` before accessing results
- Use prepared statements or validate inputs to avoid SQL injection
- Handle ConnectionException if connection problems occur

## sqlserver.execute_sql

Execute a SQL command on SQL Server.

**Best practices:**
- **Always use transaction control** - sqlserver.commit after success, sqlserver.rollback on error
- **Never assume auto-commit** - control explicitly with `auto_commit` or use commit/rollback
- **Never execute SQL without validating intent** - especially destructive commands
- Access results using `$result`, `$count`, `$affected_rows`
- Use for INSERT, UPDATE, DELETE and other DML/DDL commands
- Validate inputs to avoid SQL injection
- Handle ConnectionException if connection problems occur

## sqlserver.commit

Commit the transaction on SQL Server.

**Best practices:**
- **Always use after successful execution** of sqlserver.execute_sql
- Use only when sure all operations were successful
- **Never leave transactions open** - always commit or rollback

## sqlserver.rollback

Rollback the transaction on SQL Server.

**Best practices:**
- **Always use on error** after sqlserver.execute_sql
- Use to undo operations when something goes wrong
- **Never leave transactions open** - always commit or rollback

## sqlserver.get_result

Convert the result values from a SQL query into a standardized format.

**Best practices:**
- Use to convert datetime values to standard format
- Datetime is converted to "YYYY-MM-DD HH:MM:SS"
- Other values are kept unchanged
- Access the result using `$result`
