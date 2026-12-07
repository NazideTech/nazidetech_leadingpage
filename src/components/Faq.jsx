import Reveal from './Reveal'

const faqs = [
  { q: 'O simulador substitui a prática com pacientes?', a: 'Não. Ele prepara o profissional para essa prática. O treino acontece antes, com medida objetiva, para que o primeiro atendimento real já seja feito com segurança.' },
  { q: 'O que vem incluído no Nazide Pressus?', a: 'Simulador com sensores, óculos de realidade mista, software com casos clínicos, treinamento dos instrutores, garantia e manutenção de 12 meses.' },
  { q: 'Como funciona a compra por uma instituição?', a: 'Enviamos uma proposta formal com a documentação da empresa para o processo interno de aquisição da sua instituição. Antes, você pode agendar uma demonstração.' },
  { q: 'A Nazide desenvolve simuladores sob medida?', a: 'Sim. Desenvolvemos e fabricamos simuladores e soluções educacionais a partir da necessidade de cada instituição, do projeto à implantação.' },
]

export default function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7">
        <Reveal className="max-w-[640px] mx-auto text-center mb-12">
          <span className="inline-flex items-center gap-2.5 text-[13px] font-bold tracking-[.14em] uppercase text-brand">Perguntas</span>
          <h2 className="mt-4 font-light text-[clamp(28px,3.2vw,42px)] leading-tight text-ink">O que reitores, gestores e educadores perguntam antes de decidir.</h2>
        </Reveal>
        <Reveal className="max-w-[860px] mx-auto border-t border-mist-200">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-mist-200">
              <summary className="list-none cursor-pointer flex justify-between gap-6 py-6 font-display text-[18px] sm:text-[20px] text-ink">
                {f.q}
                <i className="shrink-0 w-7 h-7 rounded-full border border-mist-200 relative mt-0.5 group-open:border-pink">
                  <span className="absolute left-1/2 top-1/2 w-[11px] h-[1.5px] bg-ink -translate-x-1/2 -translate-y-1/2" />
                  <span className="absolute left-1/2 top-1/2 w-[11px] h-[1.5px] bg-ink -translate-x-1/2 -translate-y-1/2 rotate-90 transition-transform group-open:rotate-0 group-open:bg-pink" />
                </i>
              </summary>
              <p className="pb-7 pr-0 sm:pr-14 text-ink-soft">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
