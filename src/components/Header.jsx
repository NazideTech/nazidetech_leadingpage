import { useEffect, useState } from 'react'

const links = [
  { href: '#pressus', label: 'Nazide Pressus' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#reconhecimento', label: 'Reconhecimento' },
  { href: '#para-quem', label: 'Para quem' },
  { href: '#faq', label: 'Perguntas' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-40 bg-white border-b border-mist-200 transition-shadow ${scrolled ? 'shadow-[0_8px_24px_-18px_rgba(15,42,67,.35)]' : ''}`}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7 h-[68px] flex items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3" aria-label="Nazide Tech, início">
          <img src="/images/logo.png" alt="Nazide Tech, simuladores e tecnologia" className="h-10 sm:h-12 w-auto" />
        </a>
        <nav className="hidden lg:flex gap-7 text-[14.5px] font-medium" aria-label="Principal">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="opacity-80 hover:opacity-100 transition-opacity">{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contato" className="hidden sm:inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white font-bold text-[14px] rounded px-[18px] py-[10px] transition-colors">
            Agendar demonstração
          </a>
          <button
            className="lg:hidden p-1.5 text-ink"
            aria-label="Abrir menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden flex flex-col gap-5 px-7 py-6 bg-white border-b border-mist-200" aria-label="Principal mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#contato" onClick={() => setOpen(false)} className="inline-flex items-center justify-center gap-2 bg-brand text-white font-bold text-[14px] rounded px-[18px] py-[10px]">
            Agendar demonstração
          </a>
        </nav>
      )}
    </header>
  )
}
