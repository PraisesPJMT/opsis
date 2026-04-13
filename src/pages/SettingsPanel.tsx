import type { Settings, SettingsTab } from "../types";

import { useState } from "react";
import { Icon } from "@iconify/react";

import DateTab from "./settings/DateTab";
import ClockTab from "./settings/ClockTab";
import SearchTab from "./settings/SearchTab";
import QuotesTab from "./settings/QuotesTab";
import AIChatsTab from "./settings/AIChatsTab";
import BookmarksTab from "./settings/BookmarksTab";
import AppearanceTab from "./settings/AppearanceTab";

interface Props {
  settings: Settings;
  onUpdate: (patch: Partial<Settings>) => void;
  onClose: () => void;
}

const TABS: { id: SettingsTab; label: string; icon: string }[] = [
  {
    id: "appearance",
    label: "Appearance",
    icon: "icon-park-outline:data-screen",
  },
  { id: "search", label: "Search", icon: "icon-park-twotone:search" },
  { id: "clock", label: "Clock", icon: "svg-spinners:clock" },
  { id: "date", label: "Date", icon: "stash:data-date-solid" },
  { id: "aichats", label: "AI Chats", icon: "hugeicons:ai-network" },
  { id: "bookmarks", label: "Bookmarks", icon: "ri:bookmark-3-line" },
  { id: "quotes", label: "Quotes", icon: "f7:quote-bubble" },
];

const SettingsPanel = ({ settings, onUpdate, onClose }: Props) => {
  const [activeTab, setActiveTab] = useState<SettingsTab>("appearance");

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-xl flex animate-slide-in-right">
        <div className="glass m-3 rounded-2xl flex-1 flex overflow-hidden shadow-2xl">
          {/* Sidebar tabs */}
          <div
            className="w-40 shrink-0 flex flex-col py-4 gap-1"
            style={{ borderRight: "1px solid rgba(255,255,255,0.08)" }}
          >
            <p
              className="px-4 pb-3 text-xs text-center font-black tracking-widest uppercase"
              style={{ color: "var(--on-surface-muted)" }}
            >
              OPSIS
            </p>
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 mx-2 rounded-lg text-sm font-medium transition-all duration-150 text-left ${
                  activeTab === tab.id
                    ? "text-white"
                    : "hover:bg-black/5 dark:hover:bg-white/10"
                }`}
                style={
                  activeTab === tab.id
                    ? { background: "var(--accent)", color: "#fff" }
                    : { color: "var(--on-surface-muted)" }
                }
              >
                <Icon icon={tab.icon} className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-4"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
            >
              <h2
                className="font-display text-lg font-medium"
                style={{ color: "var(--on-surface)" }}
              >
                {TABS.find((t) => t.id === activeTab)?.label}
              </h2>
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 transition-all duration-200 hover:scale-105 hover:shadow-lg group hover:bg-black/10 dark:hover:bg-white/10"
                style={{ color: "var(--on-surface-muted)" }}
              >
                <Icon
                  icon="icon-park-solid:applet-closed"
                  className="w-5 h-5 transition-transform duration-500 group-hover:rotate-90"
                />
              </button>
            </div>

            {/* Tab content */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === "appearance" && (
                <AppearanceTab settings={settings} onUpdate={onUpdate} />
              )}
              {activeTab === "search" && (
                <SearchTab settings={settings} onUpdate={onUpdate} />
              )}
              {activeTab === "clock" && (
                <ClockTab settings={settings} onUpdate={onUpdate} />
              )}
              {activeTab === "date" && (
                <DateTab settings={settings} onUpdate={onUpdate} />
              )}
              {activeTab === "aichats" && (
                <AIChatsTab settings={settings} onUpdate={onUpdate} />
              )}
              {activeTab === "bookmarks" && (
                <BookmarksTab settings={settings} onUpdate={onUpdate} />
              )}
              {activeTab === "quotes" && (
                <QuotesTab settings={settings} onUpdate={onUpdate} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SettingsPanel;
