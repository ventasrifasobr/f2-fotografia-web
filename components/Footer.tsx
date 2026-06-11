import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <p className="font-serif text-3xl text-ink">F2 Fotografía</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted">
            Historias reales contadas con luz, emoción y detalle.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-muted">Menú</p>
          <div className="mt-4 flex flex-col gap-2 text-sm text-ink">
            <Link href="/galerias">Galerías</Link>
            <Link href="/videos">Videos</Link>
            <Link href="/planes">Planes de boda</Link>
            <Link href="/sobre-f2">Sobre F2</Link>
            <Link href="/contacto">Contacto</Link>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-muted">Contacto</p>
          <div className="mt-4 space-y-2 text-sm text-ink">
            <p>WhatsApp: 644 248 4484</p>
            <p>Instagram: @fotografia_f2</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
