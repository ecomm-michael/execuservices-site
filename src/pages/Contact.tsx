import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Terminal, Send, Calendar, Mail } from 'lucide-react'

const BOOKING_URL = import.meta.env.VITE_BOOKING_URL || 'mailto:hello@execuservices.com';

export default function Contact() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-50">
      <Helmet>
        <title>Initiate Deployment // ExecuServices</title>
        <meta
          name="description"
          content="Book a call to discuss secure automation and AI integrations for your workflows."
        />
      </Helmet>

      {/* Header Section */}
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 border border-cyan-800 bg-cyan-950/30 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-8">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>Deployment Intake</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Execute a <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">strategic build.</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl font-mono text-sm">
            {">"} Tell us what workflow is eating time (or causing mistakes). We’ll map leverage, risk, and a practical build plan.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-24 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left Col: Contact Info */}
            <div className="space-y-8">
               <div className="mb-12">
                  <h2 className="text-3xl font-bold text-white mb-4">Direct Channels</h2>
                  <div className="h-1 w-20 bg-cyan-500" />
               </div>

               <div className="group border border-slate-800 bg-slate-900/50 p-8 hover:border-cyan-500/50 transition-colors duration-300 flex items-start space-x-6 relative overflow-hidden">
                 <div className="w-12 h-12 shrink-0 rounded bg-slate-800 border-2 border-slate-700 flex items-center justify-center group-hover:border-cyan-500 transition-colors z-10">
                   <Mail className="w-5 h-5 text-slate-400 group-hover:text-cyan-400" />
                 </div>
                 <div className="relative z-10">
                   <h3 className="text-xl font-bold text-white mb-2">Email Endpoint</h3>
                   <p className="text-slate-400 font-mono text-sm mb-4">For general inquiries and preliminary technical questions.</p>
                   <a href="mailto:hello@execuservices.com" className="text-cyan-500 hover:text-cyan-400 font-mono text-sm inline-flex items-center space-x-2">
                     <span>hello@execuservices.com</span>
                     <Send className="w-3 h-3" />
                   </a>
                 </div>
               </div>

               <div className="group border border-slate-800 bg-slate-900/50 p-8 hover:border-emerald-500/50 transition-colors duration-300 flex items-start space-x-6 relative overflow-hidden">
                 <div className="w-12 h-12 shrink-0 rounded bg-slate-800 border-2 border-slate-700 flex items-center justify-center group-hover:border-emerald-500 transition-colors z-10">
                   <Calendar className="w-5 h-5 text-slate-400 group-hover:text-emerald-400" />
                 </div>
                 <div className="relative z-10">
                   <h3 className="text-xl font-bold text-white mb-2">Discovery Protocol</h3>
                   <p className="text-slate-400 font-mono text-sm mb-4">Schedule a 30-minute architectural review of your current systems.</p>
                   <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-emerald-500 hover:text-emerald-400 font-mono text-sm inline-flex items-center space-x-2">
                     <span>Initialize Booking</span>
                     <Calendar className="w-3 h-3" />
                   </a>
                 </div>
               </div>
            </div>

            {/* Right Col: Prep Box */}
            <div className="border border-slate-700 bg-slate-900 p-8 shadow-2xl relative font-mono text-sm">
               <div className="absolute top-0 right-0 p-4 text-cyan-500/50">
                 <Terminal className="w-6 h-6" />
               </div>
               <div className="flex border-b border-slate-800 pb-4 mb-8 space-x-4">
                 <span className="text-cyan-400">Preparation.md</span>
               </div>
               
               <h3 className="text-lg font-bold text-white mb-6"># Pre-Flight Checklist</h3>
               <p className="text-slate-400 mb-6 leading-relaxed">
                 Before our consultation, please gather data on the following vectors to ensure an efficient technical assessment:
               </p>

               <ul className="space-y-6 text-slate-300">
                 <li className="flex items-start">
                   <span className="text-cyan-500 mr-3 mt-1">▹</span>
                   <div>
                     <span className="block text-white font-bold mb-1">Current Stack Architecture</span>
                     <span className="text-slate-500">Which SaaS platforms, databases, and APIs are currently active in this workflow?</span>
                   </div>
                 </li>
                 <li className="flex items-start">
                   <span className="text-emerald-500 mr-3 mt-1">▹</span>
                   <div>
                     <span className="block text-white font-bold mb-1">Friction Vectors</span>
                     <span className="text-slate-500">Identify the specific manual steps causing delay, errors, or significant resource expenditure.</span>
                   </div>
                 </li>
                 <li className="flex items-start">
                   <span className="text-purple-500 mr-3 mt-1">▹</span>
                   <div>
                     <span className="block text-white font-bold mb-1">Security Constraints</span>
                     <span className="text-slate-500">Are there specific compliance requirements (HIPAA, SOC2, GDPR) we must adhere to during deployment?</span>
                   </div>
                 </li>
               </ul>

               <div className="mt-12 bg-slate-950 p-4 border border-slate-800 rounded">
                 <p className="text-slate-500 italic">"The clearer the problem definition, the more precise the automation script."</p>
               </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}