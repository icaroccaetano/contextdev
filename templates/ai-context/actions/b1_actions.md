# B1 Actions

B1 Actions allow interaction with SAP Business One Service Layer, enabling authentication and currency rate management directly through the robot.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## b1.login

Logs in to SAP B1 via Service Layer and returns the active connection.

**Best practices:**
- **This is the first action to call** - all other B1 actions require the connection returned by this action
- Store SAP credentials securely - never hardcode them in the code
- Access the connection using `$b1_connection` after execution
- Store the connection in a variable to reuse across multiple B1 operations
- Set `verify=False` only if you're working with self-signed certificates in development environments
- Always use `verify=True` (default) in production environments
- Validate the service_layer_url format before calling
- Handle connection errors appropriately

## b1.set_currency_rate

Sets the exchange rate for a specific currency in SAP B1.

**Best practices:**
- **Always use the connection obtained with b1.login** as the first parameter
- Use the connection stored from b1.login: `$b1_connection`
- **Rate must be greater than 0** - validate before calling to avoid SapB1InvalidRate
- **Date format must be YYYYMMDD** (e.g., "20230822") - validate format before calling
- Currency code must be valid (e.g., "USD", "EUR") - validate before calling to avoid SapB1InvalidCurrency
- Handle SapB1InvalidRate if rate is less or equal to zero
- Handle SapB1InvalidDate if the date format is invalid
- Handle SapB1InvalidCurrency if the currency code is invalid
- Handle SapB1ConnectionError if communication with B1 fails
- Verify the rate was set successfully after execution
