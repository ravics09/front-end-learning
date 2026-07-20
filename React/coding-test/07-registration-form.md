# 7. Registration Form with Validation

**Problem:** Create a registration form with username, email, and password fields. Validate inputs and display appropriate error messages.

**Concepts tested:** controlled inputs, validation logic, error UX, submit handling, accessibility.

---

## Solution

```jsx
import { useState } from "react";

const initial = { username: "", email: "", password: "" };

export default function RegistrationForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const validate = (v) => {
    const errs = {};
    if (!v.username.trim()) errs.username = "Username is required.";
    else if (v.username.length < 3) errs.username = "At least 3 characters.";

    if (!v.email.trim()) errs.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(v.email)) errs.email = "Enter a valid email.";

    if (!v.password) errs.password = "Password is required.";
    else if (v.password.length < 8) errs.password = "At least 8 characters.";

    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      // submit to API...
    }
  };

  if (submitted) return <p>Registration successful!</p>;

  return (
    <form onSubmit={handleSubmit} noValidate>
      {["username", "email", "password"].map((field) => (
        <div key={field}>
          <label htmlFor={field}>{field}</label>
          <input
            id={field}
            name={field}
            type={field === "password" ? "password" : field === "email" ? "email" : "text"}
            value={values[field]}
            onChange={handleChange}
            aria-invalid={!!errors[field]}
            aria-describedby={errors[field] ? `${field}-error` : undefined}
          />
          {errors[field] && (
            <span id={`${field}-error`} role="alert">{errors[field]}</span>
          )}
        </div>
      ))}
      <button type="submit">Register</button>
    </form>
  );
}
```

## Key points to mention

- One **single `values` object** in state, updated with the computed key `[name]: value` — scales to many fields.
- Validation returns an **errors object**; the form only submits when it's empty.
- Communicate errors with **text + ARIA** (`aria-invalid`, `aria-describedby`, `role="alert"`) — not color alone.
- `noValidate` disables native browser validation so your custom messages show consistently.

## Common follow-ups

- Validate **on blur** or on change for instant feedback.
- Add confirm-password matching.
- Use **React Hook Form + Zod/Yup** for larger forms (mention performance: uncontrolled + fewer re-renders).
