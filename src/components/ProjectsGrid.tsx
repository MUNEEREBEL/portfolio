import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { RevealOnScroll } from './RevealOnScroll';

interface ProjectsGridProps {
  projects: ProjectItem[];
  isDark: boolean;
}

function PlayStoreLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.46-1.19V3.004c0-.463.175-.884.46-1.19z"
      />
      <path
        fill="#34A853"
        d="M17.228 8.565L13.793 12l3.435 3.435 3.88-2.203c.7-.398.7-1.466 0-1.864l-3.88-2.803z"
      />
      <path
        fill="#FBBC05"
        d="M17.228 15.435L13.793 12 3.61 22.186c.426.373 1.045.45 1.635.115l11.983-6.866z"
      />
      <path
        fill="#EA4335"
        d="M3.61 1.814L13.793 12l3.435-3.435L5.245 1.7c-.59-.336-1.209-.258-1.635.114z"
      />
    </svg>
  );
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
              <div className="order-2 flex flex-col justify-between p-5 sm:p-8 lg:order-1 lg:col-span-6">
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

                    <a
                      href={project.primaryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all hover:border-[#fd551d] hover:text-[#fd551d] ${
                        isDark
                          ? 'border-white/15 bg-white/[0.06] text-zinc-100'
                          : 'border-stone-300 bg-stone-50 text-stone-900'
                      }`}
                    >
                      {project.linkType === 'playstore' ? (
                        <PlayStoreLogo />
                      ) : (
                        <Github className="h-4 w-4" />
                      )}
                      <span>{project.primaryLabel}</span>
                      <ExternalLink className="h-3 w-3 opacity-60" />
                    </a>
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

              {/* Image Showcase Frame (Right) */}
              <div
                className={`order-1 flex items-center justify-center p-4 pb-0 sm:p-7 lg:order-2 lg:col-span-6 lg:pb-7 ${
                  isDark ? 'lg:border-l lg:border-white/[0.06]' : ''
                }`}
              >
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
              </div>
            </article>
          </RevealOnScroll>
        );
      })}
    </div>
  );
}
