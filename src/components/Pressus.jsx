import Reveal from './Reveal'

const specs = [
  { b: 'Simulador com sensores', s: 'Pressão e contração do assoalho pélvico em tempo real' },
  { b: 'Realidade mista', s: 'Através dos óculos, o profissional vê e simula todas as etapas da avaliação' },
  { b: 'Software', s: 'Casos clínicos de gestação, pós parto, disfunções sexuais e dor pélvica' },
  { b: 'Garantia e suporte', s: '12 meses de garantia, manutenção e treinamento dos instrutores' },
]

const videoPoints = [
  { n: '1', t: '200 milhões de pessoas convivem com incontinência urinária, e a maioria desconhece que existe diagnóstico e tratamento.' },
  { n: '2', t: 'O treino da musculatura do assoalho pélvico é o padrão ouro, mas exige treino de habilidades de quem diagnostica.' },
  { n: '3', t: 'O Nazide Pressus permite repetir esse treino quantas vezes for preciso, sem constrangimento para pacientes e alunos.' },
]

const stats = [
  { big: 'Mais', title: 'prática', text: 'Repete o procedimento quantas vezes precisar, sem paciente.' },
  { big: 'Mais', title: 'precisão', text: 'Pressão e contração viram números que antes só se percebiam pelo toque.' },
  { big: 'Menos', title: 'risco', text: 'A paciente recebe um profissional que já treinou, não alguém aprendendo nela.' },
]

export default function Pressus() {
  return (
    <section id="pressus" className="bg-mist-100">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7 pt-20 sm:pt-28 pb-14">
        <Reveal className="max-w-[680px]">
          <span className="inline-flex items-center gap-2.5 text-[13px] font-bold tracking-[.14em] uppercase text-brand">Produto em destaque</span>
          <h2 className="mt-4 font-light text-[clamp(28px,3.2vw,42px)] leading-tight text-ink">Nazide Pressus</h2>
          <p className="mt-4 text-[clamp(17px,1.5vw,20px)] text-ink-soft">
            Simulador ciberfísico do assoalho pélvico feminino, integrado à realidade mista. O profissional treina a avaliação com medida em tempo real, sem expor a paciente.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contato" className="inline-flex items-center justify-center bg-deep-900 hover:bg-[#1C2836] text-white font-bold text-[15px] rounded px-[26px] py-[15px] transition-colors">
              Solicitar proposta
            </a>
            <span className="self-center inline-flex items-center gap-2 text-[14px] font-semibold text-brand before:content-[''] before:w-2 before:h-2 before:rounded-full before:bg-pink">Projeto sob medida</span>
          </div>
        </Reveal>
      </div>

      <div className="relative overflow-hidden bg-deep-950 bg-[radial-gradient(900px_600px_at_75%_40%,#1E3A5A,#0B2238)] py-16 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 w-[420px] h-[420px] rounded-full bg-pink/10 blur-3xl" />
        <div className="relative max-w-[1100px] mx-auto px-4 sm:px-7 grid lg:grid-cols-[1.1fr_.9fr] gap-12 lg:gap-20 items-center">
          <Reveal className="order-2 lg:order-1 text-center lg:text-left">
            <span className="inline-flex items-center gap-2.5 text-[13px] font-bold tracking-[.14em] uppercase text-cyan before:content-[''] before:w-[22px] before:h-[2px] before:bg-pink before:rounded-full">Pela voz da fundadora</span>
            <h3 className="mt-4 font-light text-[clamp(28px,3.4vw,44px)] leading-[1.12] text-white">
              Em 2 minutos, entenda por que treinar antes muda o atendimento.
            </h3>
            <ul className="mt-8 grid gap-4 text-left max-w-[520px] mx-auto lg:mx-0">
              {videoPoints.map((p) => (
                <li key={p.n} className="flex gap-4 items-start">
                  <span className="shrink-0 w-9 h-9 rounded-full border border-cyan/50 text-cyan grid place-items-center font-display font-bold text-[14px]">{p.n}</span>
                  <span className="text-[#C9D4DF] pt-1.5">{p.t}</span>
                </li>
              ))}
            </ul>
            <a href="#contato" className="mt-9 inline-flex items-center justify-center bg-cyan hover:bg-white text-deep-950 font-bold text-[15px] rounded px-[26px] py-[15px] transition-colors">
              Agendar demonstração
            </a>
          </Reveal>

          <Reveal scale delay={100} className="order-1 lg:order-2 justify-self-center w-full max-w-[320px] sm:max-w-[360px]">
            <div className="relative rounded-[28px] p-2 bg-gradient-to-b from-white/25 to-white/5 shadow-[0_50px_100px_-30px_rgba(0,0,0,.7)]">
              <div className="rounded-[22px] overflow-hidden bg-black aspect-[404/720]">
                <video controls preload="metadata" playsInline poster="/images/video-poster.jpg" className="w-full h-full object-cover">
                  <source src="/video/video-pressus-curto.mp4" type="video/mp4" />
                  Seu navegador não reproduz vídeo.
                </video>
              </div>
            </div>
            <p className="mt-4 text-center text-[13px] text-[#8FA3B8]">Dra. Verlaine Alencar · 1:57</p>
          </Reveal>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-7 pt-14 pb-20 sm:pb-28">
        <ul className="grid sm:grid-cols-2 gap-x-10 border-t border-mist-200">
          {specs.map((s) => (
            <li key={s.b} className="grid grid-cols-[1fr_1.4fr] gap-6 py-4 border-b border-mist-200">
              <b className="font-semibold text-ink">{s.b}</b>
              <span className="text-ink-soft">{s.s}</span>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid sm:grid-cols-3 gap-px bg-mist-200 border border-mist-200 rounded-md overflow-hidden">
          {stats.map((s, i) => (
            <Reveal key={s.title} delay={i * 100} className="bg-white p-8 grid gap-3 content-start">
              <span className="font-display text-[44px] font-light leading-none tracking-tight text-ink">{s.big}</span>
              <h3 className="text-[20px] font-bold text-ink">{s.title}</h3>
              <p className="text-ink-soft text-[15px]">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
