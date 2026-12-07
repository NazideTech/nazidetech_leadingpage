import Reveal from './Reveal'

const fomento = [
  { b: 'Finep', s: 'Tecnova III', logo: '/images/logos/finep.svg', size: 'h-11' },
  { b: 'FUNCAP', s: 'Inova Fit', logo: '/images/logos/funcap.svg', size: 'h-8', tone: '[filter:brightness(0)] opacity-[.55]' },
  { b: 'Unifor', s: 'Parque Tecnológico', logo: '/images/logos/unifor.svg', size: 'h-10' },
  { b: 'INPI', s: 'Patente depositada', logo: '/images/logos/inpi.svg', size: 'h-8' },
  { b: '3M', s: 'Semifinalista, 25 Mulheres na Ciência', logo: '/images/logos/3m.svg', size: 'h-8' },
]

const items = [
  { tag: '2025', title: '25 Mulheres na Ciência', text: 'Semifinalista do programa da 3M que reconhece projetos liderados por cientistas mulheres na América Latina.' },
  { tag: 'Tec Unifor', title: 'Laboratório Lapin Bio', text: 'Primeiro projeto desenvolvido no novo laboratório de inovação aberta do Parque Tecnológico da Unifor.' },
  { tag: 'Ceará', title: 'Assembleia Legislativa', text: 'O Nazide Pressus foi apresentado na ALCE como destaque de inovação em saúde feita no Ceará.' },
  { tag: 'Propriedade intelectual', title: 'Patente depositada no INPI', text: 'Simulador de pressão e contração do assoalho pélvico, com proteção em andamento.' },
]

export default function Reconhecimento() {
  return (
    <section id="reconhecimento" className="relative py-20 sm:py-28 bg-mist-100 overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-brand/10 blur-3xl" />
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-7">
        <Reveal className="max-w-[640px] mb-10">
          <span className="inline-flex items-center gap-2.5 text-[13px] font-bold tracking-[.14em] uppercase text-brand before:content-[''] before:w-[22px] before:h-[2px] before:bg-pink before:rounded-full">Reconhecimento</span>
          <h2 className="mt-4 font-light text-[clamp(28px,3.2vw,42px)] leading-tight text-ink">Pesquisa premiada, impacto reconhecido.</h2>
        </Reveal>

        <Reveal className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-mist-200 border border-mist-200 rounded-md overflow-hidden mb-5" aria-label="Apoio e fomento">
          {fomento.map((f) => (
            <div key={f.b} className="bg-white px-4 py-6 text-center last:col-span-2 lg:last:col-span-1">
              <div className="h-12 mb-2 flex items-center justify-center">
                {f.logo ? (
                  <img src={f.logo} alt={f.b} className={`${f.size} w-auto max-w-full object-contain ${f.tone ?? 'grayscale opacity-70'}`} />
                ) : (
                  <b className="font-display text-[20px] font-bold tracking-tight text-deep-900">{f.b}</b>
                )}
              </div>
              <span className="text-[13px] text-ink-muted">{f.s}</span>
            </div>
          ))}
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-5">
          <Reveal className="flex flex-col rounded-md overflow-hidden border border-mist-200 bg-deep-900 lg:row-span-2">
            <div className="relative flex-1 aspect-[24/23] lg:aspect-auto lg:min-h-[300px]">
              <img
                src="/images/founder-stage-palco.jpg"
                alt="Verlaine Alencar apresentando a Nazide Tech no Siará Tech Summit"
                className="absolute inset-0 w-full h-full object-cover object-[30%_80%]"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col p-6">
              <span className="text-[12px] font-bold uppercase tracking-wide text-cyan mb-2">Siará Tech Summit 2026</span>
              <b className="font-display font-semibold text-white text-[17px]">No palco, com dados reais de mercado</b>
            </div>
          </Reveal>
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-5">
            {items.map((i, idx) => (
              <Reveal key={i.title} delay={idx * 100} className="bg-white border border-mist-200 border-t-2 border-t-pink rounded-md p-7 grid gap-2 content-start hover:shadow-[0_24px_50px_-30px_rgba(15,42,67,.4)] transition-shadow">
                <span className="text-[12px] font-bold uppercase tracking-wide text-brand">{i.tag}</span>
                <h3 className="font-display font-semibold text-ink text-[18px]">{i.title}</h3>
                <p className="text-ink-soft text-[14.5px]">{i.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
