import { useState } from "react";

export default function StarRating({ total = 5, value = 0, onChange }) {
  const [hover, setHover] = useState(0);

  return (
    <div role="radiogroup" aria-label="Rating">
      {Array.from({ length: total }, (_, i) => {
        const starValue = i + 1;
        const filled = starValue <= (hover || value); // hover previews, else selected
        return (
          <button
            key={starValue}
            role="radio"
            aria-checked={starValue === value}
            aria-label={`${starValue} star`}
            onClick={() => onChange(starValue)}
            onMouseEnter={() => setHover(starValue)}
            onMouseLeave={() => setHover(0)}
            style={{ color: filled ? "gold" : "#ccc", background: "none", border: "none", cursor: "pointer" }}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}
