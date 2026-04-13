import type { ClockStyle } from "../../types";

import { useState, useEffect } from "react";

interface Props {
  style: ClockStyle;
}

const pad = (n: number) => {
  return String(n).padStart(2, "0");
};

const Clock = ({ style }: Props) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (style === "analog") {
    return <AnalogClock now={now} />;
  }
  return <DigitalClock now={now} />;
};

export default Clock;

const DigitalClock = ({ now }: { now: Date }) => {
  const h = pad(now.getHours());
  const m = pad(now.getMinutes());
  const s = pad(now.getSeconds());

  return (
    <div className="text-center select-none">
      <div
        className="font-mono text-6xl md:text-7xl font-medium tracking-tight leading-none flex items-end justify-center gap-1"
        style={{ color: "var(--on-surface)" }}
      >
        <span>{h}</span>

        <span
          className="animate-pulse"
          style={{
            color: "var(--accent)",
            textShadow: "0 0 8px var(--accent)",
            animationDuration: "1s",
          }}
        >
          :
        </span>

        <span>{m}</span>

        <span
          className="ml-2 text-xl md:text-2xl font-light opacity-70"
          style={{
            color: "var(--on-surface-muted)",
          }}
        >
          {s}
        </span>
      </div>
    </div>
  );
};

const AnalogClock = ({ now }: { now: Date }) => {
  const s = now.getSeconds();
  const m = now.getMinutes();
  const h = now.getHours() % 12;

  const secDeg = s * 6;
  const minDeg = m * 6 + s * 0.1;
  const hourDeg = h * 30 + m * 0.5;

  const size = 200;
  const padding = 20; // 🔥 prevents glow clipping

  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 6;

  return (
    <div className="flex flex-col items-center gap-2 select-none overflow-visible">
      <svg
        width={size}
        height={size}
        viewBox={`${-padding} ${-padding} ${size + padding * 2} ${size + padding * 2}`}
        style={{ overflow: "visible" }}
      >
        {/* ✨ Outer glow ring */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          opacity="0.5"
          style={{
            filter:
              "drop-shadow(0 0 4px var(--accent)) drop-shadow(0 0 10px var(--accent))",
          }}
        />

        {/* 🧊 Main face */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="var(--surface)"
          style={{
            filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.35))",
          }}
        />

        {/* subtle inner ring */}
        <circle
          cx={cx}
          cy={cy}
          r={r - 2}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
        />

        {/* 🕒 Hour hand */}
        <ClockHand
          deg={hourDeg}
          length={r * 0.5}
          cx={cx}
          cy={cy}
          color="var(--on-surface)"
          width={3.5}
        />

        {/* 🕒 Minute hand */}
        <ClockHand
          deg={minDeg}
          length={r * 0.7}
          cx={cx}
          cy={cy}
          color="var(--on-surface)"
          width={2}
        />

        {/* ⚡ Second hand (accent glow) */}
        <ClockHand
          deg={secDeg}
          length={r * 0.78}
          cx={cx}
          cy={cy}
          color="var(--accent)"
          width={1.5}
          tail={r * 0.2}
          glow
        />

        {/* 🎯 Center hub */}
        <circle
          cx={cx}
          cy={cy}
          r={4}
          fill="var(--bg)"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
};

const ClockHand = ({
  deg,
  length,
  cx,
  cy,
  color,
  width,
  tail = 0,
  glow = false,
}: {
  deg: number;
  length: number;
  cx: number;
  cy: number;
  color: string;
  width: number;
  tail?: number;
  glow?: boolean;
}) => {
  const angle = (deg * Math.PI) / 180;

  const x2 = cx + length * Math.sin(angle);
  const y2 = cy - length * Math.cos(angle);

  const xt = cx - tail * Math.sin(angle);
  const yt = cy + tail * Math.cos(angle);

  return (
    <line
      x1={xt}
      y1={yt}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      style={{
        transition: "all 0.4s cubic-bezier(0.4,2.08,0.55,0.44)",
        filter: glow
          ? "drop-shadow(0 0 6px var(--accent)) drop-shadow(0 0 12px var(--accent))"
          : undefined,
      }}
    />
  );
};
