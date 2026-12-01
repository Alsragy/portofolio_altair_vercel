import { profile } from '../data/portfolio';

export function HeroCard() {
  return (
    <section
      id="ringkasan"
      className="relative overflow-hidden rounded-2xl border border-white/[0.07] border-t-white/15 bg-gradient-to-b from-[#111e38] to-[#0c1528] p-6 sm:p-8 lg:p-10"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
        <img
          src={profile.avatar}
          alt={profile.avatarAlt}
          width={profile.avatarWidth}
          height={profile.avatarHeight}
          fetchPriority="high"
          className="h-16 w-16 shrink-0 rounded-2xl object-cover ring-1 ring-white/15 sm:h-20 sm:w-20"
        />

        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-sky-400/90">
            {profile.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold leading-[1.08] tracking-tight text-slate-50 sm:text-4xl lg:text-[3.1rem]">
            {profile.name}
          </h1>
        </div>
      </div>

      <p className="mt-5 max-w-[68ch] text-justify text-[0.95rem] leading-relaxed text-slate-300 sm:mt-6 sm:text-[1.03rem]">
        {profile.bio}
      </p>
    </section>
  );
}
