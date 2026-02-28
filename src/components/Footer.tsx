import { Link } from 'react-router-dom'
import { Terminal } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
           <Link to="/" className="group flex items-center gap-3 mb-6">
            <div className="h-8 w-8 border border-slate-700 bg-slate-900 flex items-center justify-center">
              <Terminal className="h-4 w-4 text-slate-500" />
            </div>
            <div className="leading-tight">
              <div className="font-sans text-xl font-bold tracking-tight text-white group-hover:text-slate-300">
                Execu<span className="text-slate-600">Services</span>
              </div>
            </div>
          </Link>
          <p className="mt-3 max-w-md text-sm text-slate-400 font-mono leading-relaxed">
            Secure, production-grade automations and AI integrations that execute real work. Stop prototyping, start deploying.
          </p>
          <div className="mt-8 text-xs text-slate-600 font-mono">
            © {new Date().getFullYear()} ExecuServices
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="text-sm font-bold text-white uppercase tracking-wider mb-6">Explore Directory</div>
          <ul className="space-y-4 text-sm text-slate-400 font-mono">
             <li className="flex items-center space-x-2">
              <span className="text-slate-600">/</span>
              <Link className="hover:text-cyan-400 transition-colors" to="/solutions">
                Solutions Hub
              </Link>
            </li>
             <li className="flex items-center space-x-2">
              <span className="text-slate-600">/</span>
              <Link className="hover:text-cyan-400 transition-colors" to="/services">
                Services
              </Link>
            </li>
            <li className="flex items-center space-x-2">
               <span className="text-slate-600">/</span>
              <Link className="hover:text-cyan-400 transition-colors" to="/case-studies">
                Telemetry_Logs
              </Link>
            </li>
            <li className="flex items-center space-x-2">
               <span className="text-slate-600">/</span>
              <Link className="hover:text-cyan-400 transition-colors" to="/about">
                Architecture
              </Link>
            </li>
             <li className="flex items-center space-x-2">
               <span className="text-slate-600">/</span>
              <Link className="hover:text-cyan-400 transition-colors" to="/contact">
                Contact_Init
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between">
          <div>
            <div className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center">
               <span className="w-2 h-2 rounded bg-emerald-500 mr-2 animate-pulse" />
               Current Status
            </div>
            <p className="text-sm text-slate-400 font-mono mb-4 leading-relaxed">
              Systems operational. Ready for new project integration and deployment cycles.
            </p>
          </div>
          <Link
            to="/contact"
            className="mt-5 inline-flex items-center justify-between border border-slate-700 hover:border-emerald-500 hover:text-emerald-400 bg-slate-950 px-6 py-3 text-sm font-mono font-bold text-slate-300 transition-colors duration-200"
          >
            <span>Open Channel</span>
            <span>&gt;&gt;</span>
          </Link>
        </div>
      </div>
    </footer>
  )
}