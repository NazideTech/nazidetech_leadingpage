import Reveal from './Reveal'

const inputCls = 'font-display text-[15.5px] text-ink px-[15px] py-[14px] border border-mist-200 rounded-xl bg-white w-full focus:outline-none focus:border-ink'

const WHATSAPP_NUMERO = '5585997960154'

function enviarPorWhatsApp(event) {
  event.preventDefault()
  const d = Object.fromEntries(new FormData(event.currentTarget))
  const linhas = [
    'Olá! Quero agendar uma demonstração do Nazide Pressus.',
    '',
    `Nome: ${d.nome}`,
    `Instituição: ${d.instituicao}`,
    `Tipo de instituição: ${d.tipo}`,
    `Email: ${d.email}`,
    `Telefone: ${d.telefone}`,
  ]
  if (d.mensagem.trim()) linhas.push(`Mensagem: ${d.mensagem.trim()}`)
  window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(linhas.join('\n'))}`, '_blank', 'noopener,noreferrer')
}

export default function Contact() {
  return (
    <section id="contato" className="py-20 sm:py-28 bg-deep-900">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7 grid lg:grid-cols-[.95fr_1.05fr] gap-14 items-start">
        <Reveal>
          <span className="text-[13px] font-bold tracking-[.14em] uppercase text-[#9AA8B8]">Contato</span>
          <h2 className="mt-4 font-light text-[clamp(28px,3.2vw,42px)] leading-tight text-white">Veja o Nazide Pressus funcionando na sua instituição.</h2>
          <p className="mt-5 text-[clamp(17px,1.5vw,20px)] text-[#9AA8B8] max-w-[480px]">
            Agende uma demonstração ou peça uma proposta. Respondemos em até dois dias úteis.
          </p>
          <div className="mt-8 grid gap-4 text-[#9AA8B8]">
            <span>Email · <a href="mailto:contato@nazidetech.com" className="text-white border-b border-white/25">contato@nazidetech.com</a></span>
            <span>Instagram · <a href="https://instagram.com/nazidetech" target="_blank" rel="noopener noreferrer" className="text-white border-b border-white/25">@nazidetech</a></span>
            <span>Parque Tecnológico da Unifor · Fortaleza, Ceará</span>
          </div>
        </Reveal>

        <Reveal delay={150} as="form" onSubmit={enviarPorWhatsApp} className="bg-white rounded-md p-7 sm:p-10 grid sm:grid-cols-2 gap-4">
          <label className="grid gap-1.5 text-[13.5px] font-semibold text-ink-soft">Nome
            <input name="nome" required autoComplete="name" className={inputCls} />
          </label>
          <label className="grid gap-1.5 text-[13.5px] font-semibold text-ink-soft">Instituição
            <input name="instituicao" required autoComplete="organization" className={inputCls} />
          </label>
          <label className="grid gap-1.5 text-[13.5px] font-semibold text-ink-soft">Tipo de instituição
            <select name="tipo" required className={inputCls}>
              <option value="">Selecione</option>
              <option>Universidade ou faculdade</option>
              <option>Operadora de saúde ou hospital</option>
              <option>Gestão pública</option>
              <option>Clínica</option>
              <option>Outro</option>
            </select>
          </label>
          <label className="grid gap-1.5 text-[13.5px] font-semibold text-ink-soft">Email
            <input type="email" name="email" required autoComplete="email" className={inputCls} />
          </label>
          <label className="sm:col-span-2 grid gap-1.5 text-[13.5px] font-semibold text-ink-soft">Telefone / WhatsApp
            <input name="telefone" required autoComplete="tel" className={inputCls} />
          </label>
          <label className="sm:col-span-2 grid gap-1.5 text-[13.5px] font-semibold text-ink-soft">Mensagem
            <textarea name="mensagem" rows={3} className={`${inputCls} resize-y`} />
          </label>
          <button type="submit" className="sm:col-span-2 inline-flex items-center justify-center bg-brand hover:bg-brand-dark text-white font-bold text-[15px] rounded px-[26px] py-[15px] transition-colors">
            Enviar pelo WhatsApp
          </button>
          <p className="sm:col-span-2 text-[12.5px] text-ink-muted">Usamos seus dados apenas para responder a esta solicitação.</p>
        </Reveal>
      </div>
    </section>
  )
}
