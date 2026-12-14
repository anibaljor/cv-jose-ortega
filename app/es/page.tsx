import type { Metadata } from 'next'
import CV from '../components/CV'

export const metadata: Metadata = {
  title: 'Aníbal José Ortega — CV | Data & AI Solutions · Oil & Gas Upstream',
  description:
    'CV de Aníbal José Ortega — Data Solutions Specialist en YPF. Ingeniero de Petróleo con experiencia en Oil & Gas, IA agéntica y automatización inteligente.',
}

export default function EsPage() {
  return <CV lang="es" />
}
