import type { Metadata } from 'next'
import './globals.css'
import { SiteShell } from '@/components/SiteShell'

export const metadata: Metadata = {
  title: 'F2 Fotografía | Bodas',
  description: 'Fotografía de bodas en Sonora y Sinaloa. Historias reales contadas con luz, emoción y detalle.'
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className="font-sans antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  )
}
