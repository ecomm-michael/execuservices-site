import { Outlet } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Nav from './Nav'
import Footer from './Footer'

export default function SiteLayout() {
  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-300 selection:bg-cyan-900 selection:text-cyan-50">
      <Helmet>
        <html className="bg-slate-950" lang="en" />
        <meta name="robots" content="index,follow" />
        <link rel="canonical" href="https://execuservices.com/" />
      </Helmet>

      <Nav />

      <main className="relative w-full">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}