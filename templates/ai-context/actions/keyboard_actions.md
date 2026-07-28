# Keyboard Actions

**Supported keys:** enter, tab, shift, ctrl, alt, esc, return, capslock, up, down, left, right, home, end, pagedown, pageup

## keyboard.press

Emulate a key press event (key down + key up in sequence).

**Best practices:**
- Use to press special keys (e.g., 'enter', 'tab', 'esc')
- Use key names in lowercase
- For normal keys, use keyboard.type_text

## keyboard.type_text

Type the given text, emulating a sequence of key presses.

**Best practices:**
- **On slow machines, use `interval > 0`** to avoid fast typing problems
- Use to type normal text in fields
- For special keys, use keyboard.press

## keyboard.hotkey

Send a hot key combination.

**Best practices:**
- Use format "ctrl+c", "ctrl+v", "alt+tab", etc.
- Useful for common keyboard shortcuts
- Separate keys with "+"

## keyboard.key_down

Emulate the key down event (press and hold).

**Best practices:**
- Use when you need to keep a key pressed
- **Always use keyboard.key_up after** to release the key
- Useful for manual key combinations

## keyboard.key_up

Emulate the key up event (release a key).

**Best practices:**
- **Always use after keyboard.key_down** to release the key
- Use to finalize manual key combinations
