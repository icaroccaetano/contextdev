# PowerPoint Actions

PowerPoint Actions are used to create and edit PowerPoint presentations.

**Important:** Actions expose returned values as state variables that can be read using the `$` prefix.

## powerpoint.create

Create a new PPTX presentation.

**Best practices:**
- **This is the first action to call when creating a new presentation**
- Access the presentation object using `$presentation` after execution
- Store the presentation in a variable to reuse across multiple operations
- Use `wide=True` (default) for widescreen format, `wide=False` for standard format
- **Always save with powerpoint.save** after making modifications

## powerpoint.open

Open an existing PPTX file.

**Best practices:**
- **Always verify if the file exists** before opening using file.file_exists
- Access the presentation object using `$presentation` after execution
- Store the presentation in a variable to reuse across multiple operations
- Handle FileNotFoundException if the file path is not found
- **Always save with powerpoint.save** after making modifications

## powerpoint.add_slide

Add a new slide to PPTX.

**Best practices:**
- **Use the presentation object from powerpoint.open or powerpoint.create** as the first parameter
- Access the slide object using `$slide` after execution
- Store the slide object to use with other slide actions
- Use `layout_id=0` (default) for blank layout, or specify other layout IDs
- Handle InvalidLayoutIdentifier if the layout_id is invalid
- **Always save with powerpoint.save** after adding slides

## powerpoint.get_slide

Get an existing slide from PPTX.

**Best practices:**
- **Use the presentation object from powerpoint.open or powerpoint.create** as the first parameter
- Slide numbers start from 1 (first slide is 1, not 0)
- Access the slide object using `$slide` after execution
- Store the slide object to use with other slide actions
- Handle InvalidSlide if the slide number is invalid

## powerpoint.get_placeholder

Get a placeholder of a given slide.

**Best practices:**
- **Use the slide object from powerpoint.add_slide or powerpoint.get_slide** as the first parameter
- Placeholder index starts from 0 (first placeholder is 0)
- Access the placeholder object using `$placeholder` after execution
- Use to get a placeholder before setting text or inserting images
- Handle InvalidPlaceholder if the placeholder_idx is invalid

## powerpoint.set_text

Set a text in given placeholder.

**Best practices:**
- **Use the slide object from powerpoint.add_slide or powerpoint.get_slide** as the first parameter
- Placeholder index starts from 0 (first placeholder is 0)
- Access the edited placeholder using `$placeholder` after execution
- **Always save with powerpoint.save** after setting text
- Handle InvalidPlaceholder if the placeholder_idx is invalid
- Use powerpoint.get_placeholder first to verify the placeholder exists

## powerpoint.insert_picture

Insert a picture in a given placeholder.

**Best practices:**
- **Use the slide object from powerpoint.add_slide or powerpoint.get_slide** as the first parameter
- **Always verify if the image file exists** before inserting using file.file_exists
- Placeholder index starts from 0 (first placeholder is 0)
- Access the placeholder where image was inserted using `$placeholder` after execution
- **Always save with powerpoint.save** after inserting pictures
- Handle InvalidPlaceholder if the placeholder_idx is invalid
- Use powerpoint.get_placeholder first to verify the placeholder exists

## powerpoint.save

Save all changes on PPTX.

**Best practices:**
- **Always use after making modifications** to the presentation
- **Use the presentation object from powerpoint.open or powerpoint.create** as the first parameter
- Specify the full path including filename and .pptx extension
- Use before closing the flow to avoid losing changes
- If opening an existing file, you can save to the same path or a new path
