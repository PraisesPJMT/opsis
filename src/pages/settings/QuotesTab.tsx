import type { Settings } from "../../types";

import ToggleRow from "../../components/ui/ToggleRow";

interface Props {
  settings: Settings;
  onUpdate: (patch: Partial<Settings>) => void;
}

const DURATIONS = [
  { label: "10s", value: 10 },
  { label: "15s", value: 15 },
  { label: "30s", value: 30 },
  { label: "1m", value: 60 },
  { label: "5m", value: 300 },
];

const QuotesTab = ({ settings, onUpdate }: Props) => {
  return (
    <div className="space-y-6">
      <ToggleRow
        label="Show Quotes"
        description="Display an inspirational quote in the top-right corner."
        checked={settings.showQuotes}
        onChange={(v) => onUpdate({ showQuotes: v })}
      />

      <hr style={{ borderColor: "rgba(255,255,255,0.08)" }} />

      <div>
        <p
          className="text-sm font-medium mb-3"
          style={{ color: "var(--on-surface)" }}
        >
          Rotation Duration
        </p>
        <div className="flex gap-2 flex-wrap">
          {DURATIONS.map((d) => (
            <button
              key={d.value}
              onClick={() => onUpdate({ quoteDuration: d.value })}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50"
              style={
                settings.quoteDuration === d.value
                  ? { background: "var(--accent)", color: "#fff" }
                  : {
                      background: "var(--surface-2)",
                      color: "var(--on-surface-muted)",
                    }
              }
              disabled={!settings.showQuotes}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="glass-2 rounded-xl p-4"
        style={{
          borderLeft: "3px solid var(--accent)",
          opacity: !settings.showQuotes ? "0.5" : "1",
        }}
      >
        <p
          className="text-xs font-medium mb-1"
          style={{ color: "var(--accent)" }}
        >
          Preview
        </p>

        <p
          className="font-display text-sm italic"
          style={{ color: "var(--on-surface)" }}
        >
          "The best way to predict the future is to invent it."
        </p>
        <p
          className="text-xs mt-1"
          style={{ color: "var(--on-surface-muted)" }}
        >
          — Alan Kay
        </p>
      </div>
    </div>
  );
};

export default QuotesTab;
