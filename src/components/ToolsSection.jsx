import { toolItems } from '../data/portfolio';

export function ToolsSection() {
  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="rounded-2xl border border-white/[0.07] bg-[#0e192d]/80 p-5 backdrop-blur-sm transition-[background-color,border-color] duration-300 hover:border-sky-400/20 hover:bg-[#12203a]/85 sm:p-6 lg:col-span-5"
    >
      <h2
        id="tools-heading"
        className="mb-4 font-display text-base font-semibold text-slate-100 sm:text-lg"
      >
        Tools
      </h2>

      <ul className="flex flex-wrap gap-2.5">
        {toolItems.map((tool) => (
          <li
            key={tool}
            translate="no"
            className="rounded-lg border border-white/[0.08] bg-[#13223e]/75 px-3.5 py-2 text-sm font-medium text-slate-200"
          >
            {tool}
          </li>
        ))}
      </ul>
    </section>
  );
}
