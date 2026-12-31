import { useState } from 'react';
import { ArrowLeft, ExternalLink, ImageOff } from 'lucide-react';
import {
  PORTFOLIO_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/siteContent';
import { filterProjects, isSafeExternalUrl } from '../utils/siteHelpers';
import { Reveal } from './Reveal';

interface PortfolioSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  featured = false,
  onSelectProject,
}: {
  project: ProjectItem;
  featured?: boolean;
  onSelectProject: (project: ProjectItem) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const safeLiveUrl =
    project.isLive && isSafeExternalUrl(project.liveUrl)
      ? project.liveUrl
      : undefined;

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl hover:-translate-y-0.5 ${
        featured ? 'glass-card-highlight lg:grid lg:grid-cols-12' : 'glass-card'
      }`}
    >
      {/* Image area */}
      <div
        className={`relative overflow-hidden bg-[#0E132B] ${
          featured
            ? 'aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:min-h-[330px]'
            : 'aspect-[4/3]'
        }`}
      >
        {imgFailed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1A234D] via-[#141B3D] to-[#0E132B] p-6 text-center">
            <ImageOff className="h-8 w-8 text-[#8BD450]/80" aria-hidden="true" />
            <p className="text-sm font-medium text-white">{project.title}</p>
          </div>
        ) : (
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141B3D]/70 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Content area */}
      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
          featured ? 'lg:col-span-6 lg:p-8' : ''
        }`}
      >
        <div>
          {/* Unboxed metadata line per zero-pill discipline */}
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
            className={`mt-3 font-extrabold leading-snug text-white ${
              featured ? 'text-2xl sm:text-3xl' : 'text-xl'
            }`}
          >
            {project.title}
          </h3>

          {project.client !== project.statusLabel && (
            <p
              className="mt-1.5 font-mono text-xs text-[#9AA8C7]"
              dir={project.isLive ? 'ltr' : 'rtl'}
            >
              {project.client}
            </p>
          )}

          <p
            className={`mt-4 leading-[1.85] text-[#D0D8EB] ${
              featured ? 'text-base' : 'text-sm'
            }`}
          >
            {project.summary}
          </p>

          {featured && (
            <ul className="mt-5 space-y-2.5 text-sm text-[#D0D8EB]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8BD450]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.1] pt-5">
          {safeLiveUrl ? (
            <>
              <a
                href={safeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#8BD450] px-5 py-2.5 text-sm font-extrabold text-[#0E132B] transition-all duration-150 hover:bg-[#9BE064] hover:shadow-[0_10px_28px_-6px_rgba(139,212,80,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450]"
              >
                <span>مشاهده دمو زنده</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#8BD450]/55 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450]"
              >
                <span>جزئیات پروژه</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#8BD450]/65 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450]"
            >
              <span>بررسی جزئیات طرح</span>
              <ArrowLeft className="h-4 w-4 text-[#8BD450]" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const filtered = filterProjects(PROJECTS, activeCategory);
  const featuredProject =
    activeCategory === 'all' ? filtered.find((p) => p.isLive) : undefined;
  const gridProjects = featuredProject
    ? filtered.filter((p) => p.id !== featuredProject.id)
    : filtered;

  return (
    <section
      id="portfolio"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal>
        <div className="flex flex-col gap-6 border-b border-white/[0.12] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#8BD450]">نمونه‌کارها</p>
            <h2
              className="mt-2.5 text-3xl font-extrabold leading-[1.28] tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
              style={{ textWrap: 'balance' }}
            >
              اجراهای واقعی و طرح‌های منتخب
            </h2>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="group"
            aria-label="فیلتر دسته‌بندی نمونه‌کارها"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.04] p-1.5 backdrop-blur-md"
          >
            {PORTFOLIO_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450] sm:text-sm ${
                    isActive
                      ? 'bg-[#8BD450] text-[#0E132B]'
                      : 'text-[#D0D8EB] hover:bg-white/[0.07] hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div className="mt-10 space-y-6">
        {featuredProject && (
          <Reveal>
            <ProjectCard
              project={featuredProject}
              featured
              onSelectProject={onSelectProject}
            />
          </Reveal>
        )}

        <div
          className={`grid gap-6 ${
            gridProjects.length === 1
              ? 'max-w-3xl'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {gridProjects.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 65} className="flex">
              <ProjectCard
                project={project}
                onSelectProject={onSelectProject}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
