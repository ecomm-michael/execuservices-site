import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Terminal, CheckCircle, Clock, ArrowRight, AlertTriangle } from 'lucide-react'
import { caseStudies } from '../content/caseStudies'
import caseStudiesData from '../../content/case_studies.json'

// Extract a couple of displayable metrics from the outcome object
function getMetrics(outcome: Record<string, string | number | undefined>): { label: string; value: string | number }[] {
  const skip = new Set(['headline', 'qualitative'])
  return Object.entries(outcome)
    .filter(([k, v]) => !skip.has(k) && v !== undefined)
    .slice(0, 2)
    .map(([k, v]) => ({
      label: k
        .replace(/_/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase()),
      value: v as string | number,
    }))
}

export default function CaseStudies() {
  const meta = (caseStudiesData as any)._meta as { note: string; disclaimer: string }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-50">
      <Helmet>
        <title>Logs & Telemetry // ExecuServices</title>
        <meta
          name="description"
          content="Before/after case studies with quantified impact and automated telemetry."
        />
      </Helmet>

      {/* Header Section */}
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 border border-cyan-800 bg-cyan-950/30 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-8">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>Execution Logs</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Proven{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              infrastructure.
            </span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl font-mono text-sm">
            {'>'} Real telemetry from deployed systems. We measure success by hours saved, errors
            eliminated, and cycle time acceleration.
          </p>

          {/* Composite Disclaimer Banner */}
          <div className="mt-10 flex items-start gap-3 border border-amber-700/40 bg-amber-950/20 rounded px-5 py-4 max-w-3xl">
            <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
            <p className="text-xs text-amber-300/80 font-mono leading-relaxed">
              <span className="text-amber-400 font-semibold">Composite Examples — </span>
              {meta.note}
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-24 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {caseStudies.map((cs, idx) => {
              const metrics = getMetrics(cs.outcome as unknown as Record<string, string | number | undefined>)
              const accentColor = idx % 2 === 0 ? 'cyan' : 'blue'
              const borderHover =
                accentColor === 'cyan'
                  ? 'hover:border-cyan-500/50'
                  : 'hover:border-blue-500/50'
              const iconColor =
                accentColor === 'cyan' ? 'text-cyan-400' : 'text-blue-400'
              const telemetryLabel =
                accentColor === 'cyan' ? 'text-cyan-500' : 'text-blue-500'
              const telemetryBorder =
                accentColor === 'cyan'
                  ? 'group-hover:border-cyan-500/30'
                  : 'group-hover:border-blue-500/30'
              const valueColor1 = 'text-emerald-400'
              const valueColor2 = 'text-blue-400'

              return (
                <Link
                  key={cs.slug}
                  to={`/case-studies/${cs.slug}`}
                  className={`block border border-slate-800 bg-slate-900/50 p-8 ${borderHover} transition-all duration-300 relative group`}
                >
                  <div
                    className={`absolute top-0 right-0 p-4 opacity-50 group-hover:opacity-100 transition-opacity`}
                  >
                    <Terminal className={`w-6 h-6 ${iconColor}`} />
                  </div>

                  {/* Tags */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    <span className="bg-slate-800 text-slate-300 text-xs px-2 py-1 font-mono rounded">
                      {cs.industry}
                    </span>
                    <span className="bg-slate-800 text-slate-300 text-xs px-2 py-1 font-mono rounded">
                      {cs.size}
                    </span>
                  </div>

                  <Link to={`/case-studies/${cs.slug}`} className="hover:text-cyan-400 transition-colors">
                    <h3 className="text-xl font-bold text-white mb-2 leading-snug">{cs.title}</h3>
                  </Link>
                  <p className="text-slate-400 mb-2 text-sm line-clamp-3">{cs.challenge}</p>

                  {/* Composite badge */}
                  {cs.composite && (
                    <p className="text-xs text-amber-500/60 font-mono mb-4">⚑ Composite example</p>
                  )}

                  {/* What Changed */}
                  <ul className="space-y-1 mb-6">
                    {cs.what_changed.slice(0, 3).map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                        <CheckCircle className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                    {cs.what_changed.length > 3 && (
                      <li className="text-xs text-slate-500 font-mono pl-5">
                        +{cs.what_changed.length - 3} more changes
                      </li>
                    )}
                  </ul>

                  {/* Telemetry Box */}
                  <div
                    className={`bg-slate-950 border border-slate-800 p-4 font-mono text-xs rounded-lg ${telemetryBorder} transition-colors`}
                  >
                    <div className="flex border-b border-slate-800 pb-2 mb-3">
                      <span className={`${telemetryLabel} mr-2`}>System Telemetry:</span>
                      <span className="text-slate-500">
                        CS-{String(idx + 1).padStart(3, '0')}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      {metrics[0] && (
                        <div>
                          <span className="block text-slate-500 mb-1">{metrics[0].label}</span>
                          <span className={`${valueColor1} font-bold text-base flex items-center gap-1`}>
                            <Clock className="w-3 h-3" />
                            {metrics[0].value}
                          </span>
                        </div>
                      )}
                      {metrics[1] && (
                        <div>
                          <span className="block text-slate-500 mb-1">{metrics[1].label}</span>
                          <span className={`${valueColor2} font-bold text-base`}>
                            {metrics[1].value}
                          </span>
                        </div>
                      )}
                    </div>
                    <p className="text-slate-400 text-xs italic leading-relaxed">
                      {cs.outcome.headline}
                    </p>
                    <p className="text-slate-500 text-xs mt-1">Timeline: {cs.timeline}</p>
                  </div>

                  {/* Key Lesson */}
                  <div className="mt-4 border-l-2 border-cyan-700/40 pl-3">
                    <p className="text-xs text-slate-500 italic">
                      <span className="text-cyan-600 font-semibold not-italic">Lesson: </span>
                      {cs.key_lesson}
                    </p>
                  </div>

                  {/* CTA to related solution */}
                  {cs.solution_slug && (
                    <div className="mt-5" onClick={(e) => e.stopPropagation()}>
                      <Link
                        to={`/solutions/${cs.solution_slug}`}
                        className={`inline-flex items-center gap-1 text-xs font-mono ${iconColor} hover:underline`}
                      >
                        View related solution <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  )}
                </Link>
              )
            })}

            {/* Placeholder / Future Study */}
            <div className="border border-slate-800 border-dashed bg-slate-900/20 p-8 flex flex-col items-center justify-center text-center opacity-70 hover:opacity-100 transition-opacity">
              <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center mb-4">
                <Terminal className="w-6 h-6 text-slate-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Deploying Next Instance...</h3>
              <p className="text-slate-400 font-mono text-sm max-w-sm mb-6">
                We continually evaluate and document our active infrastructure. Want to be featured?
              </p>
              <Link
                to="/contact"
                className="border border-slate-600 hover:border-cyan-500 px-4 py-2 text-sm text-slate-300 hover:text-cyan-400 transition-colors rounded"
              >
                Initiate Build
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Results Disclaimer Footer */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-xs text-slate-600 font-mono text-center max-w-3xl mx-auto leading-relaxed">
            {meta.disclaimer}
          </p>
        </div>
      </section>
    </div>
  )
}
