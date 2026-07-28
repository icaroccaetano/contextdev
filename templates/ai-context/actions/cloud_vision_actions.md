# Cloud Vision Actions

Cloud Vision Actions are used to interact with the Google Cloud Vision API, enabling text recognition and extraction from images.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## cloud_vision.image_to_text

Extracts text from an image using the Google Cloud Vision API.

**Best practices:**
- **Always verify if the image file exists** before calling this action using file.file_exists
- **Verify the credentials file exists and is valid** before calling
- Store credentials file path securely - never hardcode it in the code
- Access the extracted text using `$text_boxes` after execution
- The `text_boxes` dictionary contains detected text as keys and bounding box coordinates as values
- Format: `"text": ((x1, y1), (x2, y2))` where (x1, y1) is top-left and (x2, y2) is bottom-right
- Handle ConnectionException if the connection to Google Cloud Vision API fails or credentials are invalid
- Handle ImageNotFoundException if the provided image file cannot be found
- Validate the image format is supported by Google Cloud Vision API
- For large images, consider resizing or optimizing before processing to improve performance
- Process the text_boxes dictionary to extract only the text you need
