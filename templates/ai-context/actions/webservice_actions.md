# Web Services Actions

Web Services Actions allow Marvin to connect with SOAP Web Services in a simple way.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## webservice.create_wsdl_client

Creates a SOAP Web Service client to consume remote services, based on the WSDL file.

**Best practices:**
- **This is the first action to call** - webservice.invoke requires the client returned by this action
- Access the SOAP client using `$soap_client` after execution
- Store the client in a variable to reuse across multiple SOAP operations
- Verify the WSDL URL is accessible and valid before calling
- Use the WSDL URL provided by the web service provider
- The client is created based on the WSDL file structure

## webservice.invoke

Invoke a SOAP function on the web service.

**Best practices:**
- **Use the SOAP client obtained with webservice.create_wsdl_client** as the first parameter
- Pass function name as the second parameter (e.g., 'Add', 'Multiply')
- Pass function parameters from the third parameter onwards, as defined in the WSDL file
- Access the function response using `$response` after execution
- Validate the response before using it in your automation
- Handle NotificationFailed exception if the function call fails
- Ensure function parameters match the WSDL definition
- Use descriptive variable names to store the client for clarity
