import SectionTitle from '../components/SectionTitle'
import PricingCard from '../components/PricingCard'
import { memberships } from '../data/siteData'

function Membership() {
  return (
    <div className="page-shell">
      <div className="container">
        <SectionTitle eyebrow="Membership" title="Choose a membership that matches your pace and ambition." description="Flexible plans with premium access, recovery support, and expert coaching." />
        <div className="card-grid card-grid--3">
          {memberships.map((membership) => (
            <PricingCard key={membership.name} {...membership} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Membership
