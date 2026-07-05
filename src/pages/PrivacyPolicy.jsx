import SectionTitle from '../components/SectionTitle'

function PrivacyPolicy() {
  return (
    <div className="page-shell">
      <div className="container content-page">
        <SectionTitle eyebrow="Privacy Policy" title="Your privacy matters to us." description="We handle your personal information responsibly and transparently." align="left" />
        <p>We collect only the information needed to deliver a smooth membership experience, including contact details and wellness preferences.</p>
        <p>Information is used to respond to inquiries, manage accounts, and improve our services. We do not sell personal data to third parties.</p>
      </div>
    </div>
  )
}

export default PrivacyPolicy
