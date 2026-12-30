import { AllProjects } from '../component/Projects'
import { CallToAction, PageHeader } from '../component/Shared'
import { img } from '../data/content'

const ProjectsWebpage = () => (
  <>
    <PageHeader
      title="Projects"
      text="A selection of our public, commercial and residential work."
      image={img('main6.jpg')}
      pos="50% 55%"
    />
    <AllProjects />
    <CallToAction />
  </>
)

export default ProjectsWebpage
