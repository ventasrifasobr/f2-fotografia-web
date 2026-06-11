import Image from 'next/image'
import Link from 'next/link'

const navItems = [
  { href: '/', label: 'Inicio' },
  { href: '/galerias', label: 'Galerías' },
  { href: '/videos', label: 'Videos' },
  { href: '/planes', label: 'Planes de boda' },
  { href: '/sobre-f2', label: 'Sobre F2' },
  { href: '/contacto', label: 'Contacto' }
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="F2 Fotografía inicio">
          <Image
            src="/images/logo-f2.png"
            alt="F2 Fotografía"
            width={72}
            height={36}
            className="h-9 w-auto object-contain"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 text-sm uppercase tracking-[0.18em] text-muted md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contacto"
          className="hidden rounded-full border border-ink px-5 py-2 text-xs uppercase tracking-[0.18em] text-ink transition hover:bg-ink hover:text-white md:inline-flex"
        >
          Cotizar
        </Link>

        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-full border border-line px-4 py-2 text-sm text-ink">
            Menú
          </summary>
          <div className="absolute right-0 mt-3 w-56 rounded-2xl border border-line bg-white p-4 shadow-xl">
            <nav className="flex flex-col gap-3 text-sm text-muted">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="transition hover:text-ink">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </details>
      </div>
    </header>
  )
}
