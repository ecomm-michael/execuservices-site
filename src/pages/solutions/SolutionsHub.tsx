import { Link } from 'react-router-dom';
import { solutions } from '../../content/solutions';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function Container({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function PageHeader({ title, subtitle }: { title: string, subtitle: string }) {
  return (
    <div className="bg-slate-900 border-b border-slate-800 pb-16 pt-24 mt-16">
      <Container>
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold font-sans text-white mb-6">
            {title}
          </h1>
          <p className="text-xl font-sans text-slate-300 mb-8 leading-relaxed">
            {subtitle}
          </p>
        </div>
      </Container>
    </div>
  );
}

export function DetailedCard({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return <div className={`card p-6 ${className}`}>{children}</div>;
}

export default function SolutionsHub() {
  return (
    <div className="bg-[#070A14] min-h-screen pb-24">
      <PageHeader 
        title="Solutions Command Center"
        subtitle="Pre-architected workflows for executive leverage. Initialize exact solutions to specific operational bottlenecks."
      />
      
      <Container className="mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution) => (
            <Link key={solution.slug} to={`/solutions/${solution.slug}`} className="block h-full block group">
              <DetailedCard className="h-full flex flex-col p-6 hover:border-cyan-500/50 transition-colors duration-300 relative overflow-hidden group border border-slate-800 bg-slate-900/50">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl rounded-full group-hover:bg-cyan-500/10 transition-colors" />
                
                <h3 className="text-xl font-bold text-white mb-3 font-sans flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                  {solution.title}
                </h3>
                
                <p className="text-slate-400 mb-6 flex-grow font-sans text-sm line-clamp-3">
                  {solution.hero}
                </p>
                
                <div className="space-y-4 mb-6 pt-4 border-t border-slate-800">
                  <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-2">Build Output</div>
                  {solution.what_we_build.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-500/70 mt-0.5 shrink-0" />
                      <span className="text-sm font-sans text-slate-300">{item}</span>
                    </div>
                  ))}
                  {solution.what_we_build.length > 3 && (
                    <div className="text-xs font-sans text-slate-500 italic pl-6">
                      +{solution.what_we_build.length - 3} more
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800/50 relative z-10">
                  <div className="text-xs font-mono text-slate-500">
                    <span className="text-cyan-400">{solution.timeline_weeks}w</span> deployment
                  </div>
                  <div className="w-8 h-8 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 group-hover:text-cyan-400 group-hover:border-cyan-500/50 transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </DetailedCard>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
