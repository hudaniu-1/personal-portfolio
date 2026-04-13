import { projects } from '../data/projects'

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
          项目展示
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
          这里是我近期的一些项目与练习。每个项目都包含截图、简介与技术栈标签，方便快速了解实现要点。
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.id}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_0_0_1px_rgba(255,255,255,0.03)] transition hover:border-white/15 hover:bg-white/[0.05]"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/15 via-fuchsia-500/10 to-cyan-400/10 opacity-0 transition-opacity group-hover:opacity-100" />
              <img
                src={p.image.src}
                alt={p.image.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="p-5">
              <h3 className="text-base font-semibold text-white md:text-lg">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {p.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={`${p.id}-${t}`}
                    className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

