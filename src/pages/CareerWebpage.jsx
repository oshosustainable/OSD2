import Career from '../component/Career'
import { PageHeader } from '../component/Shared'
import { img } from '../data/content'

const CareerWebpage = () => (
  <>
    <PageHeader
      title="Careers"
      text="Opportunities in architecture, engineering and construction."
      image={img('galary6.jpg')}
      pos="50% 40%"
    />
    <Career />
  </>
)

export default CareerWebpage
