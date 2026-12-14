import type { Metadata } from 'next'
import CV from '../components/CV'

export const metadata: Metadata = {
  title: 'Aníbal José Ortega — CV | Data & AI Solutions · Oil & Gas Upstream',
  description:
    'CV of Aníbal José Ortega — Data & AI Solutions Specialist at YPF. Petroleum Engineer with experience in Oil & Gas, agentic AI and intelligent automation.',
}

export default function EnPage() {
  return <CV lang="en" />
}
