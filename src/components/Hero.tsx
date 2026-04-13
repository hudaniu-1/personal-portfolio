import heroImg from '../assets/hero.png'

type HeroProps = {
  name?: string
  title?: string
  intro?: string
  avatarAlt?: string
}

export function Hero({
  name = '你的名字',
  title = '前端开发 / 全栈工程师',
  intro = '我专注于用 React + TypeScript 构建体验流畅、可维护的现代 Web 应用。',
  avatarAlt = '头像',
}: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[#0a0a0a]" />
      <div className="absolute inset-0 -z-10 opacity-90 [mask-image:radial-gradient(60%_55%_at_50%_20%,black,transparent)]">
        <div className="absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-gradient-to-br from-violet-500/30 via-fuchsia-500/20 to-cyan-400/20 blur-3xl" />
      </div>

      <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-center justify-center gap-10 px-6 py-16 text-white md:flex-row md:gap-14 md:py-24">
        <div className="w-full max-w-2xl text-center md:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400" />
            {title}
          </p>

          <h1 className="mt-6 text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            你好，我是{' '}
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-200 bg-clip-text text-transparent">
              {name}
            </span>
          </h1>

          <p className="mt-5 text-pretty text-base leading-relaxed text-white/70 md:text-lg">
            {intro}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center md:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-fuchsia-500/20 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300/70"
            >
              查看项目
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white/90 backdrop-blur transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            >
              联系我
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-full bg-gradient-to-br from-violet-500/20 via-fuchsia-500/10 to-cyan-400/10 blur-2xl" />
          <div className="rounded-3xl border border-white/10 bg-white/5 p-2 shadow-2xl shadow-black/40 backdrop-blur">
            <img
              src={heroImg}
              width={240}
              height={240}
              loading="lazy"
              decoding="async"
              alt={avatarAlt}
              className="h-48 w-48 rounded-2xl object-cover sm:h-56 sm:w-56"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

