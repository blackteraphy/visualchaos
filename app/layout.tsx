import type { Metadata } from '@/app/npnpm installext'
import { Inter, Anton } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-anton',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://visualchaos.studio'),
  title: {
    default: 'VISUAL CHAOS — Estúdio de Design & Ilustração',
    template: '%s — VISUAL CHAOS',
  },
  description:
    'VISUAL CHAOS é um estúdio ousado de design e ilustração que cria branding, ilustração, cartazes e conteúdo para redes sociais com energia experimental e editorial.',
  keywords: [
    'design',
    'ilustração',
    'branding',
    'identidade visual',
    'cartazes',
    'redes sociais',
    'direção criativa',
    'estúdio de design',
  ],
  authors: [{ name: 'Visual Chaos Studio' }],
  creator: 'Visual Chaos Studio',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: 'VISUAL CHAOS — Estúdio de Design & Ilustração',
    description:
      'Estúdio ousado de design e ilustração. Branding, ilustração, cartazes e redes sociais com energia experimental e editorial.',
    siteName: 'VISUAL CHAOS',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VISUAL CHAOS — Estúdio de Design & Ilustração',
    description:
      'Estúdio ousado de design e ilustração. Branding, ilustração, cartazes e redes sociais.',
    creator: '@y2k.bl4ck',
  },
  generator: 'v0.app',
}

export const viewport = {
  themeColor: '#0d0d0d',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`dark ${inter.variable} ${anton.variable}`}>
      <body className="bg-background font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
