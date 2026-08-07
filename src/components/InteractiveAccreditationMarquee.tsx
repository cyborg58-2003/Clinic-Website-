import React, { useRef, useEffect, useState } from "react";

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
  const velocityRef = useRef(-35); // default base auto-scroll speed (-35px/s)
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startPosRef = useRef(0);
  const lastXRef = useRef(0);
  const dragVelocityRef = useRef(0);

  const [isGrabbing, setIsGrabbing] = useState(false);

  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const update = (now: number) => {
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isDraggingRef.current) {
        // Smoothly decay drag momentum back to default auto-scroll speed
        velocityRef.current += (-35 - velocityRef.current) * (1 - Math.exp(-5 * delta));
        positionRef.current += velocityRef.current * delta;
      }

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

  // Mouse Drag to Slide Left/Right
  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    setIsGrabbing(true);
    startXRef.current = e.clientX;
    startPosRef.current = positionRef.current;
    lastXRef.current = e.clientX;
    dragVelocityRef.current = 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - startXRef.current;
    const instantaneousDx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;

    // Slide logos directly with mouse cursor position
    positionRef.current = startPosRef.current + dx;
    dragVelocityRef.current = instantaneousDx * 45; // drag momentum
  };

  const handleMouseUpOrLeave = () => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      setIsGrabbing(false);
      // Transfer drag release momentum for smooth inertia decay
      if (Math.abs(dragVelocityRef.current) > 20) {
        velocityRef.current = Math.max(-650, Math.min(650, dragVelocityRef.current));
      }
    }
  };

  // Touch Drag for Mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    isDraggingRef.current = true;
    setIsGrabbing(true);
    startXRef.current = e.touches[0].clientX;
    startPosRef.current = positionRef.current;
    lastXRef.current = e.touches[0].clientX;
    dragVelocityRef.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current) return;
    const clientX = e.touches[0].clientX;
    const dx = clientX - startXRef.current;
    const instantaneousDx = clientX - lastXRef.current;
    lastXRef.current = clientX;

    positionRef.current = startPosRef.current + dx;
    dragVelocityRef.current = instantaneousDx * 45;
  };

  const handleTouchEnd = () => {
    handleMouseUpOrLeave();
  };

  // Duplicate list internally so scrolling is 100% continuous and seamless
  const doubleLogos = [...logos, ...logos];

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUpOrLeave}
      onMouseLeave={handleMouseUpOrLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`w-full overflow-hidden select-none py-6 relative touch-pan-x ${
        isGrabbing ? "cursor-grabbing" : "cursor-grab"
      }`}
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
              className="h-28 md:h-36 w-auto object-contain max-h-[140px] pointer-events-none select-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
