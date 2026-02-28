import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Terminal, Activity, ShieldCheck, Cpu, Clock, AlertTriangle, Briefcase, Zap, Search, PenTool, Rocket, Repeat, Lock, FileX } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

import heroBg from '../assets/nb/2026-02-28-16-29-01-home-hero-a.png';
import inboxOrchestrator from '../assets/nb/2026-02-28-16-57-41-home-illus-inbox-orchestrator-a.png';
import protocolPipeline from '../assets/nb/2026-02-28-16-57-41-home-illus-protocol-pipeline-a.png';
import systemsWeTouch from '../assets/nb/2026-02-28-16-57-41-home-illus-systems-we-touch-a.png';
import costGraph from '../assets/nb/2026-02-28-16-57-41-home-illus-cost-graph-b.png';
import emailbotHero from '../assets/nb/2026-02-28-17-08-06-home-real-emailbot-a.png';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>ExecuServices | Production-Grade Automation & AI for Operations</title>
        <meta name="description" content="Production-grade automations that execute real work. Stop drowning in manual tasks and upgrade your ops infrastructure." />
      </Helmet>

      <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-50">
        
        {/* HERO SECTION (Pattern Interrupt) */}
        <section className="relative pt-32 pb-20 overflow-hidden border-b border-slate-800">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center space-x-2 px-3 py-1 border border-cyan-800 bg-cyan-950/30 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-8">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span>System Online // V 2.4.1</span>
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold text-white tracking-tight mb-6">
                  What would your ops look like if <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">nothing fell through the cracks?</span>
                </h1>
                <p className="text-lg text-slate-400 mb-8 max-w-xl font-mono text-sm leading-relaxed">
                  {">"} We build production-grade automations that execute real work. Stop managing outboxes, spreadsheets, and repetitive checklists. We engineer your operation's digital infrastructure so your team can focus on what actually moves the needle.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/contact" className="inline-flex items-center space-x-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-6 py-3 font-semibold transition-colors duration-200">
                    <span>Calculate Your Lost Hours</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              
              {/* Visual Readout */}
              <div className="border border-slate-800 bg-slate-900 p-6 flex flex-col font-mono text-xs text-slate-500 shadow-2xl relative overflow-hidden">
                <img
                  src={heroBg}
                  alt="Operations command center"
                  className="absolute inset-0 w-full h-full object-cover opacity-25"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950/60 via-slate-950/40 to-slate-950/70" />
                <div className="absolute top-0 right-0 p-2 text-cyan-500/50 z-10">
                  <Activity className="w-5 h-5" />
                </div>
                <div className="flex border-b border-slate-800 pb-2 mb-4 space-x-4 relative z-10">
                  <span className="text-cyan-400">Terminal</span>
                  <span className="hover:text-slate-300 cursor-pointer">Case Studies</span>
                  <span className="hover:text-slate-300 cursor-pointer">Metrics</span>
                </div>
                <div className="space-y-3 opacity-80 decoration-slice relative z-10">
                  <p className="text-slate-400">[08:42] Manual data entry detected: <span className="text-red-400">Inefficient</span></p>
                  <p className="text-slate-400">[09:15] Extracting payload from 45 PDFs...</p>
                  <p><span className="text-emerald-400">[OK]</span> Core schemas mapped to CRM</p>
                  <p className="text-blue-400">[INFO] Optimizing workflow pipelines: 4 active</p>
                  <p><span className="text-emerald-400">[OK]</span> Cross-system sync complete</p>
                  <p className="text-yellow-400">[WARN] Manual intervention rate dropping below 1%</p>
                  <p className="mt-4"><span className="text-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]">_</span></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI OPS IN MOTION */}
        <section className="py-24 bg-slate-950 border-b border-slate-900 lg:px-8 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="border border-slate-800 bg-slate-900/60 p-6 shadow-2xl">
              <div className="grid grid-cols-2 gap-2">
                <div className="relative overflow-hidden border border-slate-700 bg-slate-950">
                  <img
                    src={emailbotHero}
                    alt="AI email operator in motion"
                    className="w-full h-full object-cover"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <div className="relative overflow-hidden border border-slate-700 bg-slate-950">
                  <img
                    src={emailbotB}
                    alt="AI email triage system"
                    className="w-full h-full object-cover"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>
              <div className="mt-4 text-xs font-mono text-slate-500">Live dispatch preview — autonomous triage, routing, and escalation.</div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">AI Ops in Motion</h2>
              <div className="h-1 w-20 bg-cyan-500 mb-6" />
              <p className="text-slate-400 max-w-xl text-lg mb-6">
                You don’t just get automation. You get an ops stack of specialized agents that execute, coordinate, and ship work without drop-offs.
              </p>
              <ul className="space-y-4 text-slate-300 font-mono text-sm">
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400">•</span>
                  <span><strong className="text-slate-100">Archer</strong> — strategic orchestration, system design, and failure-proof routing.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400">•</span>
                  <span><strong className="text-slate-100">Vain</strong> — high-context ops memory, triage, and decision-ready briefings.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400">•</span>
                  <span><strong className="text-slate-100">Coder</strong> — implementation engine, shipping new automation in days, not weeks.</span>
                </li>
              </ul>
              <div className="mt-8 border border-slate-800 bg-slate-900/40 p-4 inline-flex items-center gap-4">
                <img
                  src={inboxOrchestrator}
                  alt="Inbox orchestration map"
                  className="w-32 h-20 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="text-xs font-mono text-slate-500">Autonomous inbox orchestration — alerts, routing, and exception handling.</div>
              </div>
            </div>
          </div>
        </section>

        {/* COST OF INACTION SECTION */}
        <section className="py-24 bg-slate-950 border-b border-slate-900 lg:px-8 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">The Cost of Doing Nothing</h2>
              <div className="h-1 w-20 bg-cyan-500 mb-6" />
              <p className="text-slate-400 max-w-2xl text-lg">
                Your team isn't failing. The system is broken. Here's what you are quietly tolerating every single week.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
              <div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { 
                      stat: "12+ Hrs/Wk", 
                      title: "Lost to Inboxes", 
                      desc: "Senior operators spending premium hours filtering noise and routing vendor emails instead of driving strategy.",
                      icon: Clock
                    },
                    { 
                      stat: "30% Margin", 
                      title: "Wasted on Manual Syncs", 
                      desc: "Copying data from CRM to accounting to project management software. A tax on every new customer you win.",
                      icon: Repeat
                    },
                    { 
                      stat: "48 Hr Lag", 
                      title: "Decision Delay", 
                      desc: "Waiting for manual reports to be built means making decisions on stale data. The cost is missed opportunities and prolonged errors.",
                      icon: AlertTriangle
                    }
                  ].map((item, i) => (
                    <div key={i} className="group border border-slate-800 bg-slate-900/40 p-8 hover:bg-slate-900 flex flex-col justify-between transition-colors duration-300">
                      <div>
                        <div className="flex items-center space-x-4 mb-4">
                          <div className="p-3 bg-slate-800/50 rounded-lg group-hover:bg-cyan-900/20 transition-colors">
                            <item.icon className="w-6 h-6 text-slate-400 group-hover:text-cyan-400" />
                          </div>
                          <h3 className="text-3xl font-bold text-white">{item.stat}</h3>
                        </div>
                        <h4 className="text-xl font-semibold text-slate-200 mb-3">{item.title}</h4>
                        <p className="text-slate-400 leading-relaxed font-mono text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-8 border-t border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-6 text-slate-400 font-mono text-sm">
                    <div className="flex items-center gap-3"><span className="text-red-400">X</span> Them: Bloated Retainers</div>
                    <div className="flex items-center gap-3"><span className="text-red-400">X</span> Them: Generic Templates</div>
                    <div className="flex items-center gap-3"><span className="text-cyan-400">✓</span> Us: Custom Engineered Solutions</div>
                </div>
              </div>
              <div className="border border-slate-800 bg-slate-900/60 p-6 flex flex-col gap-4">
                <img
                  src={costGraph}
                  alt="Operational cost curve"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="text-xs font-mono text-slate-500">
                  Every manual touch compounds. Automation compresses cost and accelerates response time.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE SERVICES PREVIEW */}
        <section className="py-24 bg-slate-900 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-white mb-4">Built for Production</h2>
              <div className="h-1 w-20 bg-cyan-500 mb-6" />
              <p className="text-slate-400 max-w-2xl text-lg">
                We don't do brittle "Zapier hacks." We engineer robust architecture that handles errors gracefully and scales as you grow.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { 
                  icon: Terminal, 
                  title: "Custom Automation Pipelines", 
                  desc: "API bridges connecting disjointed SaaS tools with full error handling and logging. Not a template.",
                  link: "/services" 
                },
                { 
                  icon: Cpu, 
                  title: "Generative AI Workflows", 
                  desc: "Structured LLM integrations to process unstructured inputs (PDFs, emails) into usable data fields.",
                  link: "/services" 
                },
                { 
                  icon: ShieldCheck, 
                  title: "Secure Operations", 
                  desc: "Enterprise-grade practices. We don't poke holes in your infrastructure; we adhere to SOC2 principles.",
                  link: "/services" 
                }
              ].map((feature, i) => (
                <Link to={feature.link} key={i} className="group border border-slate-800 bg-slate-950 p-6 hover:border-cyan-500/50 transition-colors duration-300 flex flex-col h-full">
                  <feature.icon className="w-8 h-8 text-cyan-400 mb-6 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-slate-400 text-sm font-mono leading-relaxed mb-6 flex-grow">{feature.desc}</p>
                  <div className="flex items-center text-cyan-500 text-sm font-semibold uppercase tracking-wider group-hover:text-cyan-400">
                    <span>Explore Capability</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SYSTEMS WE INTEGRATE */}
        <section className="py-24 bg-slate-950 border-b border-slate-900">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Systems We Integrate</h2>
              <div className="h-1 w-20 bg-cyan-500 mb-6" />
              <p className="text-slate-400 max-w-xl text-lg mb-6">
                We stitch together the operational stack you already pay for — without brittle connectors or copy-paste chaos.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-slate-300 font-mono text-sm">
                {["Google Workspace", "Slack & Teams", "HubSpot & CRMs", "Accounting & Billing", "Project Management", "Docs & Contracts"].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-cyan-400">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-slate-800 bg-slate-900/60 p-6">
              <img
                src={systemsWeTouch}
                alt="Systems integration map"
                className="w-full h-auto object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </section>

        {/* SOLUTIONS PREVIEW (Top 6) */}
        <section className="py-24 bg-slate-950 border-b border-slate-900 relative">
           <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 opacity-50" />
           <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-4">The Solutions Hub</h2>
                <div className="h-1 w-20 bg-blue-500 mb-6" />
                <p className="text-slate-400 max-w-2xl text-lg">
                  What are you tolerating that you shouldn't be? Find the specific workflow causing friction.
                </p>
              </div>
              <Link to="/solutions" className="inline-flex items-center space-x-2 border border-slate-700 hover:border-slate-500 bg-slate-900/50 px-6 py-3 font-mono text-sm transition-colors duration-200 whitespace-nowrap">
                <span>View The Full Hub</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: "Executive Inbox Zero", slug: "executive-inbox-zero", problem: "Triage 200+ emails automatically.", icon: Briefcase },
                { name: "Decision-Ready Reporting", slug: "decision-ready-reporting", problem: "Live KPI dashboards, no 48hr lag.", icon: Activity },
                { name: "AI Executive Assistant Layer", slug: "ai-executive-assistant-layer", problem: "Automate scheduling & meeting prep.", icon: Zap },
                { name: "Ops Runbook Automation", slug: "ops-runbook-automation", problem: "Self-executing Standard Ops Proc.", icon: FileX },
                { name: "Client Communication Engine", slug: "client-communication-engine", problem: "Scale personal follow-ups safely.", icon: Rocket },
                { name: "Hiring & Onboarding System", slug: "hiring-and-onboarding-system", problem: "Structured screening & 90-day tracks.", icon: Terminal },
                { name: "Vendor & Contract Command Center", slug: "vendor-and-contract-command-center", problem: "Track SLAs, spend, and renewals instantly.", icon: Zap }
              ].map((sol, i) => (
                <Link to={`/solutions/${sol.slug}`} key={i} className="group flex items-start space-x-4 p-5 border border-slate-800 bg-slate-900/30 hover:bg-slate-800/50 transition-colors duration-200">
                  <div className="mt-1 p-2 bg-slate-800 rounded text-cyan-400 group-hover:bg-cyan-900/30">
                    <sol.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-200 group-hover:text-cyan-300 transition-colors">{sol.name}</h3>
                    <p className="text-sm font-mono text-slate-500 mt-1">{sol.problem}</p>
                  </div>
                </Link>
              ))}
            </div>
           </div>
        </section>

        {/* HOW IT WORKS (Protocol) */}
        <section className="py-24 bg-slate-900 border-b border-slate-800 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/30 via-slate-900/70 to-slate-900" />
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
             <div className="mb-16 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">Execution Protocol</h2>
              <div className="h-1 w-20 bg-cyan-500 mx-auto mb-6" />
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                The proven four-phase pipeline we use to transition a messy, manual workflow into a silent, systematic engine.
              </p>
            </div>

            <div className="mb-12 border border-slate-800 bg-slate-950/70 p-4">
              <img
                src={protocolPipeline}
                alt="Execution protocol pipeline"
                className="w-full h-auto object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
              {/* Connector line (hidden on mobile) */}
              <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-800 z-0" />
              
              {[
                { step: "01", name: "Audit & Scope", desc: "We map the exact path of the data, list the friction points, and define precise parameters. No guesswork.", icon: Search },
                { step: "02", name: "Architecture Design", desc: "Drafting the data schema and API bridges. We anticipate edge cases and design error-handling before writing code.", icon: PenTool },
                { step: "03", name: "Build & Deploy", desc: "Custom deployment using secure connections. We test with historical data first to ensure production readiness.", icon: Rocket },
                { step: "04", name: "Instrument & Iterate", desc: "We monitor the telemetry for 30 days. We adjust logic based on real-world variances to ensure unbreakable resilience.", icon: Activity }
              ].map((phase, i) => (
                <div key={i} className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-slate-950 border-2 border-cyan-800 rounded-full flex items-center justify-center text-cyan-400 font-mono text-xl font-bold mb-6 shadow-[0_0_15px_rgba(8,145,178,0.2)]">
                     {phase.step}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{phase.name}</h3>
                  <p className="text-sm text-slate-400 font-mono leading-relaxed px-2">{phase.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROOF / TELEMETRY & TRUST SIGNALS */}
        <section className="py-24 bg-slate-950 border-b border-slate-900">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Case Studies</h2>
              <div className="h-1 w-20 bg-emerald-500 mb-6" />
              <p className="text-slate-400 mb-8 text-lg">
                We believe in proof, not promises. Track our impact via concrete outcomes. (We use composite case studies to fiercely protect our clients' proprietary workflows.)
              </p>
              
              <div className="space-y-6">
                <div className="p-6 border border-slate-800 bg-slate-900/50 hover:bg-slate-900 transition-colors">
                  <span className="text-emerald-400 text-xs font-mono uppercase tracking-wider block mb-2">Professional Services</span>
                  <h4 className="text-xl font-bold text-slate-200 mb-2">12 Hrs/Week Reclaimed</h4>
                  <p className="text-slate-400 font-mono text-sm mb-4">Automated prioritization routing allowed 3 partners to stop managing inbox chaos at 10 PM.</p>
                  <Link to="/case-studies" className="text-cyan-400 hover:text-cyan-300 font-mono text-sm inline-flex items-center">Read Case Study <ArrowRight className="w-4 h-4 ml-1"/></Link>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-8 rounded-sm">
               <h3 className="text-xl font-bold text-white mb-6 flex items-center"><Lock className="w-5 h-5 mr-3 text-cyan-500"/> Trust Security Clearances</h3>
               <ul className="space-y-6 font-mono text-sm text-slate-400">
                 <li className="flex items-start">
                   <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 mr-3" />
                   <div>
                     <strong className="text-slate-200 block mb-1">We don't build toys.</strong>
                     No brittle "no-code" prototypes disguised as enterprise solutions. We write robust pipeline logic that alerts you when upstream APIs change.
                   </div>
                 </li>
                 <li className="flex items-start">
                   <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 mr-3" />
                   <div>
                     <strong className="text-slate-200 block mb-1">Typed schemas, not hallucinated text.</strong>
                     Our AI integrations are boxed in. We use typed schemas and confidence thresholds. If the AI is unsure, it routes to a human.
                   </div>
                 </li>
                 <li className="flex items-start">
                   <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 mr-3" />
                   <div>
                     <strong className="text-slate-200 block mb-1">Your data stays yours.</strong>
                     We architect around zero-persistence where possible. We orchestrate data flow—we don't hoard your proprietary information.
                   </div>
                 </li>
               </ul>
            </div>

          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-24 bg-slate-900 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-900/20 blur-[100px] rounded-full point-events-none" />
          <div className="max-w-3xl mx-auto px-6 relative z-10">
            <h2 className="text-4xl font-bold text-white mb-6">Stop managing the system. Start scaling the business.</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto font-mono text-sm leading-relaxed">
              Let's find the one workflow eating the most hours. In 30 minutes, we'll map your friction points and tell you exactly what is automatable.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="inline-flex items-center space-x-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 font-bold text-lg transition-colors duration-200 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                <span>Map Your Opportunity</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <p className="mt-6 text-xs text-slate-500 font-mono">No pressure. No fluff. Just a technical feasibility diagnostic.</p>
          </div>
        </section>

      </div>
    </>
  );
}