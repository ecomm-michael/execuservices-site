import { useParams, Navigate, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import {
  Terminal,
  CheckCircle,
  Clock,
  ArrowRight,
  ArrowLeft,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react'
import { getCaseStudyBySlug, caseStudies } from '../content/caseStudies'

function getMetrics(
  outcome: Record<string, string | number | undefined>
): { label: string; value: string | number }[] {
  const skip = new Set(['headline', 'qualitative'])
  return Object.entries(outcome)
    .filter(([k, v]) => !skip.has(k) && v !== undefined)
    .map(([k, v]) => ({
      label: k
        .replace(/_/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase()),
      value: v as string | number,
    }))
}

export default function CaseStudyDetail() {
  const { slug } = useParams<{ slug: string }>()
  const cs = getCaseStudyBySlug(slug || '')

  if (!cs) {
    return <Navigate to="/case-studies" replace />
  }

  const metrics = getMetrics(cs.outcome as unknown as Record<string, string | number | undefined>)

  // Sibling navigation
  const currentIdx = caseStudies.findIndex((c) => c.slug === cs.slug)
  const prev = currentIdx > 0 ? caseStudies[currentIdx - 1] : null
  const next = currentIdx < caseStudies.length - 1 ? caseStudies[currentIdx + 1] : null

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-50">
      <Helmet>
        <title>{cs.title} // ExecuServices</title>
        <meta name="description" content={cs.outcome.headline} />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
        <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-8">
            <Link to="/case-studies" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" />
              Execution Logs
            </Link>
            <span>/</span>
            <span className="text-slate-400 truncate max-w-xs">{cs.title}</span>
          </nav>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="bg-slate-800 text-slate-300 text-xs px-2 py-1 font-mono rounded">
              {cs.industry}
            </span>
            <span className="bg-slate-800 text-slate-300 text-xs px-2 py-1 font-mono rounded">
              {cs.size}
            </span>
            {cs.composite && (
              <span className="bg-amber-950/40 border border-amber-700/40 text-amber-400 text-xs px-2 py-1 font-mono rounded">
                ⚑ Composite Example
              </span>
            )}
          </div>

          <h1 className="text-3xl lg:text-5xl font-bold text-white tracking-tight mb-6 leading-tight">
            {cs.title}
          </h1>

          <p className="text-lg text-slate-400 max-w-3xl leading-relaxed mb-6">{cs.challenge}</p>

          {/* Timeline badge */}
          <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 border border-cyan-800 bg-cyan-950/30 px-3 py-1.5 rounded">
            <Clock className="w-3 h-3" />
            {cs.timeline}
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Main Column */}
          <div className="lg:col-span-2 space-y-14">

            {/* What Changed */}
            <section>
              <h2 className="text-lg font-bold text-white font-mono uppercase tracking-wider mb-6 pb-3 border-b border-slate-800 flex items-center gap-3">
                <span className="w-6 h-px bg-cyan-500/60" />
                What We Changed
              </h2>
              <ul className="space-y-3">
                {cs.what_changed.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* Outcome */}
            <section>
              <h2 className="text-lg font-bold text-white font-mono uppercase tracking-wider mb-6 pb-3 border-b border-slate-800 flex items-center gap-3">
                <span className="w-6 h-px bg-cyan-500/60" />
                Outcome
              </h2>

              {/* Headline */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded mb-6">
                <p className="text-white font-semibold text-base leading-relaxed mb-3">
                  {cs.outcome.headline}
                </p>
                <p className="text-slate-400 text-sm leading-relaxed">{cs.outcome.qualitative}</p>
              </div>

              {/* Metrics */}
              {metrics.length > 0 && (
                <div className="bg-slate-950 border border-slate-800 p-6 font-mono rounded">
                  <div className="text-xs text-cyan-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Terminal className="w-3 h-3" />
                    System Telemetry
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {metrics.map((m, i) => (
                      <div key={i}>
                        <span className="block text-slate-500 text-xs mb-1">{m.label}</span>
                        <span
                          className={`text-lg font-bold ${
                            i === 0 ? 'text-emerald-400' : 'text-blue-400'
                          }`}
                        >
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Key Lesson */}
            <section>
              <h2 className="text-lg font-bold text-white font-mono uppercase tracking-wider mb-6 pb-3 border-b border-slate-800 flex items-center gap-3">
                <span className="w-6 h-px bg-cyan-500/60" />
                Key Lesson
              </h2>
              <div className="flex items-start gap-4 border-l-2 border-cyan-600/40 pl-5 py-2">
                <Lightbulb className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
                <p className="text-slate-300 leading-relaxed">{cs.key_lesson}</p>
              </div>
            </section>

            {/* Disclaimer */}
            {cs.composite && (
              <div className="flex items-start gap-3 border border-amber-700/30 bg-amber-950/10 rounded px-5 py-4">
                <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <p className="text-xs text-amber-300/70 font-mono leading-relaxed">
                  {cs.disclaimer}
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Related Solution CTA */}
            {cs.solution_slug && (
              <div className="sticky top-24 bg-slate-900 border border-cyan-900/50 p-6 rounded">
                <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider mb-3">
                  Related Solution
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-5">
                  This case study demonstrates what's possible with our structured deployment approach.
                </p>
                <Link
                  to={`/solutions/${cs.solution_slug}`}
                  className="flex items-center justify-center gap-2 w-full bg-cyan-600 hover:bg-cyan-500 text-white font-mono font-bold text-xs uppercase tracking-wider py-3 px-4 transition-colors"
                >
                  View Solution Architecture
                  <ArrowRight className="w-3 h-3" />
                </Link>
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 w-full border border-slate-700 hover:border-cyan-600 text-slate-300 hover:text-cyan-400 font-mono text-xs uppercase tracking-wider py-3 px-4 transition-colors mt-3"
                >
                  Start Your Engagement
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            )}

            {/* Quick Stats */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded">
              <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-4">
                Engagement Details
              </h3>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-slate-500 text-xs font-mono">Industry</dt>
                  <dd className="text-slate-200 mt-0.5">{cs.industry}</dd>
                </div>
                <div>
                  <dt className="text-slate-500 text-xs font-mono">Team Size</dt>
                  <dd className="text-slate-200 mt-0.5">{cs.size}</dd>
                </div>
                <div>
                  <dt className="text-slate-500 text-xs font-mono">Timeline</dt>
                  <dd className="text-slate-200 mt-0.5">{cs.timeline}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Prev / Next Navigation */}
        {(prev || next) && (
          <div className="mt-20 pt-10 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6">
            {prev ? (
              <Link
                to={`/case-studies/${prev.slug}`}
                className="group flex items-start gap-4 border border-slate-800 hover:border-cyan-500/40 bg-slate-900/40 p-5 rounded transition-all"
              >
                <ArrowLeft className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 mt-0.5 shrink-0 transition-colors" />
                <div>
                  <p className="text-xs font-mono text-slate-500 mb-1 uppercase tracking-wider">Previous</p>
                  <p className="text-sm text-slate-200 group-hover:text-white transition-colors leading-snug">
                    {prev.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {next ? (
              <Link
                to={`/case-studies/${next.slug}`}
                className="group flex items-start gap-4 border border-slate-800 hover:border-cyan-500/40 bg-slate-900/40 p-5 rounded transition-all text-right md:flex-row-reverse"
              >
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 mt-0.5 shrink-0 transition-colors" />
                <div>
                  <p className="text-xs font-mono text-slate-500 mb-1 uppercase tracking-wider">Next</p>
                  <p className="text-sm text-slate-200 group-hover:text-white transition-colors leading-snug">
                    {next.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}
          </div>
        )}
      </div>
    </div>
  )
}
