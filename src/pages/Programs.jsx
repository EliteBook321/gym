import SectionTitle from '../components/SectionTitle'
import ProgramCard from '../components/ProgramCard'
import { programs } from '../data/siteData'

function Programs() {
  return (
    <div className="page-shell">
      <div className="container">
        <SectionTitle eyebrow="Programs" title="Training pathways for every body and ambition." description="Choose strength, cardio, mobility, or recovery-led programming with elite coaching behind every session." />
        <div className="card-grid card-grid--4">
          {programs.map((program) => (
            <ProgramCard key={program.title} {...program} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Programs
