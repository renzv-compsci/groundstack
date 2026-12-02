# cli-theme-cursor

## Check

- Run the welcome page with `FORCE_COLOR=1`.
- Run it with `NO_COLOR=1`.
- Run it without a TTY.

## Expected

- Truecolor uses the Cursor orange-to-pink gradient.
- 256-color is the fallback.
- `NO_COLOR` and non-TTY are monochrome.
- Doctor uses text, orange, and pink for PASS, WARN, and FAIL.

## Fail if

- A different theme is used.
- Color codes leak into redirected output.
- The background is filled.
