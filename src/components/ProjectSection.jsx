import { projectItems } from '../data/portfolio';

export function ProjectSection({ onSelectProject }) {
  return (
    <section id="proyek" aria-labelledby="proyek-heading">
      <div className="mb-3.5 flex items-baseline justify-between gap-4">
        <h2
          id="proyek-heading"
          className="font-display text-lg font-semibold text-slate-100"
        >
          Proyek
        </h2>
        <span className="text-xs text-slate-500">Klik gambar untuk perbesar</span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
        {projectItems.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col rounded-2xl border border-white/[0.07] bg-[#0e192d]/80 p-5 backdrop-blur-sm transition-[transform,background-color,border-color] duration-300 hover:-translate-y-0.5 hover:border-sky-400/25 hover:bg-[#12203a]/90 sm:p-6"
          >
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              aria-label={`Perbesar pratinjau ${project.title}`}
              className="relative mb-4 block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/[0.06] bg-[#08101f] p-3 text-left"
            >
              <div className="relative h-full w-full overflow-hidden rounded-lg">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={project.imageWidth}
                  height={project.imageHeight}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full ${
                    project.objectPositionClass ?? 'object-cover object-top'
                  } transition-transform duration-300 group-hover:scale-[1.015]`}
                />
                {/* Subtle inner shadow & vignette to blend bright previews into dark theme */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-lg transition-colors duration-300 ${
                    project.isLightPreview
                      ? 'bg-slate-950/15 shadow-[inset_0_0_28px_rgba(7,13,25,0.45)] group-hover:bg-slate-950/5'
                      : 'shadow-[inset_0_0_22px_rgba(7,13,25,0.38)]'
                  }`}
                />
              </div>
            </button>

            <h3 className="font-display text-lg font-semibold text-slate-100">
              {project.title}
            </h3>

            <div className="mt-2 mb-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  translate="no"
                  className="inline-flex items-center rounded-md border border-white/[0.07] bg-white/[0.04] px-2.5 py-0.5 text-xs font-medium text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-justify text-sm leading-relaxed text-slate-400 sm:text-[0.94rem]">
              {project.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
