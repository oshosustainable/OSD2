import { useState } from 'react'
import { LuMaximize2 } from 'react-icons/lu'
import { categories, img, projects } from '../data/content'
import Lightbox from './Lightbox'
import { ArrowLink, SectionHead } from './Shared'

const ProjectCard = ({ project, onOpen }) => (
  <button type="button" className="project-card" onClick={onOpen} aria-label={`${project.title}, ${project.category}`}>
    <span className="project-media">
      <img src={project.src} alt={`${project.title} by OSD2`} loading="lazy" style={{ objectPosition: project.pos }} />
      <span className="project-zoom"><LuMaximize2 aria-hidden="true" /></span>
    </span>
    <span className="project-meta">
      <span className="project-cat">{project.category}</span>
      <span className="project-title">{project.title}</span>
    </span>
  </button>
)

const featured = ['13.jpg', '9.jpg', '1.jpg', '6.jpg', '7.jpg'].map((id) => {
  const p = projects.find((item) => item.id === id)
  // The hero carousel has a wider view of the same project.
  return id === '13.jpg' ? { ...p, src: img('main6.jpg'), pos: '30% 50%' } : p
})

export const FeaturedProjects = () => {
  const [active, setActive] = useState(null)
  return (
    <section className="section">
      <div className="container">
        <SectionHead
          eyebrow="Portfolio"
          title="Selected projects"
          text="Work delivered for government institutions, businesses and private clients."
          action={<ArrowLink to="/projects">View all projects</ArrowLink>}
        />
        <div className="featured-grid">
          {featured.map((p, i) => (
            <ProjectCard key={p.id} project={p} onOpen={() => setActive(i)} />
          ))}
        </div>
      </div>
      <Lightbox items={featured} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </section>
  )
}

export const AllProjects = () => {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  const count = (c) => (c === 'All' ? projects.length : projects.filter((p) => p.category === c).length)

  return (
    <section className="section">
      <div className="container">
        <div className="filters" role="group" aria-label="Filter projects by sector">
          {['All', ...categories].map((c) => (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c === 'All' ? 'All projects' : c} <span>{count(c)}</span>
            </button>
          ))}
        </div>
        <div className="project-grid">
          {shown.map((p, i) => (
            <ProjectCard key={p.id} project={p} onOpen={() => setActive(i)} />
          ))}
        </div>
      </div>
      <Lightbox items={shown} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </section>
  )
}
