import { Outlet, useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Nav from './Nav'
import Footer from './Footer'
import Breadcrumbs from './Breadcrumbs'

export default function SiteLayout() {
  const location = useLocation()
  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-300 selection:bg-cyan-900 selection:text-cyan-50 flex flex-col">
      <Helmet>
        <html className="bg-slate-950" lang="en" />
        <meta name="robots" content="index,follow" />
        <link rel="canonical" href="https://execuservices.net/" />
      </Helmet>

      <Nav />
      {location.pathname !== '/' && <Breadcrumbs />}

      <main className="relative w-full flex-grow">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
