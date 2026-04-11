import { useState } from "react";
import { Icon } from "@iconify/react";
import { useSettings } from "./hooks/useSettings";

import Date from "./components/settings/Date";
import Clock from "./components/settings/Clock";
import Quotes from "./components/settings/Quotes";
import AIChats from "./components/settings/AIChats";
import SearchBar from "./components/settings/SearchBar";
import Bookmarks from "./components/settings/Bookmarks";
import SettingsPanel from "./pages/SettingsPanel";

export default function App() {
  const { settings, update } = useSettings();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const bgStyle = settings.backgroundImage
    ? {
        backgroundImage: `url(${settings.backgroundImage})`,
      }
    : {};

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden">
      {/* Background */}
      {settings.backgroundImage && (
        <div className="bg-overlay" style={bgStyle} />
      )}

      {/* Ambient gradient orbs */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden
      >
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--accent)" }}
        />
        <div
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ background: "var(--accent-light)" }}
        />
      </div>

      {/* Main layout */}
      <div className="relative z-10 w-full h-full p-5 md:p-8 flex flex-col justify-between">
        {/* Top row */}
        <div className="flex items-start justify-between">
          {/* AI Chats – top left */}
          {settings.showAICharts && (
            <div className="animate-slide-in-left">
              <AIChats chats={settings.aiChats} />
            </div>
          )}

          {/* Quotes – top right */}
          {settings.showQuotes && (
            <div className="ml-auto animate-slide-in-right delay-100 max-w-xs lg:max-w-md">
              <Quotes duration={settings.quoteDuration} />
            </div>
          )}
        </div>

        {/* Center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center gap-6 w-full">
          {(settings.showClock || settings.showDate) && (
            <div className="animate-slide-up delay-150 flex flex-col items-center justify-center">
              {settings.showClock && <Clock style={settings.clockStyle} />}
              {settings.showDate && (
                <Date style={settings.dateStyle} size={settings.dateSize} />
              )}
            </div>
          )}

          <div className="animate-slide-up delay-200 w-full max-w-2xl px-4">
            <SearchBar
              engines={settings.searchEngines}
              activeEngineId={settings.searchEngineId}
              onEngineChange={(id) => update({ searchEngineId: id })}
            />
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex items-end justify-between">
          {/* Bookmarks – bottom left */}
          {settings.showBookmarks && (
            <div className="animate-slide-up delay-300">
              <Bookmarks bookmarks={settings.bookmarks} />
            </div>
          )}

          {/* Settings – bottom right */}
          <div className="ml-auto animate-slide-up delay-400">
            <button
              onClick={() => setSettingsOpen(true)}
              className="glass rounded-xl p-3 transition-all duration-200 hover:scale-105 hover:shadow-lg group"
              title="Settings"
              aria-label="Open settings"
            >
              <Icon
                icon="basil:settings-alt-solid"
                className="w-6 h-6 transition-transform duration-500 group-hover:rotate-90"
                style={{ color: "var(--on-surface-muted)" }}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Settings Panel */}
      {settingsOpen && (
        <SettingsPanel
          settings={settings}
          onUpdate={update}
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </div>
  );
}
