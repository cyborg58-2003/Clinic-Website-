import { useState, useEffect, useRef } from "react";
import { C } from "../lib/constants";

export function RoseIcon({ size = 20, color = C.rose }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2c2 2 3 4 3 6 0 2.5-1.5 4-3 4s-3-1.5-3-4c0-2 1-4 3-6z" fill={color} />
      <path
        d="M4 10c2-1 4-1 5.5 0 1.5 1.2 1.8 3.2 1 5-1 2-3 3-5 2.5-2-.5-3-2.5-2.5-4.5.3-1.3 1-2.4 1-3z"
        fill={color}
        opacity="0.85"
      />
      <path
        d="M20 10c-2-1-4-1-5.5 0-1.5 1.2-1.8 3.2-1 5 1 2 3 3 5 2.5 2-.5 3-2.5 2.5-4.5-.3-1.3-1-2.4-1-3z"
        fill={color}
        opacity="0.85"
      />
      <path d="M12 12c1 3 1 6 0 10-1-4-1-7 0-10z" fill={color} opacity="0.7" />
    </svg>
  );
}

export function GoogleG({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <path
        fill="#4285F4"
        d="M45 24c0-1.5-.1-2.9-.4-4.3H24v8.2h11.8c-.5 2.7-2 5-4.3 6.5v5.4h6.9C42.5 36.1 45 30.6 45 24z"
      />
      <path
        fill="#34A853"
        d="M24 46c5.8 0 10.7-1.9 14.3-5.2l-6.9-5.4c-2 1.4-4.5 2.2-7.4 2.2-5.7 0-10.5-3.8-12.2-9H4.6v5.6C8.2 41.5 15.5 46 24 46z"
      />
      <path
        fill="#FBBC05"
        d="M11.8 28.6c-.4-1.3-.7-2.7-.7-4.1s.2-2.8.7-4.1V14.8H4.6C3.1 17.6 2.2 20.7 2.2 24s.9 6.4 2.4 9.2l7.2-4.6z"
      />
      <path
        fill="#EA4335"
        d="M24 10.5c3.2 0 6 1.1 8.3 3.2l6.2-6.2C34.7 4 29.8 2 24 2 15.5 2 8.2 6.5 4.6 14.8l7.2 5.6C13.5 14.3 18.3 10.5 24 10.5z"
      />
    </svg>
  );
}

export function AnimatedNumber({
  target,
  suffix = "",
  decimals = 0,
  duration = 1500,
  style,
  className,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
  style?: React.CSSProperties;
  className?: string;
}) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf: number;
    let started = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          io.disconnect();
          const startTime = performance.now();
          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(eased * target);
            if (progress < 1) {
              raf = requestAnimationFrame(tick);
            }
          };
          raf = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  return (
    <span ref={ref} style={style} className={className}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}
