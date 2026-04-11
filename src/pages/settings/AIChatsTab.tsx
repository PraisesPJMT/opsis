import type { Settings, AIChat } from "../../types";

import { Icon } from "@iconify/react";

import ToggleRow from "../../components/ui/ToggleRow";

interface Props {
  settings: Settings;
  onUpdate: (patch: Partial<Settings>) => void;
}

const AIChatsTab = ({ settings, onUpdate }: Props) => {
  const toggle = (id: string) => {
    const updated = settings.aiChats.map((c) =>
      c.id === id ? { ...c, enabled: !c.enabled } : c,
    );
    onUpdate({ aiChats: updated });
  };

  return (
    <div className="space-y-6">
      <ToggleRow
        label="Show AI Chats"
        description="Display AI chat shortcuts on the new tab page."
        checked={settings.showAIChats}
        onChange={(v) => onUpdate({ showAIChats: v })}
      />

      <hr style={{ borderColor: "rgba(255,255,255,0.08)" }} />

      <div className="space-y-4">
        <p className="text-sm" style={{ color: "var(--on-surface-muted)" }}>
          Choose which AI assistants appear in the top-left shortcuts.
        </p>

        <div className="space-y-2">
          {settings.aiChats.map((chat) => (
            <ChatRow
              key={chat.id}
              chat={chat}
              onToggle={() => toggle(chat.id)}
              disable={!settings.showAIChats}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
export default AIChatsTab;

const ChatRow = ({
  chat,
  onToggle,
  disable,
}: {
  chat: AIChat;
  onToggle: () => void;
  disable: boolean;
}) => {
  return (
    <div
      className="flex items-center gap-3 glass-2 rounded-xl px-3 py-2.5 transition-all duration-150"
      style={{
        opacity: disable ? "0.5" : "1",
      }}
    >
      <div
        className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
        style={{
          background: chat.color + "22",
        }}
      >
        <Icon icon={chat.icon} className="w-5 h-5 object-contain rounded-sm" />
        {/*<img
          src={chat.icon}
          alt={chat.name}
          className="w-5 h-5 object-contain rounded-sm"
          onError={(e) => {
            const t = e.target as HTMLImageElement;
            t.style.display = "none";
            const s = document.createElement("span");
            s.textContent = chat.name[0];
            s.style.color = chat.color;
            s.style.fontWeight = "700";
            s.style.fontSize = "12px";
            t.parentElement?.appendChild(s);
          }}
        />*/}
      </div>
      <div className="flex-1 min-w-0">
        <p
          className="text-sm font-medium truncate"
          style={{ color: "var(--on-surface)" }}
        >
          {chat.name}
        </p>
        <p
          className="text-xs truncate"
          style={{ color: "var(--on-surface-muted)" }}
        >
          {chat.url}
        </p>
      </div>
      <button
        role="switch"
        aria-checked={chat.enabled}
        onClick={onToggle}
        className="relative w-10 h-5 rounded-full transition-all duration-300 shrink-0 disabled:cursor-not-allowed"
        style={{
          background: chat.enabled ? "var(--accent)" : "var(--surface-2)",
        }}
        disabled={disable}
      >
        <span
          className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-300"
          style={{
            transform: chat.enabled ? "translateX(20px)" : "translateX(0)",
          }}
        />
      </button>
    </div>
  );
};
