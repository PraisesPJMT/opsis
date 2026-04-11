import type { Settings, SearchEngine } from "../../types";

import { useState } from "react";
import { Icon } from "@iconify/react";

interface Props {
  settings: Settings;
  onUpdate: (patch: Partial<Settings>) => void;
}

const SearchTab = ({ settings, onUpdate }: Props) => {
  const [newName, setNewName] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [error, setError] = useState("");

  const addEngine = () => {
    if (!newName.trim() || !newUrl.trim()) {
      setError("Name and URL are required.");
      return;
    }
    if (!newUrl.trim().endsWith("=") && !newUrl.trim().endsWith("{query}")) {
      setError(
        'URL must end with the query parameter (e.g. https://example.com/search?q=) or a {query} placeholder.',
      );
      return;
    }
    let hostname: string;
    try {
      hostname = new URL(newUrl.trim()).hostname;
    } catch {
      setError("Please enter a valid URL (e.g. https://example.com/search?q=).");
      return;
    }
    const engine: SearchEngine = {
      id: Date.now().toString(),
      name: newName.trim(),
      url: newUrl.trim(),
      icon: `https://www.google.com/s2/favicons?domain=${hostname}`,
    };
    onUpdate({ searchEngines: [...settings.searchEngines, engine] });
    setNewName("");
    setNewUrl("");
    setError("");
  };

  const isLastEngine = settings.searchEngines.length <= 1;

  const removeEngine = (id: string) => {
    if (isLastEngine) return;
    const engines = settings.searchEngines.filter((e) => e.id !== id);
    onUpdate({
      searchEngines: engines,
      searchEngineId:
        settings.searchEngineId === id
          ? (engines[0]?.id ?? settings.searchEngineId)
          : settings.searchEngineId,
    });
  };

  return (
    <div className="space-y-6">
      <p className="text-sm" style={{ color: "var(--on-surface-muted)" }}>
        Select your default search engine. Click an engine below to set it as
        default.
      </p>

      <div className="space-y-2">
        {settings.searchEngines.map((engine) => (
          <div
            key={engine.id}
            className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-150 cursor-pointer ${
              settings.searchEngineId === engine.id
                ? "ring-1"
                : "glass-2 hover:bg-black/5 dark:hover:bg-white/5"
            }`}
            style={
              settings.searchEngineId === engine.id
                ? {
                    background: "var(--surface)",
                    // ringColor: "var(--accent)",
                    boxShadow: "0 0 0 1.5px var(--accent)",
                  }
                : {}
            }
            onClick={() => onUpdate({ searchEngineId: engine.id })}
          >
            <Icon
              icon={engine.icon}
              className="w-5 h-5 rounded-sm object-contain shrink-0"
            />
            {/*<img
              src={engine.icon}
              alt={engine.name}
              className="w-5 h-5 rounded-sm object-contain shrink-0"
              onError={(e) =>
                ((e.target as HTMLImageElement).style.display = "none")
              }
            />*/}
            <div className="flex-1 min-w-0">
              <p
                className="text-sm font-medium truncate"
                style={{ color: "var(--on-surface)" }}
              >
                {engine.name}
              </p>
              <p
                className="text-xs truncate"
                style={{ color: "var(--on-surface-muted)" }}
              >
                {engine.url}
              </p>
            </div>
            {settings.searchEngineId === engine.id && (
              <Icon
                icon="mingcute:check-2-line"
                className="w-5 h-5"
                style={{ color: "var(--accent)", flexShrink: 0 }}
              />
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeEngine(engine.id);
              }}
              disabled={isLastEngine}
              className="p-1 rounded-lg opacity-0 hover:opacity-100 transition-opacity group-hover:opacity-100 disabled:pointer-events-none disabled:opacity-20"
              style={{ color: "var(--on-surface-muted)" }}
              title={isLastEngine ? "Cannot remove the last engine" : "Remove"}
            >
              <Icon
                icon="material-symbols:delete-outline"
                className="w-5 h-5"
              />
            </button>
          </div>
        ))}
      </div>

      {/* Add custom engine */}
      <div className="glass-2 rounded-xl p-4 space-y-3">
        <p
          className="text-sm font-medium"
          style={{ color: "var(--on-surface)" }}
        >
          Add Custom Engine
        </p>
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Name (e.g. Brave)"
          className="w-full glass rounded-lg px-3 py-2 text-sm outline-none"
          style={{ color: "var(--on-surface)" }}
        />
        <input
          value={newUrl}
          onChange={(e) => setNewUrl(e.target.value)}
          placeholder="Search URL (e.g. https://search.brave.com/search?q=)"
          className="w-full glass rounded-lg px-3 py-2 text-sm outline-none"
          style={{ color: "var(--on-surface)" }}
        />
        {error && <p className="text-xs text-rose-400">{error}</p>}
        <button
          onClick={addEngine}
          className="btn-accent flex items-center gap-1.5"
        >
          <Icon icon="fluent-emoji-high-contrast:plus" className="w-3 h-3" />
          Add Engine
        </button>
      </div>
    </div>
  );
};

export default SearchTab;
