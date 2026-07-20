# 14. Tabs

**Problem:** Clicking a tab shows its content.

**Approach:** Config-driven; store only the active id; derive the active panel.

## Files
- [`Tabs.jsx`](./Tabs.jsx)

## Key points to mention
- Drive everything from a **config array**; store only the **active id**.
- The active panel is **derived** with `find` — no duplicate state.
- `role="tablist"/"tab"/"tabpanel"` + `aria-selected`; arrow-key navigation is a nice bonus.
- Render only the active panel, or keep all mounted + hidden with CSS if their state must persist.
