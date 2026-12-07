export default function Footer() {
  return (
    <footer className="bg-white border-t border-mist-200 text-[14px] text-ink-muted">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7 py-7 flex flex-wrap justify-between gap-4">
        <span>© Nazide Tecnologia para Ensino em Saúde Ltda · CNPJ 49.893.841/0001-64</span>
        <span className="flex flex-wrap gap-x-2">
          <a href="#pressus" className="hover:text-ink">Nazide Pressus</a> ·
          <a href="#faq" className="hover:text-ink">Perguntas</a> ·
          <a href="#contato" className="hover:text-ink">Contato</a>
        </span>
      </div>
    </footer>
  )
}
