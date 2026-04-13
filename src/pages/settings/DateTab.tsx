import type { Settings } from "../../types";

import { Icon } from "@iconify/react";
import { formatDate } from "../../utils/helpers";
import {
  DATE_STYLES,
  MAX_DATE_SIZE,
  MIN_DATE_SIZE,
} from "../../utils/defaults";

import ToggleRow from "../../components/ui/ToggleRow";

interface Props {
  settings: Settings;
  onUpdate: (patch: Partial<Settings>) => void;
}

const DateTab = ({ settings, onUpdate }: Props) => {
  return (
    <div className="space-y-6">
      {/* Show/hide date */}
      <ToggleRow
        label="Show Date"
        description="Display the date on the new tab page."
        checked={settings.showDate}
        onChange={(v) => onUpdate({ showDate: v })}
      />

      <hr style={{ borderColor: "rgba(255,255,255,0.08)" }} />

      <div>
        <p
          className="text-sm font-medium mb-3"
          style={{ color: "var(--on-surface)" }}
        >
          Date Style
        </p>

        <div className="grid grid-cols-2 gap-3">
          {DATE_STYLES.map((style) => (
            <button
              key={style.id}
              onClick={() => onUpdate({ dateStyle: style.id })}
              className={`flex-1 py-3 rounded-xl text-sm font-medium capitalize transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50`}
              style={
                settings.dateStyle === style.id
                  ? { background: "var(--accent)", color: "#fff" }
                  : {
                      background: "var(--surface-2)",
                      color: "var(--on-surface-muted)",
                    }
              }
              disabled={!settings.showDate}
            >
              {formatDate({ style: style.id, now: new Date() })}
            </button>
          ))}
        </div>
      </div>

      <hr style={{ borderColor: "rgba(255,255,255,0.08)" }} />

      <div>
        <p
          className="text-sm font-medium mb-3"
          style={{ color: "var(--on-surface)" }}
        >
          Date Size
        </p>

        <div className="grid grid-cols-[1fr_30px_1fr] gap-3">
          {/* Decrease */}
          <button
            onClick={() =>
              onUpdate({
                dateSize: Math.max(MIN_DATE_SIZE, settings.dateSize - 2),
              })
            }
            className="flex-1 flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-sm text-on-surface-muted font-medium bg-surface-2 capitalize hover:bg-accent hover:text-white transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!settings.showDate || settings.dateSize <= MIN_DATE_SIZE}
          >
            <Icon icon="fluent-emoji-high-contrast:minus" className="w-3 h-3" />
            Minus (-2)
          </button>

          {/* Value */}
          <p className="font-black my-auto text-center">{settings.dateSize}</p>

          {/* Increase */}
          <button
            onClick={() =>
              onUpdate({
                dateSize: Math.min(MAX_DATE_SIZE, settings.dateSize + 2),
              })
            }
            className="flex-1 flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-sm text-on-surface-muted font-medium bg-surface-2 capitalize hover:bg-accent hover:text-white transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!settings.showDate || settings.dateSize >= MAX_DATE_SIZE}
          >
            <Icon icon="fluent-emoji-high-contrast:plus" className="w-3 h-3" />
            Add (+2)
          </button>
        </div>
      </div>
    </div>
  );
};

export default DateTab;
