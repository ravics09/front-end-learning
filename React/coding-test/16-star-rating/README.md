# 16. Star Rating

**Problem:** N-star rating with hover preview and click to set.

**Approach:** Controlled `value` + transient `hover` state.

## Files
- [`StarRating.jsx`](./StarRating.jsx)

## Usage
```jsx
const [rating, setRating] = useState(0);
<StarRating value={rating} onChange={setRating} />
```

## Key points to mention
- Two pieces of state: committed **value** (prop) and transient **hover**.
- A star is filled when `index <= (hover || value)` — hover takes visual priority.
- Make it **controlled** (`value` + `onChange`) so the parent owns the data.
- Radiogroup semantics / keyboard support elevate the answer.
