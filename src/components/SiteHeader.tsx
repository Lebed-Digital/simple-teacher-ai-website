import type { MouseEvent } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navClass = ({ isActive }: { isActive: boolean }) =>
  `nav-link ${isActive ? 'nav-link-active' : ''}`

// Go to the signup box on the page the teacher is already reading. The link itself (home page signup)
// is the fallback for pages without one.
function toSignup(e: MouseEvent<HTMLAnchorElement>) {
  const box = document.getElementById('signup') ?? document.getElementById('newsletter')
  if (!box || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  e.preventDefault()
  box.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  // Mouse and keyboard users (detail 0 = pressed with a key) can type right away. Skipped for taps on phones, where the keyboard would cover the box.
  if (e.detail === 0 || window.matchMedia('(pointer: fine)').matches) box.querySelector<HTMLInputElement>('input[type="email"]')?.focus({ preventScroll: true })
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-4">
        <Link to="/" aria-label="Simple Teacher AI home" className="inline-flex items-center gap-2.5 rounded-lg font-bold tracking-[-0.02em] text-[var(--heading)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--focus)]">
          <span aria-hidden="true" className="logo-mark">ST</span>
          <span className="brand-name">Simple Teacher <span>AI</span></span>
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/ideas" className={navClass}>Ideas</NavLink>
          <NavLink to="/blog" className={navClass}>Blog</NavLink>
          <Link to="/#newsletter" onClick={toSignup} className="btn-shine btn-sm ml-1">Subscribe</Link>
        </nav>
      </div>
    </header>
  )
}
