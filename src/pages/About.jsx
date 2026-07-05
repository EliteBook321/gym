import SectionTitle from '../components/SectionTitle'

function About() {
  return (
    <div className="page-shell">
      <div className="container">
        <SectionTitle eyebrow="About Apex" title="A modern fitness studio built on discipline and design." description="We combine high-performance training with an elevated environment to create meaningful transformation." />
        <div className="content-grid">
          <article className="card content-card">
            <h3>Mission</h3>
            <p>To help ambitious people unlock strength, confidence, and longevity through world-class coaching.</p>
          </article>
          <article className="card content-card">
            <h3>Vision</h3>
            <p>To redefine luxury fitness by merging science-backed programming with a refined, welcoming experience.</p>
          </article>
          <article className="card content-card">
            <h3>History</h3>
            <p>Founded on the principles of excellence, accountability, and modern wellness, Apex has grown into a trusted community.</p>
          </article>
        </div>
      </div>
    </div>
  )
}

export default About
