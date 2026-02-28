import { NavLink, Link } from 'react-router-dom'

const linkBase =
  'text-sm font-mono uppercase tracking-wider transition-colors duration-200'

const navLink = ({ isActive }: { isActive: boolean }) =>
  [
    linkBase,
    isActive ? 'text-cyan-400 font-bold' : 'text-slate-400 hover:text-cyan-300',
  ].join(' ')

export default function Nav() {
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
          <NavLink to="/solutions" className={navLink}>
            // Solutions
          </NavLink>
          <NavLink to="/services" className={navLink}>
            // Services
          </NavLink>
          <NavLink to="/case-studies" className={navLink}>
            // Case Studies
          </NavLink>
          <NavLink to="/about" className={navLink}>
            // About
          </NavLink>
          <Link
            to="/contact"
            className="inline-flex items-center space-x-2 border border-cyan-500/50 hover:border-cyan-400 bg-cyan-950/30 px-5 py-2 text-xs font-mono font-bold text-cyan-400 transition-colors duration-200 uppercase tracking-widest"
          >
            Deploy
          </Link>
        </nav>

         <Link
            to="/contact"
            className="inline-flex items-center space-x-2 border border-cyan-500/50 hover:border-cyan-400 bg-cyan-950/30 px-4 py-2 text-xs font-mono font-bold text-cyan-400 transition-colors duration-200 uppercase tracking-widest md:hidden"
          >
            Deploy
          </Link>
      </div>
    </header>
  )
}