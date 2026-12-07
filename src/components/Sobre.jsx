import Reveal from './Reveal'

const facts = [
  { b: 'Fortaleza, Ceará', s: 'Parque Tecnológico da Unifor' },
  { b: 'Saúde da mulher', s: 'Fisioterapia pélvica e educação em saúde' },
]

export default function Sobre() {
  return (
    <section id="sobre" className="py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 text-[13px] font-bold tracking-[.14em] uppercase text-brand">Quem somos</span>
          <h2 className="mt-4 font-light text-[clamp(28px,3.2vw,42px)] leading-tight text-ink">Inovação nascida no Parque Tecnológico da Unifor.</h2>
          <p className="mt-5 text-[clamp(17px,1.5vw,20px)] text-ink-soft max-w-[560px]">
            A Nazide Tech foi fundada pela fisioterapeuta em saúde da mulher Dra. Verlaine Alencar, a partir do que via todos os dias no atendimento: falta educação em saúde, tanto na formação de quem cuida quanto na informação que chega a quem é cuidado.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {facts.map((f) => (
              <div key={f.b}>
                <b className="block font-display text-[16px] font-semibold text-ink">{f.b}</b>
                <span className="text-[14px] text-ink-soft">{f.s}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal scale delay={150} className="bg-mist-100 border border-mist-200 rounded-md overflow-hidden shadow-[0_40px_80px_-50px_rgba(15,42,67,.45)]">
          <img
            src="/images/dra-siara.jpg"
            alt="Dra. Verlaine Alencar, fundadora da Nazide Tech, ao lado do letreiro “Ideias não mudam o mundo sozinhas. Pessoas mudam”"
            className="w-full aspect-[12/11] object-cover"
            loading="lazy"
          />
          <div className="p-7 sm:p-9 text-center sm:text-left">
            <svg className="mx-auto sm:mx-0 mb-3" width="26" height="20" viewBox="0 0 34 26" fill="none" aria-hidden="true">
              <path d="M0 26V16.5C0 8.6 5.3 2.4 14 0L16 4.4C10.3 6.5 7 10.2 7 14.5H14V26H0ZM18 26V16.5C18 8.6 23.3 2.4 32 0L34 4.4C28.3 6.5 25 10.2 25 14.5H32V26H18Z" fill="#C9207F" fillOpacity=".55" />
            </svg>
            <p className="font-display text-[clamp(18px,1.8vw,22px)] leading-snug font-light text-ink">
              São muitas mulheres pelo mundo afora precisando de profissionais com mais expertise para tratá-las com eficiência.
              <svg className="inline-block ml-1 mb-1 rotate-180" width="18" height="14" viewBox="0 0 34 26" fill="none" aria-hidden="true">
                <path d="M0 26V16.5C0 8.6 5.3 2.4 14 0L16 4.4C10.3 6.5 7 10.2 7 14.5H14V26H0ZM18 26V16.5C18 8.6 23.3 2.4 32 0L34 4.4C28.3 6.5 25 10.2 25 14.5H32V26H18Z" fill="#C9207F" fillOpacity=".55" />
              </svg>
            </p>
            <p className="mt-4 text-[14px] text-ink-muted">Verlaine Alencar, fundadora e CEO da Nazide Tech</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
