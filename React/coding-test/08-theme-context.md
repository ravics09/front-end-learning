# 8. Theme Switcher using Context API

**Problem:** Implement app theme switching (light/dark) using the Context API.

**Concepts tested:** `createContext`, provider pattern, `useContext`, custom hook, persistence.

---

## Solution

### Theme context + provider

```jsx
import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme; // apply to <html>
    localStorage.setItem("theme", theme);           // persist
  }, [theme]);

  const toggleTheme = () =>
    setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook with a safety check
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
```

### Usage

```jsx
function ThemeToggleButton() {
  const { theme, toggleTheme } = useTheme();
  return <button onClick={toggleTheme}>Switch to {theme === "light" ? "dark" : "light"}</button>;
}

export default function App() {
  return (
    <ThemeProvider>
      <ThemeToggleButton />
      {/* rest of app */}
    </ThemeProvider>
  );
}
```

## Key points to mention

- Expose a **custom `useTheme` hook** that throws if used outside the provider — cleaner API and safer.
- Persist to `localStorage` and lazily initialize state from it (function form of `useState`).
- Apply the theme via a `data-theme` attribute / class on `<html>` and drive colors with **CSS variables**.
- Caveat: every consumer re-renders when the context **value** changes — fine here since theme changes rarely. Memoize the value object if the provider re-renders for other reasons.

## Common follow-ups

- Respect `prefers-color-scheme` on first load.
- Support more than two themes.
