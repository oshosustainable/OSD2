import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import { stats } from '../data/content'

const Counter = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <section className="stats" ref={ref} aria-label="Company overview">
      <dl className="container stats-grid">
        {stats.map(({ value, label }) => (
          <div className="stat" key={label}>
            <dt>{label}</dt>
            <dd aria-label={`${value}+`}>
              <span aria-hidden="true">
                {inView ? <CountUp end={value} duration={1.8} separator="," /> : value.toLocaleString('en-US')}
                <span className="stat-plus">+</span>
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default Counter
