import { FiInstagram, FiFacebook, FiLinkedin } from 'react-icons/fi'

function TrainerCard({ name, role, experience, specialty, certs, image }) {
  return (
    <article className="card trainer-card">
      <div className="trainer-card__image-wrap">
        {image ? <img src={image} alt={name} loading="lazy" /> : <div className="trainer-card__avatar">{name.charAt(0)}</div>}
      </div>
      <h3 className="trainer-card__name">{name}</h3>
      <p className="trainer-card__role">{role}</p>
      <p className="trainer-card__meta">{experience} • {specialty}</p>
      <div className="trainer-card__certs">
        {certs.map((cert) => (
          <span key={cert}>{cert}</span>
        ))}
      </div>
      <div className="social-links trainer-card__socials">
        <a href="#" aria-label="Instagram"><FiInstagram /></a>
        <a href="#" aria-label="Facebook"><FiFacebook /></a>
        <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
      </div>
    </article>
  )
}

export default TrainerCard
