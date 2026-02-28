import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Section({ children }: { children: ReactNode }) {
  return <section className="py-14 sm:py-16">{children}</section>
}

export function Kicker({ children }: { children: ReactNode }) {
  return (
    <div className="chip inline-flex items-center gap-2 font-mono text-[12px] text-slate-200">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-300/80" />
      {children}
    </div>
  )
}

export function H1({ children }: { children: ReactNode }) {
  return (
    <h1 className="font-display text-4xl font-semibold tracking-tighter2 text-slate-50 sm:text-5xl md:text-6xl">
      {children}
    </h1>
  )
}

export function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
      {children}
    </h2>
  )
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="mt-5 text-base text-slate-300 sm:text-lg">{children}</p>
}

export function Card({ children }: { children: ReactNode }) {
  return <div className="card p-6">{children}</div>
}

export function PrimaryButton({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center justify-center rounded-full bg-indigo-400/15 px-5 py-2.5 text-sm font-semibold text-indigo-100 ring-1 ring-inset ring-indigo-300/25 transition-colors hover:bg-indigo-400/20"
    >
      {children}
    </Link>
  )
}

export function SecondaryButton({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center justify-center rounded-full bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 ring-1 ring-inset ring-white/10 transition-colors hover:bg-white/8"
    >
      {children}
    </Link>
  )
}
