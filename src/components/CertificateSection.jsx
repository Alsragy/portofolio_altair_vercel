import { certificateItems } from '../data/portfolio';

export function CertificateSection() {
  return (
    <section
      id="sertifikat"
      aria-labelledby="sertifikat-heading"
      className="rounded-2xl border border-white/[0.07] bg-[#0e192d]/80 p-5 backdrop-blur-sm transition-[background-color,border-color] duration-300 hover:border-sky-400/20 hover:bg-[#12203a]/85 sm:p-6 lg:col-span-7"
    >
      <h2
        id="sertifikat-heading"
        className="mb-4 font-display text-base font-semibold text-slate-100 sm:text-lg"
      >
        Sertifikat
      </h2>

      <ul className="divide-y divide-white/[0.07]">
        {certificateItems.map((cert) => (
          <li
            key={cert.title}
            className="flex flex-col justify-between gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:gap-5"
          >
            <div className="min-w-0">
              <h3 className="font-sans text-[0.95rem] font-medium text-slate-100">
                {cert.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-[0.84rem]">
                {cert.issuer}
              </p>
              {cert.credentialId ? (
                <p className="mt-0.5 break-all text-xs text-slate-500">
                  {cert.credentialId}
                </p>
              ) : null}
            </div>
            <time className="shrink-0 whitespace-nowrap text-xs font-medium text-slate-400 tabular-nums sm:pt-0.5 sm:text-sm">
              {cert.date}
            </time>
          </li>
        ))}
      </ul>
    </section>
  );
}
