import { useEffect, useRef, useState } from 'react';
import { ExternalLink, ImageOff, Instagram, X } from 'lucide-react';
import { BRAND, type ProjectItem } from '../data/siteContent';
import { isSafeExternalUrl } from '../utils/siteHelpers';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const safeLiveUrl =
    project.isLive && isSafeExternalUrl(project.liveUrl)
      ? project.liveUrl
      : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="بستن پنجره جزئیات پروژه"
        onClick={onClose}
        className="absolute inset-0 bg-[#070A1A]/82 backdrop-blur-sm"
      />

      {/* Modal panel */}
      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#8BD450]/30 bg-[#141B3D] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.8)]">
        <div className="relative h-52 w-full overflow-hidden bg-[#0E132B] sm:h-60">
          {imgFailed ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1A234D] to-[#0E132B]">
              <ImageOff className="h-8 w-8 text-[#8BD450]/80" aria-hidden="true" />
              <p className="text-sm text-white">{project.title}</p>
            </div>
          ) : (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          )}

          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141B3D] via-transparent to-[#0E132B]/40"
            aria-hidden="true"
          />

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0E132B]/70 text-white backdrop-blur-md transition-colors hover:border-[#8BD450] hover:bg-[#0E132B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#9AA8C7]">
            <span className={project.isLive ? 'font-bold text-[#8BD450]' : 'text-[#D0D8EB]'}>
              {project.statusLabel}
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <h3
            id="project-modal-title"
            className="mt-3 text-2xl font-extrabold text-white"
          >
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-[1.85] text-[#D0D8EB] sm:text-base">
            {project.fullDescription}
          </p>

          <div className="mt-6 border-t border-white/[0.12] pt-5">
            <h4 className="text-sm font-bold text-white">ویژگی‌های کلیدی</h4>
            <ul className="mt-3 space-y-2.5 text-sm text-[#D0D8EB]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8BD450]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {safeLiveUrl && (
              <a
                href={safeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#8BD450] px-5 py-3 text-sm font-extrabold text-[#0E132B] transition-colors hover:bg-[#9BE064] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450]"
              >
                <span>مشاهده دمو زنده</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450] ${
                safeLiveUrl
                  ? 'border border-white/20 bg-white/[0.05] font-semibold text-white hover:border-[#8BD450]/60 hover:bg-white/[0.1]'
                  : 'bg-[#8BD450] font-extrabold text-[#0E132B] hover:bg-[#9BE064]'
              }`}
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>سفارش مشابه در اینستاگرام</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
