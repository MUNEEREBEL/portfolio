import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import {
  Award,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Github,
  Linkedin,
  Phone,
} from 'lucide-react';
import {
  ABOUT_CLOSING,
  ABOUT_PARAGRAPHS,
  CORE_STACK,
  EXPERIENCES,
  INTERVIEW_QAS,
  PROFILE,
  PROJECTS,
} from './data/portfolio';
import { Preloader } from './components/Preloader';
import { PortraitCard3D } from './components/PortraitCard3D';
import { ProjectsGrid } from './components/ProjectsGrid';
import { RevealOnScroll } from './components/RevealOnScroll';
import { ResumeModal } from './components/ResumeModal';
import { TypingTitle } from './components/TypingTitle';

function WhatsAppLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.4 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.82 2.02.89 2.17.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.27.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
    </svg>
  );
}

function GmailLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path fill="#4285F4" d="M22 6.5V18a2 2 0 0 1-2 2h-2V9.8L22 6.5z" />
      <path fill="#34A853" d="M2 6.5V18a2 2 0 0 0 2 2h2V9.8L2 6.5z" />
      <path fill="#FBBC05" d="M22 6.5l-4 3.3V6l2.4-1.8A1 1 0 0 1 22 5v1.5z" />
      <path fill="#EA4335" d="M18 9.8L12 14.3 6 9.8V6l6 4.5L18 6v3.8z" />
      <path fill="#C5221F" d="M2 6.5L6 9.8V6L3.6 4.2A1 1 0 0 0 2 5v1.5z" />
    </svg>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [openExpId, setOpenExpId] = useState<string>(EXPERIENCES[0].id);
  const [openQaId, setOpenQaId] = useState<string>(INTERVIEW_QAS[0].id);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const projEl = document.getElementById('projects');
        if (projEl) {
          const rect = projEl.getBoundingClientRect();
          setIsDark(rect.top < window.innerHeight * 0.65);
        }
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleCopy = async (type: 'email' | 'phone', value: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedField(type);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const mutedText = isDark ? 'text-zinc-400' : 'text-stone-600';
  const subtleText = isDark ? 'text-zinc-500' : 'text-stone-500';
  const borderLine = isDark ? 'border-white/12' : 'border-stone-900/12';

  return (
    <div
      id="top"
      className={`relative min-h-screen overflow-x-hidden transition-colors duration-700 ${
        isDark ? 'bg-[#09090B] text-zinc-100' : 'bg-[#f8fafc] text-stone-950'
      }`}
    >
      {/* Uiverse Light Grid (visible initially, fades smoothly on scroll) */}
      <div
        className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ${
          isDark ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="uiverse-light-grid-wrapper">
          <div className="uiverse-light-grid-bg" />
        </div>
      </div>

      {/* Subtle architectural studio light for dark glass sections */}
      <div
        className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ${
          isDark ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(ellipse 80% 45% at 50% 10%, rgba(255, 255, 255, 0.055) 0%, transparent 70%)',
        }}
      />

      <Preloader />

      <main className="relative z-10 mx-auto max-w-6xl space-y-16 px-4 pt-8 pb-20 sm:space-y-24 sm:px-8 sm:pt-16 sm:pb-24">
        {/* HERO */}
        <section className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.18em] text-[#fd551d] uppercase">
              {PROFILE.role}
            </p>

            <TypingTitle text={PROFILE.shortHeadline} />

            <p className={`mt-5 text-[clamp(1rem,1.4vw,1.2rem)] font-medium ${mutedText}`}>
              {PROFILE.shortSubline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors hover:border-[#fd551d] hover:text-[#fd551d] ${borderLine}`}
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors hover:border-[#fd551d] hover:text-[#fd551d] ${borderLine}`}
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.courseraUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors hover:border-[#fd551d] hover:text-[#fd551d] ${borderLine}`}
              >
                <Award className="h-4 w-4" />
                <span>Coursera</span>
              </a>
            </div>
          </div>

          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#fd551d]/15 via-transparent to-transparent blur-2xl" />
              <PortraitCard3D label="Muneer Shaik" />
            </div>
          </div>
        </section>

        {/* ABOUT ME */}
        <RevealOnScroll>
          <section id="about" className={`scroll-mt-16 border-t pt-14 ${borderLine}`}>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="font-serif-editorial text-2xl italic text-[#fd551d]">
                  About Me
                </span>
                <h2 className="mt-2 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.03em]">
                  Turning ideas into real-world products.
                </h2>
              </div>

              <div className="space-y-4 lg:col-span-8">
                {ABOUT_PARAGRAPHS.map((paragraph) => (
                  <p
                    key={paragraph}
                    className={`text-[clamp(0.96rem,1.25vw,1.08rem)] leading-relaxed ${mutedText}`}
                  >
                    {paragraph}
                  </p>
                ))}

                <p className="pt-2 text-[clamp(1.1rem,1.6vw,1.35rem)] font-semibold tracking-tight">
                  {ABOUT_CLOSING}
                </p>

                <div className={`mt-8 border-t pt-6 ${borderLine}`}>
                  <div className="font-mono text-xs tracking-wider text-[#fd551d] uppercase">
                    Technologies &amp; Tools
                  </div>
                  <p className={`mt-3 text-sm leading-relaxed ${mutedText}`}>
                    {CORE_STACK.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </RevealOnScroll>

        {/* PROJECTS — Transitions page to Dark Black Glass when scrolled here */}
        <section id="projects" className={`scroll-mt-16 border-t pt-14 ${borderLine}`}>
          <div className="mb-10">
            <span className="font-mono text-xs tracking-[0.2em] text-[#fd551d] uppercase">
              Projects
            </span>
            <h2 className="mt-2 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.03em]">
              Things I’ve Built
            </h2>
          </div>

          <ProjectsGrid projects={PROJECTS} isDark={isDark} />
        </section>

        {/* EXPERIENCE */}
        <RevealOnScroll>
          <section id="experience" className={`scroll-mt-16 border-t pt-14 ${borderLine}`}>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="font-mono text-xs tracking-[0.2em] text-[#fd551d] uppercase">
                  Experience
                </span>
                <h2 className="mt-2 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.03em]">
                  Where I’ve Worked
                </h2>
              </div>

              <div className="lg:col-span-8">
                <div className={`divide-y border-y ${borderLine}`}>
                  {EXPERIENCES.map((exp) => {
                    const isOpen = openExpId === exp.id;
                    return (
                      <div key={exp.id} className="py-5">
                        <button
                          type="button"
                          onClick={() => setOpenExpId(isOpen ? '' : exp.id)}
                          className="flex w-full items-center justify-between gap-4 text-left"
                        >
                          <div>
                            <div className="flex flex-wrap items-baseline gap-3">
                              <span className="font-mono text-xs text-[#fd551d]">
                                {exp.period}
                              </span>
                              <h3 className="text-[clamp(1.1rem,2vw,1.4rem)] font-semibold tracking-tight">
                                {exp.role}
                              </h3>
                            </div>
                            <p className={`mt-0.5 text-sm ${mutedText}`}>
                              {exp.organization}
                            </p>
                          </div>

                          <ChevronDown
                            className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-[#fd551d]' : subtleText
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="mt-4 space-y-3">
                            <ul className={`space-y-1.5 text-sm leading-relaxed ${mutedText}`}>
                              {exp.highlights.map((h) => (
                                <li key={h} className="flex gap-2.5">
                                  <span className="text-[#fd551d]">•</span>
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>

                            {exp.linkUrl && (
                              <div>
                                <a
                                  href={exp.linkUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#fd551d] underline underline-offset-4"
                                >
                                  {exp.linkLabel}
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              </div>
                            )}

                            <p className={`font-mono text-[11px] uppercase ${subtleText}`}>
                              {exp.stack.join(' · ')}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </RevealOnScroll>

        {/* A LITTLE MORE ABOUT ME */}
        <RevealOnScroll>
          <section id="know-me" className={`scroll-mt-16 border-t pt-14 ${borderLine}`}>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="font-mono text-xs tracking-[0.2em] text-[#fd551d] uppercase">
                  A Little More About Me
                </span>
                <h2 className="mt-2 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.03em]">
                  Curious mind.{' '}
                  <span className="font-serif-editorial font-normal italic text-[#fd551d]">
                    Builder’s mindset.
                  </span>
                </h2>
                <p className={`mt-3 text-sm leading-relaxed ${mutedText}`}>
                  Questions I’d love to answer over a coffee or an interview.
                </p>
              </div>

              <div className={`divide-y border-y lg:col-span-8 ${borderLine}`}>
                {INTERVIEW_QAS.map((qa) => {
                  const isOpen = openQaId === qa.id;
                  return (
                    <div key={qa.id} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenQaId(isOpen ? '' : qa.id)}
                        className="flex w-full items-start justify-between gap-4 text-left"
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-xs text-[#fd551d]">
                            {qa.number}
                          </span>
                          <h3 className="text-[clamp(1.02rem,1.6vw,1.25rem)] font-semibold tracking-tight">
                            {qa.question}
                          </h3>
                        </div>
                        <span className={`font-mono text-base ${subtleText}`}>
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>

                      {isOpen && (
                        <div className={`mt-3 space-y-2 pl-7 text-sm leading-relaxed ${mutedText}`}>
                          {qa.answer.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </RevealOnScroll>

        {/* RESUME & CONTACT */}
        <RevealOnScroll>
          <section id="contact" className={`scroll-mt-16 border-t pt-14 ${borderLine}`}>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="font-mono text-xs tracking-[0.2em] text-[#fd551d] uppercase">
                  Contact &amp; Resume
                </span>
                <h2 className="mt-2 text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.08] font-bold tracking-[-0.03em]">
                  Let’s build something that matters.
                </h2>
                <p className={`mt-3 max-w-md text-sm leading-relaxed ${mutedText}`}>
                  I’m looking for opportunities to build, learn, contribute, and create things people can actually use.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-opacity hover:opacity-90"
                  >
                    <WhatsAppLogo />
                    WhatsApp Chat
                  </a>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold transition-colors hover:border-[#fd551d] ${
                      isDark
                        ? 'border-white/15 bg-white/10 text-zinc-100'
                        : 'border-stone-300 bg-white text-stone-900'
                    }`}
                  >
                    <GmailLogo />
                    Send Mail
                  </a>
                </div>

                <div className="mt-6 space-y-2.5 text-sm">
                  <div className="flex items-center gap-3">
                    <GmailLogo />
                    <span className="break-all">{PROFILE.email}</span>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', PROFILE.email)}
                      className={`rounded-md border p-1 ${borderLine}`}
                      title="Copy email"
                    >
                      {copiedField === 'email' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#25D366]" />
                    <span>{PROFILE.phone}</span>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', PROFILE.phone)}
                      className={`rounded-md border p-1 ${borderLine}`}
                      title="Copy phone"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between lg:col-span-6">
                <div
                  className={`group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 sm:rounded-3xl sm:p-8 ${
                    isDark
                      ? 'black-glass'
                      : 'border border-stone-900/10 bg-white/85 shadow-sm'
                  }`}
                >
                  <div className="grid gap-6 sm:grid-cols-12 sm:items-center">
                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      aria-label="Preview Resume"
                      className={`relative mx-auto flex h-44 w-32 shrink-0 flex-col justify-between overflow-hidden rounded-xl border p-3 text-left transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-2deg] sm:col-span-4 sm:mx-0 ${
                        isDark
                          ? 'border-white/15 bg-zinc-900/90 text-zinc-200'
                          : 'border-stone-300 bg-stone-50 text-stone-800'
                      }`}
                    >
                      <div>
                        <div className="h-1.5 w-12 rounded-full bg-[#fd551d]" />
                        <div className="mt-2 text-[10px] font-bold tracking-tight">
                          MUNEER SHAIK
                        </div>
                        <div className="mt-0.5 text-[7px] opacity-60">
                          Full Stack Developer
                        </div>
                      </div>

                      <div className="space-y-1.5 opacity-45">
                        <div className="h-1 w-full rounded bg-current" />
                        <div className="h-1 w-5/6 rounded bg-current" />
                        <div className="h-1 w-4/6 rounded bg-current" />
                        <div className="h-1 w-full rounded bg-current" />
                        <div className="h-1 w-3/4 rounded bg-current" />
                      </div>

                      <div className="flex items-center justify-between font-mono text-[8px] text-[#fd551d] uppercase">
                        <span>PDF · 1P</span>
                        <Eye className="h-3 w-3" />
                      </div>
                    </button>

                    <div className="sm:col-span-8">
                      <h3 className="text-2xl font-bold tracking-tight">
                        Muneer Shaik — Resume
                      </h3>
                      <p className={`mt-1.5 text-sm leading-relaxed ${mutedText}`}>
                        Click the sheet to preview inline or download a copy directly.
                      </p>

                      <div className="mt-5 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => setResumeOpen(true)}
                          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors hover:border-[#fd551d] hover:text-[#fd551d] ${borderLine}`}
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Resume
                        </button>

                        <a
                          href={PROFILE.resumePath}
                          download="Muneer_Shaik_Resume.pdf"
                          className="inline-flex items-center gap-2 rounded-full bg-[#fd551d] px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Download PDF
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className={`mt-7 flex flex-wrap items-center gap-5 border-t pt-5 ${borderLine}`}>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-medium transition-colors hover:text-[#fd551d]"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-medium transition-colors hover:text-[#fd551d]"
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </a>
                    <a
                      href={PROFILE.courseraUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-medium transition-colors hover:text-[#fd551d]"
                    >
                      <Award className="h-4 w-4" />
                      Coursera
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </RevealOnScroll>
      </main>

      <footer className={`relative z-10 border-t py-10 text-center font-mono text-xs ${borderLine} ${subtleText}`}>
        ©2026 {PROFILE.name.toUpperCase()}
      </footer>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <Analytics />
      <SpeedInsights />
    </div>
  );
}
