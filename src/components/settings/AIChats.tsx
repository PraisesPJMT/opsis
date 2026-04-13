import type { AIChat } from "../../types";

import { useState } from "react";
import { Icon } from "@iconify/react";

interface Props {
  chats: AIChat[];
}

const AIChats = ({ chats }: Props) => {
  const visible = chats.filter((c) => c.enabled);
  if (!visible.length) return null;

  return (
    <div className="flex flex-col gap-2">
      {visible.map((chat, i) => (
        <ChatIcon key={chat.id} chat={chat} delay={i * 60} />
      ))}
    </div>
  );
};

export default AIChats;

function ChatIcon({ chat, delay }: { chat: AIChat; delay: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative flex items-center"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Tooltip */}
      {hovered && (
        <div
          className="absolute left-12 glass rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap animate-scale-in z-10"
          style={{ color: "var(--on-surface)" }}
        >
          {chat.name}
        </div>
      )}

      <a
        href={chat.url}
        target="_self"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="glass w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-lg group"
        style={{
          boxShadow: hovered ? `0 0 0 2px ${chat.color}40` : undefined,
        }}
        title={chat.name}
      >
        <Icon icon={chat.icon} className="w-5 h-5 rounded-sm object-contain" />
        {/*<img
          src={chat.icon}
          alt={chat.name}
          className="w-5 h-5 rounded-sm object-contain"
          onError={(e) => {
            const t = e.target as HTMLImageElement;
            t.style.display = "none";
            const span = document.createElement("span");
            span.textContent = chat.name[0];
            span.className = "text-xs font-bold";
            span.style.color = chat.color;
            t.parentElement?.appendChild(span);
          }}
        />*/}
      </a>
    </div>
  );
}
