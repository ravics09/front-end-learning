# 08. Theme Switcher (Context API)

**Problem:** Toggle the app theme (light/dark) using the Context API.

**Approach:** **Context API** is the right tool here — the theme is a low-frequency, app-wide value. (Redux would be overkill; this challenge is specifically about Context.)

## Files
- [`ThemeContext.jsx`](./ThemeContext.jsx) — provider + `useTheme` hook.
- [`ThemeToggle.jsx`](./ThemeToggle.jsx) — a consumer.

## Key points to mention
- Expose a **custom `useTheme` hook** that throws outside the provider — safer, cleaner API than raw `useContext`.
- **Lazy-init** state from `localStorage`; persist on change.
- Apply the theme via a `data-theme` attribute on `<html>` and drive colors with **CSS variables**.
- **Memoise the context value** (`useMemo`) and the `toggleTheme` callback (`useCallback`) so consumers don't re-render unnecessarily when the provider re-renders.

## Why Context (not Redux)
- Theme changes rarely and is read widely — a textbook Context use case. Reserve Redux for complex, frequently-updated shared state.

## Follow-ups
- Respect `prefers-color-scheme` on first load; support more than two themes.
