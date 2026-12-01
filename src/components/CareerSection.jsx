import { careerItems } from '../data/portfolio';

export function CareerSection() {
  return (
    <section id="arah" aria-labelledby="arah-heading">
      <div className="mb-3.5 flex items-baseline justify-between gap-4">
        <h2
          id="arah-heading"
          className="font-display text-lg font-semibold text-slate-100"
        >
          Arah karier
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {careerItems.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-white/[0.07] bg-[#0e192d]/80 p-5 backdrop-blur-sm transition-[transform,background-color,border-color] duration-300 hover:-translate-y-0.5 hover:border-sky-400/25 hover:bg-[#12203a]/90 sm:p-6"
          >
            <h3 className="font-display text-base font-semibold text-slate-100 sm:text-[1.05rem]">
              {item.title}
            </h3>

            <p className="mt-2.5 text-justify text-sm leading-relaxed text-slate-400 sm:text-[0.94rem]">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
