import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Terminal, Shield, Workflow, Lock } from 'lucide-react'

export default function About() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-50">
      <Helmet>
        <title>Mission & Architecture // ExecuServices</title>
        <meta
          name="description"
          content="ExecuServices builds secure, production-grade automations and AI integrations that execute real work."
        />
      </Helmet>

      {/* Header Section */}
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 border border-cyan-800 bg-cyan-950/30 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-8">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>Core Principles</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Architecture for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-500">reliability.</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl font-mono text-sm">
            {">"} ExecuServices exists for operators who want leverage — fewer manual steps, fewer dropped balls, and systems that keep working long after deployment.
          </p>
        </div>
      </section>

      {/* Principles Grid */}
      <section className="py-24 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Foundation</h2>
            <div className="h-1 w-20 bg-cyan-500" />
            <p className="mt-4 text-slate-400 font-mono text-sm">Our engineering ethos prioritizes stability over flash.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <div className="border border-slate-800 bg-slate-900/50 p-8 hover:border-cyan-500/50 transition-colors duration-300">
              <div className="w-12 h-12 rounded bg-cyan-950/30 border border-cyan-800 flex items-center justify-center mb-6">
                 <Terminal className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Production-Grade</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                We don't sell fragile prototypes. We build maintainable implementations with clear ownership, continuous monitoring, and comprehensive documentation to ensure longevity.
              </p>
            </div>

            <div className="border border-slate-800 bg-slate-900/50 p-8 hover:border-purple-500/50 transition-colors duration-300">
              <div className="w-12 h-12 rounded bg-purple-950/30 border border-purple-800 flex items-center justify-center mb-6">
                 <Shield className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Security-First</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Security parameters are defined at inception, not tacked on. Access controls, least-privilege models, encrypted secrets handling, and immutable audit trails are our baseline.
              </p>
            </div>

            <div className="border border-slate-800 bg-slate-900/50 p-8 hover:border-emerald-500/50 transition-colors duration-300">
              <div className="w-12 h-12 rounded bg-emerald-950/30 border border-emerald-800 flex items-center justify-center mb-6">
                 <Workflow className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Sticky Automation</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Automation must align seamlessly with human operation to survive. We architect for real-world usage patterns ensuring systems are adopted, scaled, and deeply integrated.
              </p>
            </div>

             <div className="border border-slate-800 bg-slate-900/50 p-8 hover:border-blue-500/50 transition-colors duration-300">
              <div className="w-12 h-12 rounded bg-blue-950/30 border border-blue-800 flex items-center justify-center mb-6">
                 <Lock className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Governed AI</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Generative models are treated as components within larger structures. We implement strict input validation, predictable output routing, and hard fail-safes for reliable decision support.
              </p>
            </div>

          </div>
        </div>
      </section>
      
      {/* Manifesto / Final Word */}
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <Terminal className="w-12 h-12 text-slate-700 mx-auto mb-8" />
          <h2 className="text-2xl lg:text-4xl font-bold text-white mb-8">Stop drowning in execution. Let the system handle the compute.</h2>
          <Link to="/contact" className="inline-flex items-center space-x-2 border border-slate-600 hover:border-cyan-500 hover:text-cyan-400 px-8 py-3 font-mono transition-colors duration-300">
            <span>Initiate Contact &gt;&gt;</span>
          </Link>
        </div>
        
        {/* Decorative elements */}
         <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
         <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-900/10 rounded-full blur-3xl pointer-events-none" />
      </section>
    </div>
  );
}