export type Theme = "system" | "light" | "dark";

export type AccentColor =
  | "indigo"
  | "violet"
  | "rose"
  | "orange"
  | "amber"
  | "emerald"
  | "teal"
  | "sky"
  | "pink"
  | "slate";

export type ClockStyle = "digital" | "analog";

export type DateStyle =
  | "iso"
  | "full"
  | "short"
  | "weekday"
  | "timeDate"
  | "relative"
  | "compact"
  | "minimal";

export type SearchEngine = {
  id: string;
  name: string;
  url: string;
  icon: string;
};

export type AIChat = {
  id: string;
  name: string;
  url: string;
  icon: string;
  color: string;
  enabled: boolean;
};

export type Bookmark = {
  id: string;
  title: string;
  url: string;
  favicon: string;
};

export type Quote = {
  text: string;
  author: string;
};

export type Settings = {
  theme: Theme;
  accent: AccentColor;
  backgroundImage: string;
  showClock: boolean;
  clockStyle: ClockStyle;
  searchEngineId: string;
  searchEngines: SearchEngine[];
  aiChats: AIChat[];
  bookmarks: Bookmark[];
  showQuotes: boolean;
  quoteDuration: number; // seconds
  showDate: boolean;
  showBookmarks: boolean;
  showAICharts: boolean;
  dateStyle: DateStyle;
  dateSize: number; // pixels
};

export type SettingsTab =
  | "appearance"
  | "search"
  | "clock"
  | "date"
  | "aichats"
  | "bookmarks"
  | "quotes";
