import { useEffect, useState } from 'react';

export function Preloader() {
  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'splitting' | 'done'>('loading');

  useEffect(() => {
    let pageLoaded = document.readyState === 'complete';
    const onLoad = () => {
      pageLoaded = true;
    };
    if (!pageLoaded) {
      window.addEventListener('load', onLoad, { once: true });
    }

    const start = performance.now();
    const minDuration = 1200;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / minDuration);
      const eased = 1 - Math.pow(1 - ratio, 2.6);

      // Hold around 92-97% until the browser reports full load, then hit 100%
      const target = pageLoaded
        ? Math.round(eased * 100)
        : Math.min(96, Math.round(eased * 96));

      setPercent((prev) => (target > prev ? target : prev));

      if (ratio < 1 || !pageLoaded) {
        raf = requestAnimationFrame(tick);
      } else {
        setPercent(100);
        setTimeout(() => setPhase('splitting'), 160);
        setTimeout(() => setPhase('done'), 740);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  if (phase === 'done') return null;

  const isSplitting = phase === 'splitting';

  return (
    <div
      onClick={() => setPhase('done')}
      role="presentation"
      className="fixed inset-0 z-50 cursor-pointer overflow-hidden"
    >
      {/* Top & bottom split curtains */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-[#141416] transition-transform duration-550 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isSplitting ? '-translate-y-full' : 'translate-y-0'
        }`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-[#141416] transition-transform duration-550 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isSplitting ? 'translate-y-full' : 'translate-y-0'
        }`}
      />

      {/* Centered percentage counter */}
      <div
        className={`relative z-10 flex h-full w-full items-center justify-center transition-all duration-350 ${
          isSplitting ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div className="font-mono text-[clamp(3rem,12vw,6.5rem)] leading-none font-bold tracking-tighter text-zinc-100 tabular-nums">
          {percent}
          <span className="text-[#fd551d]">%</span>
        </div>
      </div>
    </div>
  );
}
