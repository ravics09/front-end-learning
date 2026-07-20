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
