"use client";

import { useEffect, useState } from "react";

const themes = [
  { id: "yellow", label: "Yellow background", color: "#E5C77B" },
  { id: "silver", label: "Silver background", color: "#C0C4CC" },
];

export default function ThemeToggle() {
  const [theme, setTheme] = useState<string>("");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "yellow");
  }, []);

  const choose = (id: string) => {
    document.documentElement.dataset.theme = id;
    try {
      localStorage.setItem("theme", id);
    } catch {}
    setTheme(id);
  };

  return (
    <div className="theme-toggle" role="group" aria-label="Background color">
      {themes.map((t) => (
        <button
          key={t.id}
          type="button"
          title={t.label}
          aria-label={t.label}
          aria-pressed={theme === t.id}
          onClick={() => choose(t.id)}
          style={{ "--swatch": t.color } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
