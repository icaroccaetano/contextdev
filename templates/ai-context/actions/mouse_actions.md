# Mouse Actions

**Important:** All coordinates are absolute screen positions. Image-based actions depend on screen resolution, scaling and UI state. Always validate screen state before performing mouse actions.

## mouse.click

Click at mouse current position or at X, Y if position is given.

**Best practices:**
- **If specifying position, always define X and Y** to avoid problems
- Use `move_click_delay > 0` in remote connections or slow applications
- To click on images, use mouse.click_image

## mouse.click_image

Find the given image on screen and click on it.

**Best practices:**
- **Always use screen.wait_image before** to ensure the image is visible
- Adjust `threshold` if the image is not found (default 0.9 = 90%)
- Use `screenshot_img` to search in an already captured screenshot instead of taking a new one
- Adjust `timeout` for images that take time to appear
- Use `move_click_delay > 0` in remote connections
- Handle ImageNotFoundException if the image is not found

## mouse.double_click

Double click at mouse current position or at X, Y if position is given.

**Best practices:**
- **If specifying position, always define X and Y** to avoid problems
- Use `interval > 0` on slow computers to avoid problems
- Use `move_click_delay > 0` in remote connections

## mouse.multi_click

Perform multiple clicks at mouse current position or at X, Y if position is given.

**Best practices:**
- **If specifying position, always define X and Y** to avoid problems
- Use `interval > 0` on slow computers
- Use `move_click_delay > 0` in remote connections
- Specify `clicks` for the desired number of clicks

## mouse.move_to

Move mouse to X, Y absolute position on screen.

**Best practices:**
- Use to move to absolute position
- If you need to move relative to current position, use mouse.move
- Use `speed` for smoother movements when needed

## mouse.move

Move mouse X, Y pixels relative to the current position.

**Best practices:**
- Use for movements relative to current position
- Positive numbers: X moves right, Y moves down
- Negative numbers: X moves left, Y moves up
- If you need to move to absolute position, use mouse.move_to

## mouse.drag_to

Drag mouse from current position to the given X and Y end position.

**Best practices:**
- Use to drag elements (e.g., text selection, drag files)
- Use `speed` to control drag speed
- Combine with mouse.mouse_down and mouse.mouse_up for more control

## mouse.mouse_down

Simulate a button press without releasing.

**Best practices:**
- **Always use mouse.mouse_up after** to release the button
- Useful for manual drags or keeping button pressed
- Specify `button` if not the left button

## mouse.mouse_up

Simulate a button release after mouse.mouse_down.

**Best practices:**
- **Always use after mouse.mouse_down** to release the button
- Use the same `button` used in mouse.mouse_down

## mouse.get_position

Return mouse current X, Y position.

**Best practices:**
- Use to find the current mouse position
- Access coordinates using `$x` and `$y`
- Useful before relative movements

## mouse.scroll

Perform a scroll up or scroll down using the mouse scroll wheel.

**Best practices:**
- Positive numbers scroll up, negative numbers scroll down
- Use larger values for longer scroll
- Useful to navigate long pages or lists
