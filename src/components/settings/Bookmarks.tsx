import type { Bookmark } from "../../types";

import { useState } from "react";
import { Icon } from "@iconify/react";

interface Props {
  bookmarks: Bookmark[];
}

const Bookmarks = ({ bookmarks }: Props) => {
  if (!bookmarks.length) return null;

  return (
    <div className="flex gap-2 flex-wrap max-w-md">
      {bookmarks.map((bm, i) => (
        <BookmarkIcon key={bm.id} bookmark={bm} delay={i * 40} />
      ))}
    </div>
  );
};

export default Bookmarks;

const BookmarkIcon = ({
  bookmark,
  delay,
}: {
  bookmark: Bookmark;
  delay: number;
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative flex flex-col items-center"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Tooltip above */}
      {hovered && (
        <div
          className="absolute bottom-11 left-1/2 -translate-x-1/2 glass rounded-lg px-2 py-1 text-xs whitespace-nowrap animate-scale-in z-10"
          style={{ color: "var(--on-surface)" }}
        >
          {bookmark.title}
        </div>
      )}

      <a
        href={bookmark.url}
        target="_self"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="glass w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-md"
        title={bookmark.title}
      >
        <Icon
          icon={bookmark.favicon}
          className="w-5 h-5 object-contain rounded-sm"
        />
        {/*<img
          src={bookmark.favicon}
          alt={bookmark.title}
          className="w-5 h-5 object-contain rounded-sm"
          onError={(e) => {
            const t = e.target as HTMLImageElement;
            t.style.display = "none";
            const span = document.createElement("span");
            span.textContent = bookmark.title[0].toUpperCase();
            span.className = "text-xs font-bold";
            span.style.color = "var(--on-surface-muted)";
            t.parentElement?.appendChild(span);
          }}
        />*/}
      </a>
    </div>
  );
};
