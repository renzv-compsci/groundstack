# Diagram style

Use this style for the initial and final system diagrams.

## Format

- Primary: Excalidraw plus Mermaid.
- Fallback: SVG plus Mermaid.
- Save to `docs/system-design/`.

## Visual style

- Hand-drawn lines and rounded boxes.
- Pastel fills by layer or component.
- Clear labels inside boxes.
- Arrows for data flow and dependencies.
- A legend.
- A visible system boundary.
- Show the user or researcher outside the boundary.
- Show external services and data stores.

## Initial versus final

- Initial: mark weak points with a red dashed outline and a short label.
- Final: green fill or green outline for added or fixed parts, red dashed for removed or changed parts, gray for unchanged.

## Layout

- Start with the user or researcher on the left.
- Put the system boundary in the center.
- Put data stores below or beside the components that own them.
- Put external services outside the boundary.
- Keep arrows directional and labeled.

## Do not

- Do not use a generated image as the source of truth.
- Do not use unreadable colors or tiny text.
- Do not omit the legend.
