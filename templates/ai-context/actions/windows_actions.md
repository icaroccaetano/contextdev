# Windows Actions

Windows Actions to interact with windows elements.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## windows.find_first

Find first element with given parameters.

**Best practices:**
- Use to locate a specific UI element in Windows applications
- Use `automation_id` for reliable element identification
- Use `element_name` to find elements by their displayed name
- Use `control_type` to filter by element type (Button, TextBox, etc.)
- Use `inside` to search within a parent element
- Access the found element using `$element` after execution
- Store the element to reuse in multiple operations
- Verify the element is not None before using it

## windows.find_all

Find all elements with given parameters.

**Best practices:**
- Use when you need to work with multiple matching elements
- Access the elements list using `$elements` after execution
- Validate if the list is not empty before processing
- Use filters (automation_id, element_name, control_type) to narrow results
- Use `inside` to search within a parent element
- Iterate over elements to perform operations on each

## windows.get_window

Get a Window by its name.

**Best practices:**
- Use to find a specific application window
- Access the window element using `$element` after execution
- Window name should match the window title
- Use windows.get_all_windows first to see available window names
- Store the window element to interact with it

## windows.get_all_windows

Get all windows.

**Best practices:**
- Use to discover all open windows
- Access the windows list using `$elements` after execution
- Validate if the list is not empty before processing
- Use to find a specific window by iterating through the list
- Useful for debugging or discovering window names

## windows.get_foreground_window

Get a window that is in foreground.

**Best practices:**
- Use to get the currently active/focused window
- Access the window element using `$element` after execution
- Useful when you need to interact with the active window
- Store the window element to perform operations on it

## windows.get_root

Get the root element (desktop).

**Best practices:**
- Use to get the desktop root element
- Access the root element using `$element` after execution
- Use as `inside` parameter for windows.find_first or windows.find_all to search from desktop
- Useful for finding elements across all applications

## windows.get_element_from_position

Get the element where the cursor is.

**Best practices:**
- Use to identify an element at a specific screen position
- Get mouse position first using mouse.get_position if needed
- Access the element using `$element` after execution
- Useful for discovering element properties at a given location
- Store the element to interact with it

## windows.click

Clicks on given element.

**Best practices:**
- **Use the element obtained from find_first, get_window, etc.** as the first parameter
- Access click coordinates using `$x` and `$y` after execution
- Use `button` to specify which mouse button ('left', 'middle', 'right')
- Use `clicks` to perform multiple clicks (default is 1)
- Ensure the element is visible before clicking

## windows.double_click

Double click on given element.

**Best practices:**
- **Use the element obtained from find_first, get_window, etc.** as the first parameter
- Access click coordinates using `$x` and `$y` after execution
- Use `interval > 0` on slower computers to avoid problems
- Use `button` to specify which mouse button if not left

## windows.multi_click

Perform a multiple click action on given element.

**Best practices:**
- **Use the element obtained from find_first, get_window, etc.** as the first parameter
- Specify `clicks` for the desired number of clicks
- Access click coordinates using `$x` and `$y` after execution
- Use `interval > 0` on slower computers
- Use `button` to specify which mouse button if not left

## windows.set_value

Set a value to given element.

**Best practices:**
- **Use the element obtained from find_first, get_window, etc.** as the first parameter
- Use for input fields, text boxes, or editable elements
- Ensure the element is visible and enabled before setting value
- Clear existing value if needed before setting new value

## windows.update_value

Update given element.

**Best practices:**
- **Use the element obtained from find_first, get_window, etc.** as the first parameter
- Use to refresh or update element state
- Ensure the element is accessible before updating

## windows.bring_to_front

Bring an element onto screen.

**Best practices:**
- **Use the element obtained from find_first, get_window, etc.** as the first parameter
- Use to ensure an element is visible and accessible
- Use before interacting with elements that may be hidden or minimized
- Useful for bringing windows or elements to foreground

## windows.maximize

Maximize an element.

**Best practices:**
- **Use the element obtained from find_first, get_window, etc.** as the first parameter
- Use to maximize windows for better visibility
- Use after getting a window to ensure full visibility

## windows.minimize

Minimize an element.

**Best practices:**
- **Use the element obtained from find_first, get_window, etc.** as the first parameter
- Use to minimize windows when not needed
- Useful for organizing desktop or reducing clutter

## windows.restore

Restore an element.

**Best practices:**
- **Use the element obtained from find_first, get_window, etc.** as the first parameter
- Use to restore minimized or maximized windows to normal size
- Use when you need to return a window to its previous state

## windows.close

Close an element.

**Best practices:**
- **Use the element obtained from find_first, get_window, etc.** as the first parameter
- Use to close windows or dialogs
- Be careful with destructive operations - validate before closing
- Use for closing application windows or dialogs

## windows.open_file

Open a file.

**Best practices:**
- **Always verify if the file exists** before opening using file.file_exists
- The file will be opened with its default associated application
- Use to open files in their default programs
- Wait for the application to load after opening

## windows.open_program

Open a program.

**Best practices:**
- **Always verify if the program exists** before opening using file.file_exists
- Use the full path to the executable file
- Wait for the program to start before interacting with it
- Use windows.get_window after opening to get the program window

## windows.set_clipboard

Set a new value to clipboard.

**Best practices:**
- Use to copy data to clipboard for pasting elsewhere
- Access the clipboard value using `$clipboard` is not applicable here (this sets, doesn't get)
- Use before pasting operations in other applications
- Clear previous clipboard content if needed

## windows.get_clipboard

Return the text value from clipboard.

**Best practices:**
- Use to retrieve text content from clipboard
- Access the clipboard value using `$clipboard` after execution
- Validate if clipboard is not empty before using
- Use after copy operations to verify content

## windows.cpu_count

Returns the current CPU count.

**Best practices:**
- Use to get system information
- Access the CPU count using `$cpu_count` after execution
- Useful for system monitoring or resource management

## windows.cpu_count_cores

Returns the current CPU cores count.

**Best practices:**
- Use to get detailed CPU information
- Access the cores count using `$cpu_count` after execution
- Useful for system monitoring or performance analysis

## windows.cpu_percent

Returns the current CPU usage percentage.

**Best practices:**
- Use to monitor system performance
- Access the CPU percentage using `$cpu_percent` after execution
- Use to check system load before resource-intensive operations
- Monitor CPU usage during automation execution

## windows.memory

Returns detailed information about the memory.

**Best practices:**
- Use to monitor system memory usage
- Access memory info using `$total_memory`, `$available_memory`, `$percent_used_memory`, `$free_memory`
- Use to check available memory before memory-intensive operations
- Monitor memory usage during automation execution

## windows.disks

Returns disks from the partition.

**Best practices:**
- Use to discover available disk drives
- Access the disks list using `$disks` after execution
- Validate if the list is not empty before processing
- Use to iterate through available disks

## windows.disk_info

Returns the disk info.

**Best practices:**
- Use to get detailed information about a specific disk
- Access disk info using `$disk`, `$disk_usage_percent`, `$disk_total`, `$disk_free`, `$disk_used`
- Use to check available disk space before file operations
- Monitor disk usage to avoid running out of space

## windows.has_process

Checks if a given process is running.

**Best practices:**
- Use to verify if a process is running before operations
- Access the result using `$has_process` (True/False) after execution
- Use process name (e.g., 'notepad.exe', 'chrome.exe')
- Use before killing processes or waiting for processes to start

## windows.process_pid

Returns a list of processes by a given process name.

**Best practices:**
- Use to find all instances of a process
- Access the processes list using `$processes` after execution
- Use process name (e.g., 'notepad.exe', 'chrome.exe')
- Validate if the list is not empty before processing
- Use to get PIDs for process management

## windows.kill_process

Kills a given process.

**Best practices:**
- **Always verify if the process exists** using windows.has_process before killing
- Use `process_name` to kill by name or `pid` to kill by process ID
- Be careful with destructive operations - validate before executing
- Use to close unresponsive applications or clean up processes
- Consider using windows.close on application windows first
