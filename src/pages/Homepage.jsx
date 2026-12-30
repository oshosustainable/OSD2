import Hero from '../component/Hero'
import Counter from '../component/Counter'
import About from '../component/About'
import Services from '../component/Services'
import { FeaturedProjects } from '../component/Projects'
import WhyUs from '../component/WhyUs'
import Companies from '../component/Companies'
import Gallery from '../component/Gallery'
import Faqs from '../component/Faqs'
import Contact from '../component/Contact'

const Homepage = () => (
  <>
    <Hero />
    <Counter />
    <About />
    <Services />
    <FeaturedProjects />
    <WhyUs />
    <Companies />
    <Gallery />
    <Faqs />
    <Contact />
  </>
)

export default Homepage
