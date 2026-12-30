const images = import.meta.glob(
  ['../component/images/**/*.{jpg,jpeg,png}', '!../component/images/faqs.png', '!../component/images/logo.jpg'],
  {
  eager: true,
  import: 'default',
})

export const img = (path) => images[`../component/images/${path}`]

export const company = {
  short: 'OSD2',
  name: 'Osho Sustainable Designers & Developers',
  legal: 'Osho Sustainable Designers and Developers Pvt. Ltd.',
  address: 'Banasthali, Kathmandu, Nepal',
  email: 'osddevelopers@gmail.com',
  phone: '+977 9851246689',
  phoneHref: 'tel:+9779851246689',
  whatsapp: 'https://wa.me/9779851246689',
  formAction: 'https://formsubmit.co/osddevelopers@gmail.com',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1765.895975776091!2d85.2966706!3d27.7237092!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190034e7aba9%3A0x8c624d2bfd4c39d4!2sOsho%20Sustainable%20Designers%20and%20Developers%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1743583953491!5m2!1sen!2snp',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Osho+Sustainable+Designers+and+Developers+Pvt.+Ltd.+Kathmandu',
}

export const socials = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/suresh-paudyal-9304424b/' },
  { id: 'whatsapp', label: 'WhatsApp', href: company.whatsapp },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100054236540392' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/suresh.p1/' },
]

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/career', label: 'Careers' },
  { to: '/contacts', label: 'Contact' },
]

export const slides = [
  { src: img('main1.jpg'), title: 'Chitwan District Court', sector: 'Public & Institutional', pos: '70% 50%' },
  { src: img('main6.jpg'), title: 'Dipayal High Court', sector: 'Public & Institutional', pos: '50% 60%' },
  { src: img('main4.jpg'), title: 'Education Development Directorate', sector: 'Public & Institutional', pos: '50% 45%' },
  { src: img('main7.jpg'), title: 'Department of Road, Butwal', sector: 'Public & Institutional', pos: '50% 50%' },
  { src: img('main5.jpg'), title: 'Naxal Apartment', sector: 'Residential', pos: '50% 35%' },
  { src: img('main2.jpg'), title: 'Nandani Dairy and Restaurant', sector: 'Commercial', pos: '50% 50%' },
  { src: img('main3.jpg'), title: 'Itahari Road Project', sector: 'Infrastructure', pos: '50% 50%' },
]

export const stats = [
  { value: 1000, label: 'Designs' },
  { value: 10, label: 'Constructions' },
  { value: 150, label: 'Interiors' },
  { value: 10, label: 'Years of experience' },
]

const PUBLIC = 'Public & Institutional'
const COMMERCIAL = 'Commercial'
const RESIDENTIAL = 'Residential'

export const categories = [PUBLIC, COMMERCIAL, RESIDENTIAL]

const project = (file, title, category, pos = '50% 50%') => ({
  id: file,
  src: img(`projects/${file}`),
  title,
  category,
  pos,
})

export const projects = [
  project('13.jpg', 'Dipayal High Court', PUBLIC, '50% 40%'),
  project('1.jpg', 'Agriculture Development Bank', COMMERCIAL, '50% 35%'),
  project('9.jpg', 'Residence at Raniban', RESIDENTIAL),
  project('3.jpg', 'Chitwan District Court', PUBLIC),
  project('6.jpg', 'Hotel Mystic', COMMERCIAL, '50% 40%'),
  project('2.jpeg', 'Residence at Baluwatar', RESIDENTIAL),
  project('5.jpg', 'Education Development Directorate', PUBLIC, '50% 55%'),
  project('7.jpg', 'Apartment at Naagpokhari', RESIDENTIAL),
  project('4.jpg', 'Commercial Complex at Samakhushi', COMMERCIAL),
  project('10.jpg', 'Residential Bungalow', RESIDENTIAL, '50% 45%'),
  project('8.jpg', 'Nandani Dairy and Restaurant', COMMERCIAL),
  project('11.jpg', 'Residence', RESIDENTIAL),
  project('12.jpg', 'Warehouse', COMMERCIAL, '50% 45%'),
  project('14.jpg', 'Residence', RESIDENTIAL),
  project('16.jpg', 'Residence', RESIDENTIAL),
  project('15.jpg', 'Residence', RESIDENTIAL),
  project('18.jpg', 'Residence', RESIDENTIAL),
  project('17.jpg', 'Residence', RESIDENTIAL),
  project('19.jpg', 'Residence', RESIDENTIAL),
  project('20.jpg', 'Residence', RESIDENTIAL),
]

export const gallery = [
  { src: img('galary5.jpg'), title: 'Tourism master plan visualisation' },
  { src: img('galary8.jpg'), title: 'Reinforcement works on site' },
  { src: img('galary9.jpg'), title: 'Institutional building design' },
  { src: img('galary2.jpg'), title: 'Building under construction' },
  { src: img('galary7.jpg'), title: 'Architectural visualisation' },
  { src: img('galary10.jpg'), title: 'Concrete works on site' },
  { src: img('galary1.jpg'), title: 'Project presentation and review' },
  { src: img('galary6.jpg'), title: 'Structural frame under construction' },
  { src: img('galary3.jpg'), title: 'Site master plan visualisation' },
  { src: img('galary4.jpg'), title: 'Residential building under construction' },
]

export const clients = [
  { src: img('clients/court.png'), name: 'Supreme Court of Nepal' },
  { src: img('clients/socialdev.png'), name: 'Ministry of Social Development, Bagmati Province' },
  { src: img('clients/adbl.png'), name: 'Agricultural Development Bank Ltd.' },
  { src: img('clients/mbbl.png'), name: 'Muktinath Bikas Bank Limited' },
  { src: img('clients/buddha.png'), name: 'Buddha Air' },
  { src: img('clients/swiss.png'), name: 'Swisscontact' },
  { src: img('clients/daraz.png'), name: 'Daraz' },
]

export const services = [
  {
    icon: 'build',
    title: 'Design and Build',
    text: 'From concept to completion, we provide seamless design and construction services, ensuring every project is delivered on time, within budget, and to the highest standards of quality.',
  },
  {
    icon: 'supervise',
    title: 'Design and Supervision',
    text: 'We offer expert design services coupled with professional supervision to ensure your project is executed precisely as envisioned.',
  },
  {
    icon: 'interior',
    title: 'Interior Design and Build',
    text: 'Our interior design and build services create functional, stylish, and personalized spaces that reflect your unique taste and lifestyle.',
  },
  {
    icon: 'interiorSupervise',
    title: 'Interior Design and Supervision',
    text: 'We provide end-to-end interior design solutions with meticulous supervision to bring your dream interiors to life.',
  },
  {
    icon: 'green',
    title: 'Green, Energy-Efficient, and Sustainable Design',
    text: 'Sustainability is at the core of our philosophy. We integrate eco-friendly materials, energy-efficient systems, and green building practices to create spaces that are kind to the planet.',
  },
  {
    icon: 'vastu',
    title: 'Vastu Sastra',
    text: 'Our designs incorporate the ancient principles of Vastu Sastra to create harmonious and balanced living and working environments.',
  },
  {
    icon: 'valuation',
    title: 'Property Valuation',
    text: 'We offer professional property valuation services to help you make informed decisions about your real estate investments.',
  },
  {
    icon: 'survey',
    title: 'Topographical Survey',
    text: 'Our team conducts detailed topographical surveys to provide accurate data for planning and design, ensuring your project is built on a solid foundation.',
  },
]

export const reasons = [
  {
    icon: 'leaf',
    title: 'Sustainable Solutions',
    text: 'We prioritize eco-friendly designs and sustainable development practices.',
  },
  {
    icon: 'support',
    title: 'Reliable Support',
    text: 'Dedicated customer support to guide you at every stage of your project.',
  },
  {
    icon: 'eco',
    title: 'Eco-Conscious',
    text: 'We integrate sustainable practices that minimize environmental impact and promote a healthier planet.',
  },
  {
    icon: 'time',
    title: 'Efficient Delivery',
    text: 'Our processes ensure quick turnaround times while maintaining high-quality standards.',
  },
]

export const faqs = [
  {
    q: 'What services does your company provide in construction and design?',
    a: 'Our company offers a comprehensive range of services including architectural design, construction management, project planning, structural engineering, civil works, interior design, and landscaping. We handle both residential and commercial projects with a focus on quality and timely delivery.',
  },
  {
    q: 'How can I get a project quote or consultation?',
    a: 'To get a project quote or consultation, simply reach out to us via our contact page or call our office. We will schedule a meeting to discuss your requirements and provide a tailored solution that fits your budget and project needs.',
  },
  {
    q: 'How do you ensure the quality of construction in your projects?',
    a: 'We follow strict quality control measures by using high-grade materials, conducting regular site inspections, and ensuring compliance with local building codes and standards. Our team of experienced professionals ensures that every project is executed to perfection.',
  },
  {
    q: 'What steps do you take to ensure safety at construction sites?',
    a: 'Safety is a top priority in all our projects. We follow rigorous safety protocols, provide proper training for our workers, use safety equipment, and conduct regular safety audits to minimize risks and prevent accidents on site.',
  },
  {
    q: 'How do you handle project timelines and deadlines?',
    a: 'We use efficient project management techniques to ensure that projects are completed on schedule. Our team carefully plans every phase of construction, anticipates potential delays, and works diligently to meet deadlines, ensuring minimal disruption to your project.',
  },
]
