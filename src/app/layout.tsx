import type { Metadata } from 'next'
import './globals.css'
import { AppProvider } from '@/lib/context'

export const metadata: Metadata = {
  title: 'RumboPAES — Prepárate para la PAES con Inteligencia Artificial',
  description: 'La plataforma de preuniversitario más avanzada de Chile. Estudia Matemática, Lenguaje, Ciencias e Historia con un tutor IA disponible 24/7. Prepárate para la PAES de forma autónoma y efectiva.',
  keywords: 'PAES, preuniversitario, Chile, matemática, lenguaje, ciencias, historia, inteligencia artificial, tutor IA, preparación universitaria',
  authors: [{ name: 'RumboPAES' }],
  openGraph: {
    title: 'RumboPAES — Prepárate para la PAES con IA',
    description: 'Plataforma de preuniversitario con tutor de inteligencia artificial para Chile.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  )
}
