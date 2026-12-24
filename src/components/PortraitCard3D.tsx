import { useState, type MouseEvent, type TouchEvent } from 'react';

/*
  From Uiverse.io by Cornerstone-04 - https://uiverse.io/Cornerstone-04/moody-treefrog-55
  MIT License, Copyright (c) Cornerstone-04 (Cornerstone Ephraim)
*/
interface PortraitCard3DProps {
  label?: string;
}

export function PortraitCard3D({ label = 'Muneer Shaik' }: PortraitCard3DProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });
  const [tappedBw, setTappedBw] = useState(false);

  const updateTiltFromPoint = (
    clientX: number,
    clientY: number,
    rect: DOMRect,
  ) => {
    const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    const ry = (x - 0.5) * 24;
    const rx = (0.5 - y) * 24;
    setTilt({ rx, ry, active: true });
  };

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    updateTiltFromPoint(
      e.clientX,
      e.clientY,
      e.currentTarget.getBoundingClientRect(),
    );
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, active: false });
  };

  const handleTouchMove = (e: TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    updateTiltFromPoint(
      touch.clientX,
      touch.clientY,
      e.currentTarget.getBoundingClientRect(),
    );
  };

  const handleTouchEnd = () => {
    setTilt({ rx: 0, ry: 0, active: false });
  };

  const showBw = tilt.active || tappedBw;

  return (
    <div className="uiverse-cards inline-block">
      <figure
        onClick={() => setTappedBw((prev) => !prev)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          transform: tilt.active
            ? `translateZ(14px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.03)`
            : tappedBw
              ? 'translateZ(8px) rotateX(4deg) rotateY(-4deg) scale(1.01)'
              : 'translateZ(0px) rotateX(0deg) rotateY(0deg) scale(1)',
        }}
        className="uiverse-card group m-0 cursor-pointer select-none"
      >
        <img
          src="./images/muneer_passport-blackandwhite.jpeg"
          alt="Muneer Shaik"
          className={`h-full w-full object-cover object-top transition-opacity duration-500 ${
            showBw ? 'opacity-0' : 'opacity-100'
          }`}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <img
          src="./images/muneer_passport.jpeg"
          alt="Muneer Shaik Color"
          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
            showBw ? 'opacity-100' : 'opacity-0'
          }`}
          loading="eager"
          decoding="async"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <figcaption
          style={{
            transform: tilt.active ? 'translateZ(42px)' : 'translateZ(0px)',
          }}
          className="uiverse-card-title"
        >
          {label}
        </figcaption>
      </figure>
    </div>
  );
}
