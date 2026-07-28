# Helper Actions

Helper Actions are auxiliary actions to help on script creation.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## helper.open_image

Open an image file and return it as a variable to be used in the automation process.

**Best practices:**
- **Always verify if the image file exists** before opening using file.file_exists
- Use descriptive `name` values to identify the image variable clearly
- Access the loaded image using the `name` you provided (e.g., if name="my_image", access with `$my_image`)
- The image is returned as an OpenCV object, suitable for image processing operations
- Store the image variable to reuse across multiple operations
- Use for images that will be processed or compared multiple times

## helper.open_yaml_config

Load YAML file and returns its values as variables to be used in the automation process.

**Best practices:**
- **Always verify if the YAML file exists** before loading using file.file_exists
- Access the YAML config values using `$yaml` after execution
- The result is returned as a JSON-like structure
- Use for configuration files that contain settings, credentials, or parameters
- Validate the YAML structure before using to avoid parsing errors
- Store configuration values in variables for easier access throughout the script

## helper.set_process_var

Creates or sets a value to a Marvin Var.

**Best practices:**
- Use to create or update process variables dynamically during script execution
- Access the variable using the `name` you provided (e.g., if name="my_var", access with `$my_var`)
- Variables set with this action are available throughout the script execution
- Use descriptive names to identify variables clearly
- This action can create new variables or update existing ones
- Store the variable name to reuse the value in subsequent operations
