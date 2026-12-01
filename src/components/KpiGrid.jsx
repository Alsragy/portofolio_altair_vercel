import { kpiItems } from '../data/portfolio';

export function KpiGrid() {
  return (
    <section
      aria-label="Ringkasan angka utama"
      className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4"
    >
      {kpiItems.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-white/[0.07] bg-[#0e192d]/80 p-4 backdrop-blur-sm transition-[transform,background-color,border-color] duration-300 hover:-translate-y-0.5 hover:border-sky-400/25 hover:bg-[#12203a]/90 sm:p-5"
        >
          <div className="font-display text-2xl font-bold leading-none tracking-tight text-slate-50 tabular-nums sm:text-3xl">
            {item.value}
          </div>
          <p className="mt-2 text-xs leading-snug text-slate-400 sm:text-sm">
            {item.label}
          </p>
        </div>
      ))}
    </section>
  );
}
