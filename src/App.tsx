import { Navigate, Route, Routes } from 'react-router-dom'
import SiteLayout from './components/SiteLayout'

import Home from './pages/Home'

import Services from './pages/Services'
import CaseStudies from './pages/CaseStudies'
import About from './pages/About'
import Contact from './pages/Contact'

// Solutions Hub
import SolutionsHub from './pages/solutions/SolutionsHub'

// Solution Detailed Pages
import SolutionDetail from './pages/solutions/SolutionDetail'

// Case Study Detail Page
import CaseStudyDetail from './pages/CaseStudyDetail'


export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        
        <Route path="/services" element={<Services />} />
        
        {/* Solutions Routes */}
        <Route path="/solutions" element={<SolutionsHub />} />
        <Route path="/solutions/:slug" element={<SolutionDetail />} />

        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}