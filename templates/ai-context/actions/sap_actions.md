# SAP Actions

SAP Actions to navigate in SAP.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## sap.connect

Create a new connection to SAP.

**Best practices:**
- **This is the first action to call** - all other SAP actions require the connection returned by this action
- Access the connection using `$sap` after execution
- Store the connection in a variable to reuse across multiple SAP operations
- Specify `logon_path` if SAP Logon is not in the default installation path
- Adjust `sap_logon_timeout` based on your system performance
- Handle SAPLogonNotFound if SAP Logon fails to start
- **Always close the connection with sap.close** at the end of the flow

## sap.close

Close SAP connection and SAP Logon process.

**Best practices:**
- **Always close the connection at the end of the flow** to free resources
- Use in finally blocks or at the end of the process to ensure closure even in case of error
- Use the same connection returned by sap.connect

## sap.call_transaction

Change the call transaction.

**Best practices:**
- **Use the connection obtained with sap.connect** as the first parameter
- Use to navigate to different SAP transactions
- Wait for the transaction to load before performing other actions
- Use common transaction codes (e.g., 'MM01', 'VA01', 'ME21N')

## sap.find_by_id

Find an element on SAP GUI by its ID.

**Best practices:**
- **Use the connection obtained with sap.connect** as the first parameter
- Access the element using `$element` after execution
- Store the element to reuse in multiple operations (sap.click_element, sap.set_text)
- Use SAP GUI element IDs to locate specific fields or buttons
- More efficient than searching repeatedly

## sap.click_element

Click on given SAP element.

**Best practices:**
- **Use the connection obtained with sap.connect** as the first parameter
- Use `id` when you don't have the element, `element` when you already have the element object
- **Don't use `id` and `element` at the same time** - provide only one
- Use sap.find_by_id first to get the element, then use the element object
- Handle InvalidParameters if neither ID nor Element is provided
- Wait for SAP screen to be ready before clicking

## sap.set_text

Set text to SAP element.

**Best practices:**
- **Use the connection obtained with sap.connect** as the first parameter
- Use `id` when you don't have the element, `element` when you already have the element object
- **Don't use `id` and `element` at the same time** - provide only one
- Use sap.find_by_id first to get the element, then use the element object
- Handle InvalidParameters if neither ID nor Element is provided
- Clear the field before setting new text if needed
- Wait for SAP screen to be ready before setting text

## sap.enter

Send an ENTER on SAP screen.

**Best practices:**
- **Use the connection obtained with sap.connect** as the first parameter
- Use to submit forms or confirm actions in SAP
- Wait for the screen to process after sending ENTER
- Use after filling forms or selecting options

## sap.maximize_window

Maximize SAP window.

**Best practices:**
- **Use the connection obtained with sap.connect** as the first parameter
- Use to ensure full visibility of SAP interface
- Call after sap.connect to start with maximized window
- Useful for screenshots or when working with large forms

## sap.get_session

Return the SAP Session to simplify automation and reuse script.

**Best practices:**
- **Use the connection obtained with sap.connect** as the first parameter
- Access the session using `$session` after execution
- Use for advanced SAP automation scenarios
- Store the session for reuse in complex workflows
