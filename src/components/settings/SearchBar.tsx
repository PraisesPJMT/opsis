import type { FormEvent } from "react";
import type { SearchEngine } from "../../types";

import { Icon } from "@iconify/react";
import { useState, useRef, useEffect } from "react";

interface Props {
  engines: SearchEngine[];
  activeEngineId: string;
  onEngineChange: (id: string) => void;
}

const SearchBar = ({ engines, activeEngineId, onEngineChange }: Props) => {
  const [query, setQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const activeEngine =
    engines.find((e) => e.id === activeEngineId) ?? engines[0];

  // ✅ Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        inputRef.current?.blur();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  if (!activeEngine) {
    return (
      <div className="glass rounded-2xl flex items-center px-4 py-3 opacity-50 cursor-not-allowed">
        <span className="text-sm" style={{ color: "var(--on-surface-muted)" }}>
          No search engines configured.
        </span>
      </div>
    );
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query.trim()) return;

    window.location.href = activeEngine.url + encodeURIComponent(query.trim());
  };

  return (
    <div ref={wrapperRef} className="relative">
      <form
        onSubmit={handleSubmit}
        className="glass rounded-2xl flex items-center gap-2 px-4 py-3 shadow-lg transition-all duration-300 focus-within:shadow-xl"
        style={{ boxShadow: "0 0 0 0 var(--accent)" }}
      >
        {/* Engine selector */}
        <div className="relative shrink-0">
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            aria-label="Select search engine"
            onClick={() => setDropdownOpen((o) => !o)}
            className="flex items-center gap-1.5 rounded-lg px-2 py-1 transition-all duration-200 hover:bg-black/5 dark:hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          >
            <Icon icon={activeEngine.icon} className="w-4 h-4" />

            <Icon
              icon="garden:chevron-down-fill-16"
              className={`w-3 h-3 transition-transform duration-200 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
              style={{ color: "var(--on-surface-muted)" }}
            />
          </button>

          {dropdownOpen && (
            <div
              role="listbox"
              className="absolute top-full left-0 mt-2 glass rounded-xl shadow-xl overflow-hidden z-50 min-w-36 animate-scale-in"
            >
              {engines.map((engine) => (
                <button
                  key={engine.id}
                  role="option"
                  aria-selected={engine.id === activeEngineId}
                  type="button"
                  onClick={() => {
                    onEngineChange(engine.id);
                    setDropdownOpen(false);
                    inputRef.current?.focus();
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm transition-all duration-150 hover:bg-black/5 dark:hover:bg-white/10 ${
                    engine.id === activeEngineId ? "font-medium" : ""
                  }`}
                  style={{
                    color:
                      engine.id === activeEngineId
                        ? "var(--accent)"
                        : "var(--on-surface)",
                  }}
                >
                  <Icon icon={engine.icon} className="w-4 h-4" />
                  {engine.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-current opacity-10 shrink-0" />

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search with ${activeEngine.name}…`}
          className="flex-1 bg-transparent outline-none text-base placeholder:opacity-40 font-body"
          style={{ color: "var(--on-surface)" }}
        />

        {/* Search button */}
        <button
          type="submit"
          aria-label="Search"
          className="shrink-0 rounded-lg p-1.5 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-(--accent)"
          style={{ color: "var(--accent)" }}
        >
          <Icon icon="icon-park-twotone:search" className="w-6 h-6" />
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
