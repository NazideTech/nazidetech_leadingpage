import Reveal from './Reveal'

const audiences = [
  { who: 'Universidades', title: 'Mais prática, com avaliação objetiva.', items: ['Laboratório de simulação em saúde da mulher', 'Desempenho do estudante medido e registrado'] },
  { who: 'Operadoras e hospitais', title: 'Qualidade assistencial e menor custo.', items: ['Educação continuada das equipes', 'Dados para acreditação e qualidade'] },
  { who: 'Gestão pública', title: 'Educação em saúde que chega à população.', items: ['Programas de prevenção e saúde da mulher', 'Capacitação da rede, com resultados mensuráveis'] },
]

export default function ParaQuem() {
  return (
    <section id="para-quem" className="py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7">
        <Reveal className="max-w-[640px] mb-12">
          <span className="inline-flex items-center gap-2.5 text-[13px] font-bold tracking-[.14em] uppercase text-brand">Para quem</span>
          <h2 className="mt-4 font-light text-[clamp(28px,3.2vw,42px)] leading-tight text-ink">Para quem ensina e para quem aprende saúde.</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {audiences.map((a, i) => (
            <Reveal key={a.who} delay={i * 100} className="bg-mist-100 border border-mist-200 rounded-md p-8 grid gap-4 content-start">
              <span className="text-[12.5px] font-bold tracking-[.16em] uppercase text-pink">{a.who}</span>
              <h3 className="text-[20px] font-bold text-ink">{a.title}</h3>
              <ul className="grid gap-2.5 text-ink-soft text-[15px]">
                {a.items.map((it) => (
                  <li key={it} className="pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[8px] before:w-[5px] before:h-[5px] before:rounded-full before:bg-pink">{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
