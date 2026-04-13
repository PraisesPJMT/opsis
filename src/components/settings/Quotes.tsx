import { DEFAULT_QUOTES } from "../../utils/defaults";
import { useState, useEffect, useRef } from "react";

interface Props {
  duration: number; // seconds
}

const Quotes = ({ duration }: Props) => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const quotes = DEFAULT_QUOTES;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setVisible(false);
      fadeTimerRef.current = setTimeout(() => {
        fadeTimerRef.current = null;
        setIndex((i) => (i + 1) % quotes.length);
        setVisible(true);
      }, 400);
    }, duration * 1000);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (fadeTimerRef.current) {
        clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    };
  }, [index, duration, quotes.length]);

  const quote = quotes[index];

  return (
    <div
      className="text-right transition-all duration-400"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(-8px)",
        transition: "opacity 0.35s ease, transform 0.35s ease",
      }}
    >
      <p
        className="font-display text-2xl italic leading-relaxed"
        style={{ color: "var(--on-surface)", opacity: 0.8 }}
      >
        "{quote.text}"
      </p>
      <p
        className="font-body text-lg mt-1 tracking-wide"
        style={{ color: "var(--on-surface-muted)" }}
      >
        — {quote.author}
      </p>
    </div>
  );
};

export default Quotes;
