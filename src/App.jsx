import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import Upbutton from './component/Upbutton'
import Homepage from './pages/Homepage'
import AboutWebpage from './pages/AboutWebpage'
import ProjectsWebpage from './pages/ProjectsWebpage'
import CareerWebpage from './pages/CareerWebpage'
import ContactWebpage from './pages/ContactWebpage'
import NotFound from './pages/NotFound'

const titles = {
  '/about': 'About Us',
  '/projects': 'Projects',
  '/career': 'Careers',
  '/contacts': 'Contact',
}

const App = () => (
  <BrowserRouter>
    <RedirectHandler />
    <RouteEffects />
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main id="main">
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/home" element={<Homepage />} />
        <Route path="/about" element={<AboutWebpage />} />
        <Route path="/projects" element={<ProjectsWebpage />} />
        <Route path="/career" element={<CareerWebpage />} />
        <Route path="/contacts" element={<ContactWebpage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
    <Upbutton />
  </BrowserRouter>
)

const RouteEffects = () => {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const page = titles[pathname.replace(/\/$/, '')]
    document.title = page
      ? `${page} | OSD2`
      : 'OSD2 | Osho Sustainable Designers & Developers'

    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

// Redirect handler to fix refresh issue on GitHub Pages
const RedirectHandler = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const redirectPath = params.get('redirect')

    if (redirectPath && redirectPath.startsWith('/') && !redirectPath.startsWith('//')) {
      navigate(redirectPath, { replace: true })
    }
  }, [navigate])

  return null
}

export default App
