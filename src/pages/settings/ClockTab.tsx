import type { Settings, ClockStyle } from "../../types";

import ToggleRow from "../../components/ui/ToggleRow";


interface Props {
  settings: Settings;
  onUpdate: (patch: Partial<Settings>) => void;
}

const ClockTab = ({ settings, onUpdate }: Props) => {
  return (
    <div className="space-y-6">
      {/* Show/hide clock */}
      <ToggleRow
        label="Show Clock"
        description="Display a clock on the new tab page."
        checked={settings.showClock}
        onChange={(v) => onUpdate({ showClock: v })}
      />

      <hr style={{ borderColor: "rgba(255,255,255,0.08)" }} />

      <div>
        <p
          className="text-sm font-medium mb-3"
          style={{ color: "var(--on-surface)" }}
        >
          Clock Style
        </p>
        <div className="flex gap-3">
          {(["digital", "analog"] as ClockStyle[]).map((style) => (
            <button
              key={style}
              onClick={() => onUpdate({ clockStyle: style })}
              className={`flex-1 py-3 rounded-xl text-sm font-medium capitalize transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50`}
              style={
                settings.clockStyle === style
                  ? { background: "var(--accent)", color: "#fff" }
                  : {
                      background: "var(--surface-2)",
                      color: "var(--on-surface-muted)",
                    }
              }
              disabled={!settings.showClock}
            >
              {style}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClockTab;
