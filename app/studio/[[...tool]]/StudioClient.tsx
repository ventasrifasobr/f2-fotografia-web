'use client'

import type { CSSProperties } from 'react'
import { NextStudio } from 'next-sanity/studio'
import config from '@/sanity.config'

const quickActionStyle: CSSProperties = {
  position: 'fixed',
  right: 16,
  bottom: 16,
  zIndex: 2147483647,
  display: 'flex',
  gap: 8,
  alignItems: 'center',
  pointerEvents: 'auto'
}

const linkStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: 40,
  padding: '0 14px',
  borderRadius: 999,
  background: '#111827',
  color: '#ffffff',
  fontSize: 14,
  fontWeight: 700,
  lineHeight: 1,
  textDecoration: 'none',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.22)'
}

const secondaryLinkStyle: CSSProperties = {
  ...linkStyle,
  background: '#ffffff',
  color: '#111827',
  border: '1px solid rgba(17, 24, 39, 0.16)'
}

export default function StudioClient() {
  return (
    <>
      <div style={quickActionStyle} aria-label="Acciones rápidas de Sanity Studio">
        <a href="/studio" style={secondaryLinkStyle}>
          Inicio Studio
        </a>
        <a href="/studio/structure/gallery" style={secondaryLinkStyle}>
          Ver / editar galerías
        </a>
        <a href="/studio/intent/create?type=gallery&template=gallery" style={linkStyle}>
          + Nueva galería
        </a>
      </div>
      <NextStudio config={config} />
    </>
  )
}
