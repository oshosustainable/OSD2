import Contact from '../component/Contact'
import Faqs from '../component/Faqs'
import { PageHeader } from '../component/Shared'
import { img } from '../data/content'

const ContactWebpage = () => (
  <>
    <PageHeader
      title="Contact"
      text="Request a consultation or ask us about your project."
      image={img('main5.jpg')}
      pos="50% 8%"
    />
    <Contact showMap />
    <Faqs />
  </>
)

export default ContactWebpage
