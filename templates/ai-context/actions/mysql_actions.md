# MySQL Actions

## mysql.open

Creates a new connection to MySQL Server.

**Best practices:**
- **Always open connection before any database action**
- **Always close connection with mysql.close at the end**
- Access the connection using `$connection`
- Handle ConnectionException if there are connection problems
- Store the connection in a variable to use in other actions

## mysql.close

Closes connection with MySQL Server.

**Best practices:**
- **Always close the connection at the end of the flow** to free resources
- Use in finally blocks or at the end of the process to ensure closure even in case of error
- Use the same connection returned by mysql.open

## mysql.select

Execute a SQL SELECT query on MySQL Server.

**Best practices:**
- **Always validate results before continuing** - check `$count` before processing
- Use for read operations (SELECT)
- Access results using `$result` (grid) and `$count` (number of rows)
- Validate if `count > 0` before accessing results
- Use prepared statements or validate inputs to avoid SQL injection

## mysql.execute_sql

Execute a SQL command on MySQL Server.

**Best practices:**
- **Always use transaction control** - mysql.commit after success, mysql.rollback on error
- **Never assume auto-commit** - control explicitly with `auto_commit` or use commit/rollback
- **Never execute SQL without validating intent** - especially destructive commands
- Access results using `$result`, `$count`, `$affected_rows`
- Use for INSERT, UPDATE, DELETE and other DML/DDL commands
- Validate inputs to avoid SQL injection

## mysql.commit

Commit the transaction on MySQL Server.

**Best practices:**
- **Always use after successful execution** of mysql.execute_sql
- Use only when sure all operations were successful
- **Never leave transactions open** - always commit or rollback

## mysql.rollback

Rollback the transaction on MySQL Server.

**Best practices:**
- **Always use on error** after mysql.execute_sql
- Use to undo operations when something goes wrong
- **Never leave transactions open** - always commit or rollback

## mysql.get_result

Convert the result values from a SQL query into a standardized format.

**Best practices:**
- Use to convert datetime and date values to standard format
- Datetime is converted to "YYYY-MM-DD HH:MM:SS"
- Date is converted to "YYYY-MM-DD"
- Access the result using `$result`
