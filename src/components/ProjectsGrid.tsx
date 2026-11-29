import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Layers } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { RevealOnScroll } from './RevealOnScroll';

interface ProjectsGridProps {
  projects: ProjectItem[];
  isDark: boolean;
}

export function ProjectsGrid({ projects, isDark }: ProjectsGridProps) {
  const [focusedIdx, setFocusedIdx] = useState(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const updateFocus = () => {
      const center = window.innerHeight * 0.5;
      let bestIdx = 0;
      let bestDist = Infinity;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height * 0.5;
        const dist = Math.abs(elCenter - center);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setFocusedIdx(bestIdx);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateFocus);
    };

    updateFocus();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const mutedText = isDark ? 'text-zinc-300/80' : 'text-stone-600';
  const borderLine = isDark ? 'border-white/10' : 'border-stone-900/12';

  return (
    <div className="space-y-8">
      {projects.map((project, idx) => {
        const isFocused = focusedIdx === idx;
        return (
          <RevealOnScroll key={project.id} delayMs={idx * 90}>
            <article
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`grid overflow-hidden rounded-2xl transition-all duration-500 sm:rounded-3xl lg:grid-cols-12 ${
                isDark
                  ? `black-glass ${
                      isFocused
                        ? 'lg:scale-[1.01] lg:opacity-100'
                        : 'lg:scale-[0.98] lg:opacity-70'
                    }`
                  : 'border border-stone-900/10 bg-white/85 shadow-sm'
              }`}
            >
              {/* Project Details (Left) */}
              <div className="order-2 flex flex-col justify-between p-5 sm:p-8 lg:order-1 lg:col-span-7">
                <div>
                  <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-[clamp(1.4rem,2.4vw,2rem)] font-bold tracking-tight">
                        {project.title}
                      </h3>
                      <p className={`mt-1 text-sm font-medium ${mutedText}`}>
                        {project.subtitle}
                      </p>
                    </div>

                    {project.primaryUrl && (
                      <a
                        href={project.primaryUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#fd551d] px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
                      >
                        <span>{project.primaryLabel ?? 'Live Link'}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <p className={`mt-4 text-sm leading-relaxed ${mutedText}`}>
                    {project.summary}
                  </p>

                  <ul className={`mt-4 space-y-2 text-sm leading-relaxed ${mutedText}`}>
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5">
                        <span className="text-[#fd551d]">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`mt-6 border-t pt-4 ${borderLine}`}>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-full px-3 py-1 font-mono text-[11px] ${
                          isDark
                            ? 'border border-white/10 bg-white/[0.04] text-zinc-200'
                            : 'bg-stone-100 text-stone-700'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Showcase Stage */}
              <div
                className={`order-1 flex items-center justify-center p-5 pb-0 sm:p-8 lg:order-2 lg:col-span-5 lg:pb-8 ${
                  isDark ? 'lg:border-l lg:border-white/[0.06]' : ''
                }`}
              >
                {project.image ? (
                  <div
                    className={`inline-block overflow-hidden rounded-2xl border shadow-2xl ${
                      isDark
                        ? 'border-white/15 bg-[#0d0d10]'
                        : 'border-stone-200 bg-stone-100'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="block h-auto max-h-[340px] w-auto max-w-full transition-transform duration-500 hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div
                    className={`flex w-full flex-col justify-between rounded-2xl border p-6 ${
                      isDark
                        ? 'border-white/12 bg-white/[0.03]'
                        : 'border-stone-200 bg-stone-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Layers className="h-5 w-5 text-[#fd551d]" />
                      <span className="font-mono text-[10px] tracking-widest uppercase opacity-60">
                        Hardware &amp; IoT
                      </span>
                    </div>

                    <div className="my-6">
                      <div className="text-lg font-bold tracking-tight">
                        {project.title}
                      </div>
                      <div className={`mt-1 text-xs ${mutedText}`}>
                        {project.stack.slice(0, 4).join(' · ')}
                      </div>
                    </div>

                    {project.primaryUrl ? (
                      <a
                        href={project.primaryUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-xs text-[#fd551d] underline underline-offset-4"
                      >
                        {project.primaryUrl.replace('https://', '')}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className={`font-mono text-xs ${mutedText}`}>
                        Embedded &amp; IoT Prototype
                      </span>
                    )}
                  </div>
                )}
              </div>
            </article>
          </RevealOnScroll>
        );
      })}
    </div>
  );
}
