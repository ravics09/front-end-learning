# 07. Registration Form + Validation

**Problem:** Register with username, email, and password. Validate inputs and show appropriate error messages.

**Optimized approach:** **React Hook Form** (uncontrolled inputs via `register`) + **Zod** schema validation through `zodResolver`. This is the professional standard: minimal re-renders and one declarative source of validation truth.

## Files
- [`schema.js`](./schema.js) — Zod schema (rules + messages, incl. password match).
- [`RegistrationForm.jsx`](./RegistrationForm.jsx) — the form.

## Dependencies
```bash
npm install react-hook-form zod @hookform/resolvers
```

## Why this beats a fully controlled `useState` form
- **Performance:** RHF keeps inputs **uncontrolled** and subscribes to changes internally, so typing in one field doesn't re-render the whole form on every keystroke.
- **Less boilerplate:** no `value`/`onChange`/`errors` state per field — `register(name)` wires it up.
- **Declarative validation:** Zod centralises rules and messages; cross-field rules (password match) use `.refine()`. `zodResolver` connects them.
- **Built-in submit state:** `isSubmitting`, `isSubmitSuccessful` for disabling the button and showing success.

## Key points to mention
- `mode: "onBlur"` validates when a field loses focus (tune to taste).
- Errors are shown with **text + ARIA** (`aria-invalid`, `aria-describedby`, `role="alert"`) — not color alone.
- `noValidate` defers to our validation instead of the browser's.

## Follow-ups
- Async validation (username availability); show a server error; multi-step wizard.
