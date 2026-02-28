import { useParams, Navigate, Link } from 'react-router-dom';
import { getSolutionBySlug } from '../../content/solutions';
import { Container, PageHeader, DetailedCard } from './SolutionsHub'; 
import { ArrowRight, CheckCircle2, ShieldAlert, Clock, HelpCircle, ChevronRight, XCircle } from 'lucide-react';

export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold font-sans text-white mb-8 pb-4 border-b border-slate-800 flex items-center gap-3">
      <span className="w-8 h-px bg-cyan-500/50"></span>
      {children}
    </h2>
  );
}

export default function SolutionDetail() {
  const { slug } = useParams();
  const solution = getSolutionBySlug(slug || '');

  if (!solution) {
    return <Navigate to="/solutions" replace />;
  }

  return (
    <div className="bg-[#070A14] min-h-screen pb-24">
      {/* Hero */}
      <div className="bg-slate-900 border-b border-slate-800 pb-16 pt-24 mt-20"> 
        <Container>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6 text-sm font-mono text-cyan-500 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 bg-cyan-400"></span>
              Solution Architecture
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-sans text-white mb-6">
              {solution.title}
            </h1>
            <p className="text-xl font-sans text-slate-300 mb-8 leading-relaxed">
              {solution.hero}
            </p>
            <div className="flex items-center gap-6 font-mono text-sm border-t border-slate-800 pt-6">
              <div className="flex items-center gap-2 text-slate-400">
                <Clock className="w-4 h-4 text-cyan-500" />
                <span><span className="text-white font-bold">{solution.timeline_weeks} Weeks</span> to deploy</span>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container className="mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* The Problem & Stakes */}
            <section>
              <SectionHeading>Current State Analysis</SectionHeading>
              <div className="space-y-6 text-slate-300 font-sans leading-relaxed">
                <p><span className="text-white font-bold">The Problem:</span> {solution.problem}</p>
                <div className="p-4 border-l-2 border-red-500/50 bg-red-950/20 text-red-200">
                  <span className="text-red-400 font-bold block mb-1 uppercase tracking-wider text-xs font-mono">The Stakes</span>
                  {solution.stakes}
                </div>
              </div>
            </section>

            {/* Before vs After */}
            <section>
               <SectionHeading>Transformation</SectionHeading>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <DetailedCard className="p-6 border-slate-800 bg-slate-900/50">
                    <div className="flex items-center gap-2 mb-4 text-slate-400 font-mono font-bold uppercase tracking-wider text-sm border-b border-slate-800 pb-3">
                      <XCircle className="w-4 h-4 text-red-500" /> Before
                    </div>
                    <ul className="space-y-3">
                      {solution.before.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-300 font-sans">
                           <span className="text-slate-600 mt-0.5">•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </DetailedCard>
                  <DetailedCard className="p-6 border-cyan-900/50 bg-cyan-950/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-3xl rounded-full" />
                    <div className="flex items-center gap-2 mb-4 text-white font-mono font-bold uppercase tracking-wider text-sm border-b border-cyan-900/50 pb-3 relative z-10">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" /> After
                    </div>
                    <ul className="space-y-3 relative z-10">
                      {solution.after.map((item, idx) => (
                         <li key={idx} className="flex items-start gap-2 text-sm text-slate-300 font-sans">
                           <span className="text-cyan-500 mt-0.5">•</span> {item}
                         </li>
                      ))}
                    </ul>
                  </DetailedCard>
               </div>
            </section>

            {/* Output */}
            <section>
              <SectionHeading>What We Build</SectionHeading>
              <div className="bg-slate-900 rounded border border-slate-800 p-8">
                 <ul className="space-y-4">
                  {solution.what_we_build.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-slate-300 font-sans">
                      <div className="w-5 h-5 rounded bg-cyan-950 border border-cyan-800 flex items-center justify-center shrink-0 mt-0.5">
                        <ChevronRight className="w-3 h-3 text-cyan-400" />
                      </div>
                      {item}
                    </li>
                  ))}
                 </ul>
              </div>
            </section>

             {/* Guardrails */}
            <section>
              <SectionHeading>Safety & Guardrails</SectionHeading>
              <DetailedCard className="p-6">
                <p className="text-sm text-slate-400 font-sans mb-6">Built into the architecture before deployment:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {solution.guardrails.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 bg-slate-900 p-3 rounded border border-slate-800">
                        <ShieldAlert className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-300 font-sans">{item}</span>
                      </div>
                   ))}
                </div>
              </DetailedCard>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
             {/* CTA Card */}
             <DetailedCard className="p-6 sticky top-24 border-cyan-900 bg-[#0A0F1C]">
                <h3 className="text-xl font-bold font-sans text-white mb-4">Ready to Initialize?</h3>
                <p className="text-sm text-slate-400 font-sans mb-6">
                  Stop managing {solution.title.toLowerCase()} manually. Let's build the system.
                </p>
                <button className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-mono font-bold uppercase tracking-wider transition-colors mb-3">
                   <Link to={`/contact?solution=${solution.slug}`} className="py-3 px-4 flex items-center justify-center gap-2 w-full h-full">
                     {solution.primary_cta.label} <ArrowRight className="w-4 h-4" />
                   </Link>
                </button>
                {solution.secondary_cta && (
                  <button className="w-full bg-transparent border border-cyan-800 hover:border-cyan-500 text-cyan-400 font-mono text-sm font-bold uppercase tracking-wider transition-colors">
                     <Link to="/case-studies" className="py-3 px-4 flex items-center justify-center gap-2 w-full h-full">
                       {solution.secondary_cta.label}
                     </Link>
                  </button>
                )}
             </DetailedCard>

             {/* FAQ */}
             <div className="mt-12">
                <h3 className="text-sm font-mono font-bold text-slate-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <HelpCircle className="w-4 h-4" /> Operations FAQ
                </h3>
                <div className="space-y-6">
                  {solution.faq.map((item, idx) => (
                     <div key={idx} className="border-b border-slate-800 pb-6 last:border-0">
                        <h4 className="font-bold text-white font-sans text-sm mb-2">{item.q}</h4>
                        <p className="text-sm text-slate-400 font-sans leading-relaxed">{item.a}</p>
                     </div>
                  ))}
                </div>
             </div>
          </div>

        </div>
      </Container>
    </div>
  );
}
