import SectionTitle from '../components/SectionTitle'
import TrainerCard from '../components/TrainerCard'
import { trainers } from '../data/siteData'

function Trainers() {
  return (
    <div className="page-shell">
      <div className="container">
        <SectionTitle eyebrow="Trainers" title="Our coaching team brings elite knowledge and a personal touch." description="Every trainer is committed to helping you perform at your best, from day one to breakthrough milestones." />
        <div className="card-grid card-grid--4">
          {trainers.map((trainer) => (
            <TrainerCard key={trainer.name} {...trainer} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Trainers
