# 20. Progress Bar (Multi-Step + Auto)

**Problem:** A multi-step stepper with next/back, and an auto-filling progress bar variant.

**Approach:** Store the step index / percentage; derive fill width.

## Files
- [`Stepper.jsx`](./Stepper.jsx) — multi-step progress with controls.
- [`AutoProgressBar.jsx`](./AutoProgressBar.jsx) — auto-filling bar with interval cleanup.

## Key points to mention
- Store the **current step**; compute the **percentage** from it.
- **Clamp** at first/last and disable boundary buttons.
- Animate width with a CSS `transition`.
- Auto variant: **clear the interval** at 100% and on unmount; `role="progressbar"` + aria values for accessibility.
