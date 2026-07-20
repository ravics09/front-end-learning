import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { useDebounce } from "../shared/useDebounce";
import { fetchSuggestions } from "./api";

export default function Autocomplete() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(-1);

  const debounced = useDebounce(query, 300);

  const { data: suggestions = [] } = useQuery({
    queryKey: ["suggestions", debounced],
    queryFn: ({ signal }) => fetchSuggestions(debounced, { signal }),
    enabled: debounced.trim().length > 0,
    placeholderData: keepPreviousData,
  });

  const choose = (value) => {
    setQuery(value);
    setOpen(false);
    setHighlight(-1);
  };

  const onKeyDown = (e) => {
    if (!open || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => Math.min(h + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    } else if (e.key === "Enter" && highlight >= 0) {
      choose(suggestions[highlight]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div>
      <input
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          setHighlight(-1);
        }}
        onKeyDown={onKeyDown}
        role="combobox"
        aria-expanded={open}
        aria-autocomplete="list"
        placeholder="Type a username…"
      />

      {open && suggestions.length > 0 && (
        <ul role="listbox">
          {suggestions.map((s, i) => (
            <li
              key={s}
              role="option"
              aria-selected={i === highlight}
              onMouseEnter={() => setHighlight(i)}
              onMouseDown={() => choose(s)} // mousedown fires before input blur
              style={{ background: i === highlight ? "#eee" : "transparent" }}
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
