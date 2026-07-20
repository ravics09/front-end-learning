# 13. Accordion / FAQ

**Problem:** Click a header to expand its panel. Support single-open or multi-open.

**Approach:** Local state holding a **Set** of open ids; one component handles both modes via a prop.

## Files
- [`Accordion.jsx`](./Accordion.jsx)

## Key points to mention
- A **Set** cleanly models "which panels are open"; copy it before mutating (immutability).
- Single-open resets to an empty set before adding; multi-open preserves existing.
- Clicking an open header **toggles it closed**.
- `aria-expanded` on the trigger for accessibility.
