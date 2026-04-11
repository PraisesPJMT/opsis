import type { DateStyle } from "../types";

export const formatDate = ({ style, now }: { style: DateStyle; now: Date }) => {
  const d = now;

  switch (style) {
    case "iso": {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    }

    case "full":
      return d.toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });

    case "short":
      return d.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "2-digit",
      });

    case "weekday":
      return d.toLocaleDateString(undefined, {
        weekday: "long",
      });

    case "compact":
      return d
        .toLocaleDateString(undefined, {
          weekday: "short",
          month: "short",
          day: "2-digit",
        })
        .replace(",", " ·");

    case "minimal":
      return d.toLocaleDateString(undefined, {
        day: "2-digit",
        month: "short",
      });

    case "timeDate":
      return d.toLocaleString(undefined, {
        weekday: "short",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });

    case "relative":
      return getRelativeDate({ date: d, now });

    default:
      return d.toLocaleDateString();
  }
};

export const getRelativeDate = ({ date, now }: { date: Date; now: Date }) => {
  const diff = now.getTime() - date.getTime();

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days === -1) return "Tomorrow";
  if (days < 0) return `In ${Math.abs(days)} days`;

  return date.toLocaleDateString();
};
