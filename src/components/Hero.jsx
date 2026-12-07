import Reveal from './Reveal'

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-deep-950 min-h-[100svh] flex items-end pt-[68px]">
      {/* Fundo: ambiente real (simuladores + VR), desfocado e escurecido */}
      <img
        src="/images/hero.jpg"
        alt=""
        aria-hidden="true"
        className="absolute -left-3 top-[68px] -z-20 w-[calc(100%+24px)] max-w-none h-[55%] lg:h-[calc(100%-68px)] object-cover object-top blur-[2px] max-lg:[mask-image:linear-gradient(to_bottom,black_70%,transparent)]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(11,34,56,.25)_0%,rgba(11,34,56,.45)_25%,rgba(11,34,56,.78)_52%,rgba(11,34,56,.94)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(900px_420px_at_50%_70%,rgba(46,127,161,.28),transparent_70%)]" />

      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-7 pb-14 sm:pb-20 pt-24 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-3 text-[12.5px] sm:text-[13px] font-bold tracking-[.16em] uppercase text-cyan before:content-[''] before:w-[22px] before:h-[2px] before:bg-pink before:rounded-full after:content-[''] after:w-[22px] after:h-[2px] after:bg-pink after:rounded-full">
            Nazide Pressus
          </span>
          <h1 className="mt-5 mx-auto font-light text-[clamp(36px,5.6vw,68px)] leading-[1.08] tracking-tight text-white max-w-[20ch] [text-shadow:0_2px_30px_rgba(0,0,0,.35)]">
            Tecnologia que transforma a educação em saúde.
          </h1>
          <p className="mt-6 mx-auto text-[clamp(17px,1.6vw,21px)] text-white/85 max-w-[600px]">
            Simuladores e realidade mista para ensinar saúde com mais prática, mais clareza e mais segurança.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#contato" className="inline-flex items-center gap-2.5 bg-cyan hover:bg-white text-deep-950 font-bold text-[15px] rounded px-[28px] py-[15px] transition-colors">
              Agendar demonstração
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <a href="#pressus" className="inline-flex items-center justify-center bg-white/5 backdrop-blur-sm border border-white/40 hover:bg-white/15 text-white font-bold text-[15px] rounded px-[28px] py-[15px] transition-colors">
              Conhecer o Nazide Pressus
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
