type WhatsAppButtonProps = {
  children: React.ReactNode
  message?: string
  className?: string
  variant?: 'dark' | 'light'
}

const phoneWithCountryCode = '526442484484'

export function WhatsAppButton({
  children,
  message = 'Hola, vi la página de F2 Fotografía y me gustaría cotizar la cobertura para mi boda.\n\nFecha de la boda:\nCiudad:\nLugar del evento:\nPlan de interés:',
  className = '',
  variant = 'dark'
}: WhatsAppButtonProps) {
  const href = `https://wa.me/${phoneWithCountryCode}?text=${encodeURIComponent(message)}`

  const styles =
    variant === 'dark'
      ? 'border border-ink bg-ink text-white shadow-sm hover:bg-black'
      : 'border border-white bg-white text-ink shadow-lg shadow-black/20 hover:border-accent hover:bg-accent hover:text-white'

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium tracking-wide transition ${styles} ${className}`}
    >
      {children}
    </a>
  )
}
