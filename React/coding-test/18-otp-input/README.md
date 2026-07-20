# 18. OTP Input

**Problem:** N single-character boxes. Typing advances focus, backspace moves back, paste fills all.

**Approach:** Array of values + array of refs for focus management.

## Files
- [`OtpInput.jsx`](./OtpInput.jsx)

## Key points to mention
- Keep an **array of refs** (`inputs.current[i]`) to move focus programmatically.
- Auto-advance on entry; on **Backspace** in an empty box, focus the previous.
- Handle **paste** of the whole code across boxes — the detail interviewers look for.
- Restrict to digits; fire `onComplete` when all boxes are filled.
