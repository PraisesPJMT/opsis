import type {
  Settings,
  SearchEngine,
  AIChat,
  Bookmark,
  Quote,
  DateStyle,
} from "../types";

export const DEFAULT_SEARCH_ENGINES: SearchEngine[] = [
  {
    id: "google",
    name: "Google",
    url: "https://www.google.com/search?q=",
    icon: "logos:google-icon",
  },
  {
    id: "bing",
    name: "Bing",
    url: "https://www.bing.com/search?q=",
    icon: "logos:bing",
  },
  {
    id: "duckduckgo",
    name: "DuckDuckGo",
    url: "https://duckduckgo.com/?q=",
    icon: "logos:duckduckgo",
  },
  {
    id: "youtube",
    name: "YouTube",
    url: "https://www.youtube.com/results?search_query=",
    icon: "logos:youtube-icon",
  },
  // {
  //   id: "github",
  //   name: "GitHub",
  //   url: "https://github.com/search?q=",
  //   icon: "https://github.com/favicon.ico",
  // },
  {
    id: "wikipedia",
    name: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Special:Search?search=",
    icon: "flat-color-icons:wikipedia",
  },
];

export const DEFAULT_AI_CHATS: AIChat[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    url: "https://chat.openai.com",
    icon: "hugeicons:chat-gpt",
    color: "#10a37f",
    enabled: true,
  },
  {
    id: "gemini",
    name: "Gemini",
    url: "https://gemini.google.com",
    icon: "ri:gemini-fill",
    color: "#4285f4",
    enabled: true,
  },
  {
    id: "copilot",
    name: "Copilot",
    url: "https://copilot.microsoft.com",
    icon: "mingcute:copilot-fill",
    color: "#0078d4",
    enabled: true,
  },
  {
    id: "claude",
    name: "Claude",
    url: "https://claude.ai",
    icon: "mingcute:claude-fill",
    color: "#cc785c",
    enabled: true,
  },
  {
    id: "perplexity",
    name: "Perplexity",
    url: "https://www.perplexity.ai",
    icon: "mingcute:perplexity-fill",
    color: "#20b8cd",
    enabled: false,
  },
  {
    id: "grok",
    name: "Grok",
    url: "https://x.ai",
    icon: "bxl:grok",
    color: "#1da1f2",
    enabled: false,
  },
];

export const DEFAULT_BOOKMARKS: Bookmark[] = [
  {
    id: "gmail",
    title: "Gmail",
    url: "https://mail.google.com",
    favicon: "logos:google-gmail",
  },
  {
    id: "gmail-drive",
    title: "Google Drive",
    url: "https://drive.google.com",
    favicon: "logos:google-drive",
  },
  {
    id: "gmail-meet",
    title: "Google Meet",
    url: "https://meet.google.com",
    favicon: "logos:google-meet",
  },
  {
    id: "proton-mail",
    title: "Proton Mail",
    url: "https://mail.proton.me",
    favicon: "simple-icons:protonmail",
  },
  {
    id: "proton-drive",
    title: "Proton Drive",
    url: "https://drive.proton.me",
    favicon: "simple-icons:protondrive",
  },
  {
    id: "github",
    title: "GitHub",
    url: "https://github.com",
    favicon: "ion:logo-github",
  },
  {
    id: "gitlab",
    title: "GitLab",
    url: "https://gitlab.com",
    favicon: "logos:gitlab-icon",
  },
  {
    id: "mdn",
    title: "MDN",
    url: "https://developer.mozilla.org",
    favicon: "logos:mdn",
  },
  {
    id: "figma",
    title: "Figma",
    url: "https://figma.com",
    favicon: "logos:figma",
  },
];

export const DEFAULT_QUOTES: Quote[] = [
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
  },
  {
    text: "Simplicity is the soul of efficiency.",
    author: "Austin Freeman",
  },
  {
    text: "Any sufficiently advanced technology is indistinguishable from magic.",
    author: "Arthur C. Clarke",
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
  },
  {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
  },
  {
    text: "The function of good software is to make the complex appear to be simple.",
    author: "Grady Booch",
  },
];

export const DATE_STYLES: {
  id: DateStyle;
  label: string;
  description?: string;
}[] = [
  {
    id: "iso",
    label: "ISO",
    description: "2026-04-11",
  },
  {
    id: "full",
    label: "Full",
    description: "Saturday, April 11, 2026",
  },
  {
    id: "short",
    label: "Short",
    description: "Apr 11, 2026",
  },
  {
    id: "weekday",
    label: "Weekday",
    description: "Saturday",
  },
  {
    id: "compact",
    label: "Compact",
    description: "Sat · Apr 11",
  },
  {
    id: "minimal",
    label: "Minimal",
    description: "11 Apr",
  },
  {
    id: "timeDate",
    label: "Time + Date",
    description: "Sat, Apr 11 14:32",
  },
  {
    id: "relative",
    label: "Relative",
    description: "Today / Yesterday / X days ago",
  },
];

export const DEFAULT_SETTINGS: Settings = {
  theme: "system",
  accent: "indigo",
  backgroundImage: "",
  showClock: true,
  showDate: true,
  showBookmarks: true,
  showAIChats: true,
  clockStyle: "digital",
  searchEngineId: "google",
  searchEngines: DEFAULT_SEARCH_ENGINES,
  aiChats: DEFAULT_AI_CHATS,
  bookmarks: DEFAULT_BOOKMARKS,
  showQuotes: true,
  quoteDuration: 15,
  dateStyle: "full",
  dateSize: 14,
};

const STORAGE_KEY = "opsis_settings";

export const MIN_DATE_SIZE = 10;
export const MAX_DATE_SIZE = 30;

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<Settings> & {
      showAICharts?: boolean;
    };
    // Backward-compat: migrate old `showAICharts` key to `showAIChats`
    if (parsed.showAICharts !== undefined && parsed.showAIChats === undefined) {
      parsed.showAIChats = parsed.showAICharts;
    }
    delete parsed.showAICharts;
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: Settings): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}
