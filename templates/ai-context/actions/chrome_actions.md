# Chrome Actions

## chrome.open

Creates a new Chrome Web Browser instance.

**Best practices:**
- **Always use chrome.wait_load after chrome.open** to ensure the page has fully loaded
- Close the browser with chrome.close at the end of the flow
- If Chrome is not in the default paths, specify `chrome_path`
- For pages with extensive JavaScript, consider using chrome.wait_element after chrome.wait_load

## chrome.wait_load

Stop execution until the page is completely loaded.

**Best practices:**
- **Always use after chrome.open or chrome.navigate**
- For pages with extensive JavaScript, use chrome.wait_element or chrome.wait_element_visible after this action
- Adjust `timeout` as needed for slower pages

## chrome.navigate

Change the URL of the browser.

**Best practices:**
- **Always use chrome.wait_load after chrome.navigate**
- For pages with JavaScript, consider using chrome.wait_element after chrome.wait_load
- Validate the URL before navigating

## chrome.close

Closes the Chrome Web Browser instance.

**Best practices:**
- **Always close the browser at the end of the flow** to free resources
- Use in finally blocks or at the end of the process to ensure closure even in case of error

## chrome.click_element

Click with mouse in the middle of the given element.

**Best practices:**
- **Always use chrome.wait_element_visible before clicking** to ensure the element is visible
- Use `selector` when you don't have the element, `element` when you already have the element object
- Don't use `selector` and `element` at the same time
- Adjust `timeout` for elements that take time to appear
- For elements in iframes, use `iframe_search=True`

## chrome.wait_element_visible

Stop execution until the given element is visible.

**Best practices:**
- **Always use before interacting with elements** (clicking, typing, etc.)
- Use `selector` when you don't have the element, `element` when you already have the element object
- Adjust `timeout` as needed
- For elements in iframes, use `iframe_search=True`

## chrome.wait_element

Stop execution until the given element is present in page.

**Best practices:**
- Use when you only need to check presence, not visibility
- For interactions, prefer chrome.wait_element_visible
- Adjust `timeout` as needed
- For elements in iframes, use `iframe_search=True`

## chrome.wait_element_hide

Stop execution until the given element is hidden.

**Best practices:**
- Use to wait for elements to disappear (e.g., loading, modals)
- Adjust `timeout` as needed
- Handle TimeoutException if the element doesn't disappear

## chrome.get_element

Return the first element found for the given selector.

**Best practices:**
- Use when you need the element object for multiple operations
- Check if the element is not None before using
- For elements in iframes, use `iframe_search=True`
- Prefer using the returned `element` object instead of searching again

## chrome.get_elements

Return all elements found for the given selector.

**Best practices:**
- Use when you need to work with multiple elements
- Check `length` before iterating over elements
- For elements in iframes, use `iframe_search=True`

## chrome.query_selector

Return the first element found for the given selector.

**Best practices:**
- Similar to chrome.get_element, but throws exception if not found
- Use when element presence is mandatory
- For elements in iframes, use `iframe_search=True`

## chrome.query_selector_all

Return all elements found for the given selector.

**Best practices:**
- Similar to chrome.get_elements, but throws exception if none found
- Use when presence of at least one element is mandatory
- For elements in iframes, use `iframe_search=True`

## chrome.scroll_if_needed

Check for the given element and scroll if necessary to show it.

**Best practices:**
- Use before interacting with elements that may be outside the viewport
- Works automatically, but good to use explicitly for clarity
- For elements in iframes, use `iframe_search=True`

## chrome.change_select

Change the value of a `<select>` element.

**Best practices:**
- **When using `selector`, the onChange event is automatically triggered**
- When using `element`, onChange is not triggered - use chrome.execute_js if needed
- Don't use `selector` and `element` at the same time
- Use chrome.wait_element_visible before changing the value

## chrome.focus

Set the focus over the given element.

**Best practices:**
- Use before typing in text fields
- Ensures the element is focused and ready to receive input
- Use chrome.wait_element_visible before focusing

## chrome.execute_js

Execute a Javascript expression on the current tab.

**Best practices:**
- Use for operations that are not possible with other actions
- For async expressions, use `await_promise=True`
- Access the result through `$js_result`
- Validate the result before using

## chrome.get_element_center

Return the X and Y position of the center of the given element.

**Best practices:**
- Use when you need the coordinates of the element center
- Access coordinates using `$x` and `$y`
- Use chrome.wait_element_visible before getting the position

## chrome.get_element_position

Return the X, Y, width and height of the given element.

**Best practices:**
- Use when you need the complete dimensions of the element
- Access using `$x`, `$y`, `$width`, `$height`
- Element must be visible, otherwise throws InvalidPosition

## chrome.is_element_visible

Check if the given element is visible or hidden.

**Best practices:**
- Use to check visibility before interacting
- Returns True/False through `$is_visible`
- Elements that need scroll are still considered visible

## chrome.select_tab

Select a specific tab of the browser instance.

**Best practices:**
- Use when working with multiple tabs
- Tab name doesn't need to be complete, just part of the title
- Search is case-insensitive
- Adjust `timeout` for dynamically created tabs

## chrome.get_tabs

Return all opened tabs on the given instance.

**Best practices:**
- Use to list all open tabs
- Access the list through `$tabs`
- Useful to check how many tabs are open

## chrome.has_download_in_progress

Check if there is any download in progress.

**Best practices:**
- Use to check if there are downloads before closing the browser
- Access the result through `$downloads_in_progress`
- Use chrome.wait_downloads to wait for completion

## chrome.wait_downloads

Stop execution until all in progress downloads finish.

**Best practices:**
- **Always use before closing the browser if there are downloads**
- Adjust `timeout` according to file sizes
- Handle TimeoutException if downloads don't finish
