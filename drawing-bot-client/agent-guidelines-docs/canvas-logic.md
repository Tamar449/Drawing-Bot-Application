# Canvas Logic Layer (Konva Abstraction)

## Purpose

Konva should not be directly manipulated from UI components.

We maintain a separation between:

- Application State (Zustand)
- Drawing Model
- Konva Rendered Nodes

---

## Drawing Model

Each canvas element must have:

- id
- type
- position
- dimensions
- style
- metadata

UI interacts with model.
Renderer maps model → Konva nodes.

---

## Rendering Rules

- Rendering must be declarative
- No imperative canvas manipulation in components
- All mutations go through store actions

---

## Interaction Rules

Canvas actions:
- Add element
- Update element
- Remove element
- Transform element
- Undo
- Redo

All must go through store.

---

## Performance Considerations

- Avoid unnecessary re-renders
- Memoize heavy calculations
- Keep canvas state normalized
- Use batching when possible

---

## Future Scalability

Canvas logic must support:
- Multiple layers
- Selection management
- Drag & transform
- Grouping elements
- History tracking
