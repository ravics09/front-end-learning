import { useTheme } from "./ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button onClick={toggleTheme}>
      Switch to {theme === "light" ? "dark" : "light"} mode
    </button>
  );
}

// Usage:
//   <ThemeProvider>
//     <ThemeToggle />
//     {/* ...rest of app; style via [data-theme="dark"] + CSS variables */}
//   </ThemeProvider>
