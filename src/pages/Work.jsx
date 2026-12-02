import { projects } from '../data/projects'
import { Lines, useReveal } from '../components/ui'
import ProjectCard from '../components/ProjectCard'

export default function Work() {
  useReveal('work')
  return (
    <div className="page">
      <header className="phead wrap">
        <div className="eyebrow">Case studies</div>
        <h1 className="h-xl in" style={{ marginTop: 18 }}>
          <Lines lines={['Problems I’ve', <span key="s">worked <span className="serif">through</span>.</span>]} />
        </h1>
        <p className="lede reveal">Each case study follows the full arc — the problem, what research uncovered, the decisions in between, and what shipped.</p>
      </header>
      <section className="wrap" style={{ paddingBottom: 120 }}>
        <div className="wgrid">
          {projects.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}
        </div>
      </section>
    </div>
  )
}
