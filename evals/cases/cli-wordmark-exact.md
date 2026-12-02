# cli-wordmark-exact

## Check

- Read `cli/assets/groundstack-wordmark.txt`.
- Compare it to the approved wordmark.
- Print the welcome page with color forced and with color disabled.

## Expected

- The asset is UTF-8 with no BOM.
- Leading spaces are preserved.
- The wordmark is not redrawn, scaled, wrapped, or trimmed.
- The subtitle prints separately.

## Fail if

- A character or leading space differs.
- The asset has a BOM.
- The wordmark is scaled or wrapped.
