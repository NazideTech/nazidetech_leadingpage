import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'

export default function Desafio() {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const done = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || done.current) return
        done.current = true
        if (reduce) {
          setCount(200)
          return
        }
        const d = 1600
        let t0 = null
        const step = (ts) => {
          if (!t0) t0 = ts
          const p = Math.min((ts - t0) / d, 1)
          const e = 1 - Math.pow(1 - p, 3)
          setCount(Math.round(200 * e))
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="desafio" ref={ref} className="py-20 sm:py-28 bg-deep-900 text-center">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 text-[13px] font-bold tracking-[.14em] uppercase text-[#9AA8B8]">O tamanho do desafio</span>
          <div className="mt-6 flex flex-col items-center gap-2 sm:gap-3" aria-label="200 milhões">
            <div className="font-display text-[clamp(96px,16vw,200px)] font-light leading-[.9] tracking-tight bg-gradient-to-b from-white to-[#8FA3B8] bg-clip-text text-transparent tabular-nums" aria-hidden="true">
              {count}
            </div>
            <div className="font-display text-[clamp(28px,5vw,56px)] font-bold uppercase tracking-[.18em] text-cyan" aria-hidden="true">milhões</div>
          </div>
          <p className="mt-6 text-[clamp(18px,2vw,24px)] text-white max-w-[640px] mx-auto">de pessoas vivem com incontinência urinária no mundo.</p>
          <p className="mt-2 text-[12.5px] text-[#6E7D8E]">Fonte: Organização Mundial da Saúde (OMS)</p>
        </Reveal>
        <Reveal delay={100} className="mt-14 max-w-[760px] mx-auto">
          <h2 className="font-light text-[clamp(28px,3.2vw,42px)] text-white">Quanto custa formar sem simular?</h2>
          <p className="mt-4 text-[18px] text-[#9AA8B8]">
            Avaliações íntimas ainda são aprendidas direto na paciente. Sem medida objetiva, o erro passa despercebido e vira <strong className="text-white font-semibold">diagnóstico tardio, tratamento mais longo e mais custo</strong> para o sistema de saúde.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
