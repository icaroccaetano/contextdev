# Screen Actions

**Important:** Image-based actions depend on screen resolution, scaling and UI state. Screen actions interact with the real UI and may fail if the application state is invalid.

## screen.screenshot

Takes a screenshot from entire screen.

**Best practices:**
- Use to capture the current screen state
- Access the image using `$screenshot`
- Useful before searching for images or for debugging

## screen.crop_screen

Takes a screenshot from desired part of the screen.

**Best practices:**
- Use to capture only a specific area of the screen
- Access full screenshot using `$screenshot` and cropped area using `$crop`
- Specify correct coordinates and dimensions

## screen.find_image

Find the best match of template image and return its position.

**Best practices:**
- **Adjust `threshold` if the image is not found** (default 0.9 = 90%)
- Use `screenshot_img` to search in an already captured screenshot instead of taking a new one
- Access position using `$x`, `$y`, `$width`, `$height`
- Handle ImageNotFoundException if the image is not found
- Validate screen resolution and scaling before using

## screen.find_image_center

Find the best match of template image and return its center position.

**Best practices:**
- **Adjust `threshold` if the image is not found** (default 0.9 = 90%)
- Use `screenshot_img` to search in an already captured screenshot
- Access center position using `$x` and `$y`
- Useful to click on the center of the found image
- Validate screen resolution and scaling before using

## screen.find_image_multiple

Find all matches of template image and return their positions.

**Best practices:**
- **Adjust `threshold` if images are not found** (default 0.9 = 90%)
- Use `overlap_factor` to control when overlapping images are considered the same
- Access positions using `$x[num]`, `$y[num]`, `$width[num]`, `$height[num]`
- Access count using `$length`
- Validate `length > 0` before iterating over results
- Validate screen resolution and scaling before using

## screen.find_image_multiple_center

Find all matches of template image and return their center positions.

**Best practices:**
- **Adjust `threshold` if images are not found** (default 0.9 = 90%)
- Use `overlap_factor` to control when overlapping images are considered the same
- Access center positions using `$x[num]` and `$y[num]`
- Access count using `$length`
- Validate `length > 0` before iterating over results
- Validate screen resolution and scaling before using

## screen.wait_image

Waits until template_image appears on screen or until timeout.

**Best practices:**
- **Always use before interacting with image-based elements**
- Adjust `timeout` as needed (default 60 seconds)
- **Adjust `threshold` if the image is not found** (default 0.9 = 90%)
- Use `screenshot_img` to search in an already captured screenshot
- Access position using `$x`, `$y`, `$width`, `$height`
- Handle ImageNotFoundException if the image doesn't appear within timeout
- Validate screen resolution and scaling before using

## screen.wait_images

Waits until any image in template_image_list appears on screen.

**Best practices:**
- Use when you need to wait for one of several possible images
- Access which image was found using `$image_found`
- Access position using `$x`, `$y`, `$width`, `$height`
- Use conditionals to handle each found image
- Adjust `timeout` as needed
- Handle ImageNotFoundException if no image appears

## screen.wait_image_disapear

Waits until template_image disappears from the screen.

**Best practices:**
- Use to wait for elements to disappear (e.g., loading, modals)
- Adjust `timeout` as needed (default 60 seconds)
- **Adjust `threshold`** (default 0.9 = 90%)
- Handle TimeoutException if the image doesn't disappear
- Validate screen resolution and scaling before using
