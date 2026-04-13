import type { DateStyle } from "../../types";

import { useState, useEffect } from "react";
import { formatDate } from "../../utils/helpers";

interface Props {
  size: number;
  style: DateStyle;
}

const DateWidget = ({ style, size }: Props) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <p
      className="font-body mt-2 tracking-wide"
      style={{
        color: "var(--on-surface-muted)",
        fontSize: `${size}px`,
      }}
    >
      {formatDate({ style, now })}
    </p>
  );
};

export default DateWidget;
