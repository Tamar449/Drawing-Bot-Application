# State Management (Zustand)

## Principles

- Split stores by domain
- Do not create one global mega-store
- Strong typing required
- Keep store minimal and predictable
- Use selectors to prevent unnecessary re-renders

---

## Store Structure Example

drawing.store.ts

- state
- actions
- derived logic (minimal)

Avoid:
- Async logic directly inside components
- Mixing UI state and business state unnecessarily

---

## Rules

1. State must be serializable.
2. No side effects inside selectors.
3. Async logic goes inside store actions or services.
4. Keep derived state outside store when possible.
5. Avoid deeply nested state objects.

---

## Performance Rules

- Use shallow comparison where needed
- Select only necessary state slices
- Avoid full store subscriptions

---

## Undo/Redo Strategy

- Maintain action history stack
- Store immutable snapshots
- Never mutate state directly
