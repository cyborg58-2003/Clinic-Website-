import React, { useRef, useEffect } from "react";

export interface AccreditationLogo {
  name: string;
  title: string;
  src: string;
}

interface Props {
  logos: AccreditationLogo[];
}

export function InteractiveAccreditationMarquee({ logos }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const positionRef = useRef(0);
  const velocityRef = useRef(-40); // default speed: 40px/s to the left (-40)
  const targetVelocityRef = useRef(-40);
  const lastMoveTimeRef = useRef(0);
  const lastMouseXRef = useRef<number | null>(null);

  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const update = (now: number) => {
      const delta = Math.min((now - lastTime) / 1000, 0.05); // cap delta at 50ms to prevent huge jumps on tab switch
      lastTime = now;

      // When there is no mouse movement for 120ms, smoothly interpolate target velocity back to default -40px/s
      if (now - lastMoveTimeRef.current > 120) {
        targetVelocityRef.current = -40;
      }

      // Exponential LERP velocity towards targetVelocity (buttery smooth 60fps physics)
      const lerpSpeed = 9; // smoothing factor
      const lerpFactor = 1 - Math.exp(-lerpSpeed * delta);
      velocityRef.current += (targetVelocityRef.current - velocityRef.current) * lerpFactor;

      // Update position
      positionRef.current += velocityRef.current * delta;

      // Seamless infinite looping logic
      if (trackRef.current) {
        const halfWidth = trackRef.current.scrollWidth / 2;
        if (halfWidth > 0) {
          let pos = positionRef.current % halfWidth;
          if (pos > 0) pos -= halfWidth;
          positionRef.current = pos;
          trackRef.current.style.transform = `translate3d(${pos}px, 0, 0)`;
        }
      }

      animId = requestAnimationFrame(update);
    };

    animId = requestAnimationFrame(update);

    return () => cancelAnimationFrame(animId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const now = performance.now();
    let dx = e.movementX;

    // Fallback if movementX is 0 or unpopulated
    if (dx === 0 && lastMouseXRef.current !== null) {
      dx = e.clientX - lastMouseXRef.current;
    }
    lastMouseXRef.current = e.clientX;

    if (dx !== 0) {
      lastMoveTimeRef.current = now;
      // Add boost proportional to horizontal mouse speed
      const speedBoost = dx * 16;
      // If movementX > 0 (rightwards), increase velocity in right direction (+).
      // If movementX < 0 (leftwards), increase velocity in left direction (-).
      const newTarget = -40 + speedBoost;
      
      // Clamp max velocity between -750 and +750 px/s for pleasant control
      targetVelocityRef.current = Math.max(-750, Math.min(750, newTarget));
    }
  };

  const handleMouseLeave = () => {
    lastMouseXRef.current = null;
    targetVelocityRef.current = -40;
  };

  // Duplicate list internally so scrolling is 100% continuous and seamless
  const doubleLogos = [...logos, ...logos];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full overflow-hidden select-none cursor-grab active:cursor-grabbing py-6 relative touch-pan-x"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
      }}
    >
      <div
        ref={trackRef}
        className="flex items-center gap-12 md:gap-16 w-max will-change-transform"
      >
        {doubleLogos.map((logo, idx) => (
          <div
            key={idx}
            className="flex-shrink-0 flex items-center justify-center transition-transform duration-300 hover:scale-108"
            title={logo.title}
          >
            <img
              src={logo.src}
              alt={logo.name}
              draggable={false}
              loading="lazy"
              className="h-28 md:h-36 w-auto object-contain max-h-[140px] pointer-events-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
