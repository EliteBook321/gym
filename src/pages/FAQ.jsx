import SectionTitle from '../components/SectionTitle'

const faqs = [
  {
    question: 'Do you offer trial memberships?',
    answer: 'Yes. We offer short introductory memberships so you can experience the studio before committing.',
  },
  {
    question: 'Is personal training included?',
    answer: 'Personal training is available as an add-on or included with select memberships.',
  },
  {
    question: 'What is the best time to visit?',
    answer: 'We are open early morning through late evening and support both busy professionals and athletes.',
  },
]

function FAQ() {
  return (
    <div className="page-shell">
      <div className="container">
        <SectionTitle eyebrow="FAQ" title="Everything you need to know before your first visit." description="Browse the most common questions about memberships, classes, and coaching." align="left" />
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question} className="card faq-item">
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FAQ
