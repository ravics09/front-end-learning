# 14. Tabs

**Problem:** Build a tabs component — clicking a tab shows its associated content.

**Concepts tested:** active index/id state, mapping config to UI, ARIA roles.

---

## Solution

```jsx
import { useState } from "react";

const TABS = [
  { id: "profile", label: "Profile", content: <p>Profile content</p> },
  { id: "settings", label: "Settings", content: <p>Settings content</p> },
  { id: "billing", label: "Billing", content: <p>Billing content</p> },
];

export default function Tabs() {
  const [active, setActive] = useState(TABS[0].id);
  const activeTab = TABS.find((t) => t.id === active);

  return (
    <div>
      <div role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={active === t.id}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel">{activeTab.content}</div>
    </div>
  );
}
```

## Key points to mention

- Drive everything from a **config array**; store only the **active id**.
- The active panel is **derived** with `find` — no duplicate state.
- Add `role="tablist"/"tab"/"tabpanel"` and `aria-selected` for accessibility; arrow-key navigation is a nice bonus.
- Only the active panel is rendered (or keep all mounted and hide with CSS if you must preserve their state).
