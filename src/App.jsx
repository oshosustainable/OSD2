import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import Upbutton from './component/Upbutton'
import Homepage from './pages/Homepage'
import AboutWebpage from './pages/AboutWebpage'
import ProjectsWebpage from './pages/ProjectsWebpage'
import CareerWebpage from './pages/CareerWebpage'
import ContactWebpage from './pages/ContactWebpage'
import NotFound from './pages/NotFound'
import seo from './data/seo.json'

// Accepts "/about/", "/about.html" and the legacy "/home" URL.
const normalize = (pathname) => {
  const clean = pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/'
  return clean === '/home' || clean === '/index' ? '/' : clean
}

const setAttr = (selector, name, value) => document.querySelector(selector)?.setAttribute(name, value)

const applyMeta = (route) => {
  const page = seo.pages[route]
  if (!page) {
    document.title = 'Page not found | OSD2'
    return
  }
  const url = seo.siteUrl + route
  document.title = page.title
  setAttr('meta[name="description"]', 'content', page.description)
  setAttr('link[rel="canonical"]', 'href', url)
  setAttr('meta[property="og:title"]', 'content', page.title)
  setAttr('meta[property="og:description"]', 'content', page.description)
  setAttr('meta[property="og:url"]', 'content', url)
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
        {Object.entries(seo.pages).map(([route, { file }]) => (
          <Route key={route} path={`/${file}`} element={<Navigate to={route} replace />} />
        ))}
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
    applyMeta(normalize(pathname))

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
