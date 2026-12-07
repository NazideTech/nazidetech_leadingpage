import Reveal from './Reveal'

const benefits = [
  'Treinamento presencial na instituição',
  'Certificação conjunta dos profissionais treinados',
  'Relatórios periódicos de desempenho',
  'Suporte e atualizações estendidos',
]

function Check() {
  return (
    <svg className="shrink-0 w-5 h-5 mt-0.5 text-cyan" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
  )
}

export default function Founders() {
  return (
    <section id="parceiros" className="py-20 sm:py-28 bg-deep-900">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7">
        <Reveal className="border border-white/10 rounded-md p-9 sm:p-14 grid lg:grid-cols-[1.1fr_.9fr] gap-14 items-center bg-gradient-to-br from-brand/25 via-cyan/5 to-transparent">
          <div>
            <span className="text-[13px] font-bold tracking-[.14em] uppercase text-cyan">Programa Parceiros Fundadores</span>
            <h2 className="mt-4 font-light text-[clamp(28px,3.2vw,42px)] leading-tight text-white">As primeiras instituições definem o padrão.</h2>
            <p className="mt-5 text-[clamp(17px,1.5vw,20px)] text-[#9AA8B8] max-w-[520px]">
              Instituições que adotam o Nazide Pressus nesta fase participam da construção do padrão de ensino em saúde pélvica no país.
            </p>
            <a href="#contato" className="mt-8 inline-flex items-center justify-center bg-brand hover:bg-brand-dark text-white font-bold text-[15px] rounded px-[26px] py-[15px] transition-colors">
              Quero ser parceiro fundador
            </a>
          </div>
          <ul className="grid gap-4">
            {benefits.map((b) => (
              <li key={b} className="flex gap-3.5 items-start text-[#E8EDF3]">
                <Check />
                {b}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
