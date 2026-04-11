import type { Settings, Bookmark } from "../../types";

import { useState } from "react";
import { Icon } from "@iconify/react";

import ToggleRow from "../../components/ui/ToggleRow";

interface Props {
  settings: Settings;
  onUpdate: (patch: Partial<Settings>) => void;
}

const BookmarksTab = ({ settings, onUpdate }: Props) => {
  const [newTitle, setNewTitle] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [error, setError] = useState("");

  const addBookmark = () => {
    if (!newTitle.trim() || !newUrl.trim()) {
      setError("Title and URL are required.");
      return;
    }
    let url = newUrl.trim();
    if (!url.startsWith("http")) url = "https://" + url;

    let hostname = "";
    try {
      hostname = new URL(url).hostname;
    } catch {
      setError("Invalid URL.");
      return;
    }

    const bm: Bookmark = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      url,
      favicon: `https://www.google.com/s2/favicons?domain=${hostname}&sz=64`,
    };
    onUpdate({ bookmarks: [...settings.bookmarks, bm] });
    setNewTitle("");
    setNewUrl("");
    setError("");
  };

  const removeBookmark = (id: string) => {
    onUpdate({ bookmarks: settings.bookmarks.filter((b) => b.id !== id) });
  };

  return (
    <div className="space-y-5">
      <ToggleRow
        label="Show Bookmarks"
        description="Display bookmarks on the new tab page."
        checked={settings.showBookmarks}
        onChange={(v) => onUpdate({ showBookmarks: v })}
      />

      <hr style={{ borderColor: "rgba(255,255,255,0.08)" }} />

      <div className="space-y-5">
        <p className="text-sm" style={{ color: "var(--on-surface-muted)" }}>
          Manage your quick-access bookmarks shown at the bottom left.
        </p>

        <div className="space-y-2">
          {settings.bookmarks.map((bm) => (
            <div
              key={bm.id}
              className="flex items-center gap-3 glass-2 rounded-xl px-3 py-2 group"
              style={{
                opacity: !settings.showBookmarks ? "0.5" : "1",
              }}
            >
              <Icon
                icon="fa7-solid:grip-vertical"
                className="w-5 h-5"
                style={{ color: "var(--on-surface-muted)", opacity: 0.4 }}
              />
              <Icon
                icon={bm.favicon}
                className="w-5 h-5 rounded-sm object-contain shrink-0"
              />
              {/*<img
                  src={bm.favicon}
                  alt={bm.title}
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
                  {bm.title}
                </p>
                <p
                  className="text-xs truncate"
                  style={{ color: "var(--on-surface-muted)" }}
                >
                  {bm.url}
                </p>
              </div>
              <button
                onClick={() => removeBookmark(bm.id)}
                className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-150 hover:bg-rose-500/10 disabled:cursor-not-allowed"
                style={{ color: "var(--on-surface-muted)" }}
                disabled={!settings.showBookmarks}
              >
                <Icon
                  icon="material-symbols:delete-outline"
                  className="w-5 h-5"
                />
              </button>
            </div>
          ))}
        </div>

        {/* Add bookmark */}
        <div className="glass-2 rounded-xl p-4 space-y-3">
          <p
            className="text-sm font-medium"
            style={{ color: "var(--on-surface)" }}
          >
            Add Bookmark
          </p>
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Title"
            className="w-full glass rounded-lg px-3 py-2 text-sm outline-none disabled:cursor-not-allowed disabled:opacity-50"
            style={{ color: "var(--on-surface)" }}
            disabled={!settings.showBookmarks}
          />
          <input
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            placeholder="URL (e.g. https://example.com)"
            className="w-full glass rounded-lg px-3 py-2 text-sm outline-none disabled:cursor-not-allowed disabled:opacity-50"
            style={{ color: "var(--on-surface)" }}
            onKeyDown={(e) => e.key === "Enter" && addBookmark()}
            disabled={!settings.showBookmarks}
          />
          {error && <p className="text-xs text-rose-400">{error}</p>}
          <button
            onClick={addBookmark}
            className="btn-accent flex items-center gap-1.5 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!settings.showBookmarks}
          >
            <Icon icon="fluent-emoji-high-contrast:plus" className="w-3 h-3" />
            Add Bookmark
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookmarksTab;
