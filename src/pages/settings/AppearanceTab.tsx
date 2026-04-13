import type { CSSProperties, ReactNode } from "react";
import type { Settings, AccentColor, Theme } from "../../types";

interface Props {
  settings: Settings;
  onUpdate: (patch: Partial<Settings>) => void;
}

const THEMES: { id: Theme; label: string }[] = [
  { id: "system", label: "System" },
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
];

const ACCENTS: { id: AccentColor; color: string; label: string }[] = [
  { id: "indigo", color: "#6366f1", label: "Indigo" },
  { id: "violet", color: "#8b5cf6", label: "Violet" },
  { id: "rose", color: "#f43f5e", label: "Rose" },
  { id: "orange", color: "#f97316", label: "Orange" },
  { id: "amber", color: "#f59e0b", label: "Amber" },
  { id: "emerald", color: "#10b981", label: "Emerald" },
  { id: "teal", color: "#14b8a6", label: "Teal" },
  { id: "sky", color: "#0ea5e9", label: "Sky" },
  { id: "pink", color: "#ec4899", label: "Pink" },
  { id: "slate", color: "#64748b", label: "Slate" },
];

const AppearanceTab = ({ settings, onUpdate }: Props) => {
  return (
    <div className="space-y-8">
      {/* Theme */}
      <section>
        <Label>Theme</Label>
        <div className="flex gap-2 mt-2">
          {THEMES.map((t) => (
            <button
              key={t.id}
              onClick={() => onUpdate({ theme: t.id })}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                settings.theme === t.id
                  ? "border-transparent text-white"
                  : "border-transparent hover:border-white/10"
              }`}
              style={
                settings.theme === t.id
                  ? { background: "var(--accent)" }
                  : {
                      background: "var(--surface-2)",
                      color: "var(--on-surface-muted)",
                    }
              }
            >
              {t.label}
            </button>
          ))}
        </div>
      </section>

      {/* Accent color */}
      <section>
        <Label>Accent Color</Label>
        <div className="grid grid-cols-5 gap-3 mt-3">
          {ACCENTS.map((a) => (
            <button
              key={a.id}
              onClick={() => onUpdate({ accent: a.id })}
              title={a.label}
              className="group flex flex-col items-center gap-1.5"
            >
              <div
                className="w-9 h-9 rounded-xl transition-all duration-200 group-hover:scale-110"
                style={{
                  background: a.color,
                  boxShadow:
                    settings.accent === a.id
                      ? `0 0 0 3px white, 0 0 0 5px ${a.color}`
                      : "none",
                  transform:
                    settings.accent === a.id ? "scale(1.1)" : undefined,
                }}
              />
              <span
                className="text-xs"
                style={{ color: "var(--on-surface-muted)" }}
              >
                {a.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Background image */}
      <section>
        <Label>Background Image URL</Label>
        <p
          className="text-xs mt-0.5 mb-2"
          style={{ color: "var(--on-surface-muted)" }}
        >
          Paste a direct image URL (https://…). Leave empty for the default
          background.
        </p>
        <input
          type="url"
          value={settings.backgroundImage}
          onChange={(e) => onUpdate({ backgroundImage: e.target.value })}
          placeholder="https://example.com/photo.jpg"
          className="w-full glass rounded-xl px-4 py-2.5 text-sm outline-none transition-all duration-200 focus:ring-2"
          style={
            {
              color: "var(--on-surface)",
              "--tw-ring-color": "var(--accent)",
            } as CSSProperties
          }
        />
        {settings.backgroundImage && (
          <div className="mt-3 rounded-xl overflow-hidden h-28 relative">
            <img
              src={settings.backgroundImage}
              alt="Preview"
              className="w-full h-full object-cover"
              onError={(e) =>
                ((e.target as HTMLImageElement).style.display = "none")
              }
            />
            <button
              onClick={() => onUpdate({ backgroundImage: "" })}
              className="absolute top-2 right-2 glass rounded-lg px-2 py-1 text-xs transition-all hover:scale-105"
              style={{ color: "var(--on-surface)" }}
            >
              Remove
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default AppearanceTab;

const Label = ({ children }: { children: ReactNode }) => {
  return (
    <p
      className="text-sm font-medium tracking-wide"
      style={{ color: "var(--on-surface)" }}
    >
      {children}
    </p>
  );
};
