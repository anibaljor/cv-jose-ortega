import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aníbal José Ortega — CV',
  description: 'Data & AI Solutions | Automation & Agentic AI | Oil & Gas Upstream',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
