import { Link } from 'react-router-dom'
import { FaInstagram, FaFacebookF, FaYoutube, FaTwitter } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <h3 className="section-title section-title--sm">Apex Fitness</h3>
          <p className="footer__text">
            Elevating performance through luxury training, expert coaching, and world-class recovery.
          </p>
        </div>

        <div>
          <h4 className="footer__heading">Quick Links</h4>
          <ul className="footer__list">
            <li><Link to="/programs">Programs</Link></li>
            <li><Link to="/membership">Membership</Link></li>
            <li><Link to="/trainers">Trainers</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer__heading">Contact</h4>
          <ul className="footer__list">
            <li>hello@apexfitness.in</li>
            <li>+91 98765 43210</li>
            <li>Bandra Kurla Complex, Mumbai, Maharashtra 400051, India</li>
          </ul>
        </div>

        <div>
          <h4 className="footer__heading">Follow</h4>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube"><FaYoutube /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><FaTwitter /></a>
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© 2026 Apex Fitness. All rights reserved.</p>
        <div className="footer__bottom-links">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
