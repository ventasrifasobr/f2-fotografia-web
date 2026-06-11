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
      ? 'bg-ink text-white hover:bg-black'
      : 'border border-ink text-ink hover:bg-ink hover:text-white'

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
