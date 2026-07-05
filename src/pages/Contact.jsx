import SectionTitle from '../components/SectionTitle'

function Contact() {
  return (
    <div className="page-shell">
      <div className="container contact-grid">
        <div>
          <SectionTitle eyebrow="Contact" title="Let’s build your next chapter together." description="Reach out for memberships, coaching, or a private tour of the studio." align="left" />
          <form className="card form-card">
            <label>
              Name
              <input type="text" placeholder="Your name" />
            </label>
            <label>
              Email
              <input type="email" placeholder="Your email" />
            </label>
            <label>
              Message
              <textarea rows="5" placeholder="How can we help?" />
            </label>
            <button type="submit" className="button button--primary">Send Message</button>
          </form>
        </div>

        <div className="card contact-card">
          <h3>Visit the Studio</h3>
          <p>Bandra Kurla Complex, Mumbai, Maharashtra 400051, India</p>
          <p>hello@apexfitness.in</p>
          <p>+91 98765 43210</p>
          <div className="contact-card__map">Google Map Placeholder</div>
        </div>
      </div>
    </div>
  )
}

export default Contact
