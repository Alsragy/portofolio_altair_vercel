import { roadmapItems } from '../data/portfolio';

export function RoadmapSection() {
  return (
    <section
      id="jalur"
      aria-labelledby="jalur-heading"
      className="rounded-2xl border border-white/[0.07] bg-[#0e192d]/80 p-5 backdrop-blur-sm transition-[background-color,border-color] duration-300 hover:border-sky-400/20 hover:bg-[#12203a]/85 sm:p-6"
    >
      <h2
        id="jalur-heading"
        className="mb-5 font-display text-base font-semibold text-slate-100 sm:text-lg"
      >
        Jalur saya
      </h2>

      <ol className="relative grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[7px] hidden h-0.5 bg-gradient-to-r from-sky-400/60 via-sky-400/45 via-45% to-white/10 md:block"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-[7px] top-2 w-0.5 bg-gradient-to-b from-sky-400/60 via-sky-400/45 via-45% to-white/10 md:hidden"
        />

        {roadmapItems.map((item) => (
          <li key={item.period} className="relative pl-8 md:pl-0 md:pt-7">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#0e192d] md:top-0 ${
                item.completed
                  ? 'border-[3px] border-sky-400'
                  : 'border-2 border-white/25'
              }`}
            />
            <div className="flex items-center gap-2">
              <strong className="font-display text-sm font-semibold text-slate-100 tabular-nums sm:text-[0.98rem]">
                {item.period}
              </strong>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
              {item.label}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
