import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <FileText className="h-4 w-4 text-[#fd551d]" />
            <span className="text-xs font-medium text-zinc-200">
              {PROFILE.name} — Resume
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/10"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open Tab
            </a>
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeDownloadName}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#fd551d] px-4 py-1.5 text-xs font-medium text-white hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full p-1.5 text-zinc-400 hover:bg-white/10 hover:text-zinc-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <iframe
          src={PROFILE.resumePath}
          title={`${PROFILE.name} Resume`}
          className="h-full w-full flex-1 bg-zinc-900"
        />
      </div>
    </div>
  );
}
