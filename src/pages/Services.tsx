import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Terminal, Activity, ShieldCheck, Cpu, ArrowRight } from 'lucide-react'

export default function Services() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-50">
      <Helmet>
        <title>Services // ExecuServices</title>
        <meta
          name="description"
          content="Custom automation, AI integration, process optimization, and security-first delivery for SMB operators."
        />
      </Helmet>

      {/* Header Section */}
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 border border-cyan-800 bg-cyan-950/30 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-8">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>Service Catalog</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Capabilities designed for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">production environments.</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl font-mono text-sm">
            {">"} We design and ship automation that sticks: secure, maintainable systems that keep working after launch. No prototypes, just executed workflows.
          </p>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Custom Automation */}
            <div className="group border border-slate-800 bg-slate-900/50 p-8 hover:border-cyan-500/50 transition-colors duration-300 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Terminal className="w-32 h-32 text-cyan-400" />
               </div>
               <div className="relative z-10">
                 <Terminal className="w-10 h-10 text-cyan-400 mb-6" />
                 <h2 className="text-2xl font-bold text-white mb-4">Custom Automation</h2>
                 <p className="text-slate-400 font-mono text-sm leading-relaxed mb-6">
                   Eliminate high-friction manual tasks. We integrate disparate tools into cohesive pipelines that run silently in the background.
                 </p>
                 <ul className="space-y-3 mb-8">
                   {['API integrations & webhook handling', 'Scheduled data synchronization jobs', 'Internal dashboards for operational visibility'].map((item, i) => (
                     <li key={i} className="flex items-start text-sm text-slate-300">
                       <span className="mr-3 text-cyan-500">▹</span>
                       <span>{item}</span>
                     </li>
                   ))}
                 </ul>
               </div>
            </div>

            {/* AI Integration */}
            <div className="group border border-slate-800 bg-slate-900/50 p-8 hover:border-blue-500/50 transition-colors duration-300 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Cpu className="w-32 h-32 text-blue-400" />
               </div>
               <div className="relative z-10">
                 <Cpu className="w-10 h-10 text-blue-400 mb-6" />
                 <h2 className="text-2xl font-bold text-white mb-4">Generative AI Workflows</h2>
                 <p className="text-slate-400 font-mono text-sm leading-relaxed mb-6">
                   Deploy LLMs logically where cognition is needed, abstracting away brittle prompt engineering into structured endpoints.
                 </p>
                 <ul className="space-y-3 mb-8">
                   {['Unstructured data extraction & structuring', 'Automated email triage and routing', 'Agentic workflows with strict execution guardrails'].map((item, i) => (
                     <li key={i} className="flex items-start text-sm text-slate-300">
                       <span className="mr-3 text-blue-500">▹</span>
                       <span>{item}</span>
                     </li>
                   ))}
                 </ul>
               </div>
            </div>

            {/* Optimization & Auditing */}
            <div className="group border border-slate-800 bg-slate-900/50 p-8 hover:border-emerald-500/50 transition-colors duration-300 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Activity className="w-32 h-32 text-emerald-400" />
               </div>
               <div className="relative z-10">
                 <Activity className="w-10 h-10 text-emerald-400 mb-6" />
                 <h2 className="text-2xl font-bold text-white mb-4">Process Optimization</h2>
                 <p className="text-slate-400 font-mono text-sm leading-relaxed mb-6">
                   Before building, we deconstruct. We identify bottlenecks and map out the leanest path to automation.
                 </p>
                 <ul className="space-y-3 mb-8">
                   {['Deep-dive workflow audits', 'ROI & leverage point identification', 'Iterative build cycles prioritized by impact'].map((item, i) => (
                     <li key={i} className="flex items-start text-sm text-slate-300">
                       <span className="mr-3 text-emerald-500">▹</span>
                       <span>{item}</span>
                     </li>
                   ))}
                 </ul>
               </div>
            </div>

            {/* Security */}
            <div className="group border border-slate-800 bg-slate-900/50 p-8 hover:border-purple-500/50 transition-colors duration-300 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <ShieldCheck className="w-32 h-32 text-purple-400" />
               </div>
               <div className="relative z-10">
                 <ShieldCheck className="w-10 h-10 text-purple-400 mb-6" />
                 <h2 className="text-2xl font-bold text-white mb-4">Secure Operations</h2>
                 <p className="text-slate-400 font-mono text-sm leading-relaxed mb-6">
                   Security is not an afterthought. We build systems that protect your data and maintain compliance at every step.
                 </p>
                 <ul className="space-y-3 mb-8">
                   {['Least-privilege architecture & secrets management', 'Comprehensive logging & audit trails', 'SOC2/HIPAA alignment ready structures'].map((item, i) => (
                     <li key={i} className="flex items-start text-sm text-slate-300">
                       <span className="mr-3 text-purple-500">▹</span>
                       <span>{item}</span>
                     </li>
                   ))}
                 </ul>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Process Pipeline Visual */}
      <section className="py-20 border-t border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Execution Protocol</h2>
            <div className="h-1 w-20 bg-cyan-500" />
            <p className="mt-4 text-slate-400 font-mono text-sm">Our systematic approach to deploying reliable infrastructure.</p>
          </div>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -translate-y-1/2 z-0" />
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
              {[
                { step: "01", name: "Audit", desc: "Map current state & locate friction" },
                { step: "02", name: "Design", desc: "Architect minimal secure system" },
                { step: "03", name: "Deploy", desc: "Build, test, and instrument" },
                { step: "04", name: "Iterate", desc: "Monitor telemetry & refine" }
              ].map((phase, i) => (
                <div key={i} className="bg-slate-900 border border-slate-700 p-6 flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-cyan-500 flex items-center justify-center text-cyan-400 font-mono font-bold mb-4">
                    {phase.step}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{phase.name}</h3>
                  <p className="text-sm text-slate-400 font-mono">{phase.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">Ready to scale your execution?</h2>
          <p className="text-slate-400 mb-8 font-mono max-w-2xl mx-auto">
            Stop losing hours to manual data syncs. Let's build the system you need.
          </p>
          <Link to="/contact" className="inline-flex items-center space-x-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 font-semibold transition-colors duration-200">
            <span>Initiate Deployment</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}