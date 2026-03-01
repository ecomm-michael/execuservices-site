import { useMemo, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const linkBase =
  'text-sm font-mono uppercase tracking-wider transition-colors duration-200'

const navLink = ({ isActive }: { isActive: boolean }) =>
  [
    linkBase,
    isActive ? 'text-cyan-400 font-bold' : 'text-slate-400 hover:text-cyan-300',
  ].join(' ')

export default function Nav() {
  const [open, setOpen] = useState(false)

  const items = useMemo(
    () => [
      { to: '/solutions', label: '// Solutions' },
      { to: '/services', label: '// Services' },
      { to: '/case-studies', label: '// Case Studies' },
      { to: '/about', label: '// About' },
      { to: '/contact', label: '// Contact' },
    ],
    []
  )

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#070A14]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <div className="h-9 w-9 border border-cyan-800 bg-cyan-950/30 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.15)] group-hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-shadow">
            <div className="h-4 w-4 bg-cyan-400" />
          </div>
          <div className="leading-tight">
            <div className="font-sans text-lg font-bold tracking-tight text-white group-hover:text-cyan-50 transition-colors">
              Execu<span className="text-cyan-500">Services</span>
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {items
            .filter((i) => i.to !== '/contact')
            .map((i) => (
              <NavLink key={i.to} to={i.to} className={navLink}>
                {i.label}
              </NavLink>
            ))}

          <Link
            to="/contact"
            className="inline-flex items-center space-x-2 border border-cyan-500/50 hover:border-cyan-400 bg-cyan-950/30 px-5 py-2 text-xs font-mono font-bold text-cyan-400 transition-colors duration-200 uppercase tracking-widest"
          >
            Deploy
          </Link>
        </nav>

        {/* Mobile: hamburger */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center h-10 w-10 border border-slate-800 bg-slate-950/40 text-slate-200 hover:text-cyan-200 hover:border-cyan-700/40 transition-colors"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {open && (
          <div className="absolute left-0 right-0 top-full border-b border-slate-800 bg-[#070A14]/95 backdrop-blur-md md:hidden">
            <div className="mx-auto max-w-7xl px-6 py-4">
              <div className="grid gap-3">
                {items.map((i) => (
                  <NavLink
                    key={i.to}
                    to={i.to}
                    className={navLink}
                    onClick={() => setOpen(false)}
                  >
                    {i.label}
                  </NavLink>
                ))}

                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="mt-2 inline-flex items-center justify-center border border-cyan-500/50 hover:border-cyan-400 bg-cyan-950/30 px-5 py-3 text-xs font-mono font-bold text-cyan-400 transition-colors duration-200 uppercase tracking-widest"
                >
                  Deploy
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}