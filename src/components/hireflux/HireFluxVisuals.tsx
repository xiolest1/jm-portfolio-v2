import { type ReactNode } from 'react'
import styles from './HireFluxPresentation.module.css'

export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer">{children}<span aria-hidden="true"> ↗</span><span className={styles.srOnly}> (opens in a new tab)</span></a>
}
