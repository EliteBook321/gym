import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'

function BMI() {
  const [form, setForm] = useState({ height: '', weight: '', age: '', gender: 'Female' })
  const [result, setResult] = useState(null)

  const calculateBMI = (event) => {
    event.preventDefault()
    const heightInMeters = Number(form.height) / 100
    const weight = Number(form.weight)
    const bmi = weight / (heightInMeters * heightInMeters)
    setResult(bmi)
  }

  const getRecommendation = (bmi) => {
    if (bmi < 18.5) return 'Consider a nutrition-focused plan and strength support.'
    if (bmi < 25) return 'You are in an excellent range. Maintain your routine.'
    if (bmi < 30) return 'A balanced strength and cardio plan would be ideal.'
    return 'A personalized coaching plan can help support sustainable progress.'
  }

  return (
    <div className="page-shell">
      <div className="container bmi-grid">
        <div>
          <SectionTitle eyebrow="BMI Calculator" title="Understand your body metrics with clarity." description="A quick overview that can support your training and nutrition decisions." align="left" />
          <form className="card form-card" onSubmit={calculateBMI}>
            <label>
              Height (cm)
              <input type="number" value={form.height} onChange={(e) => setForm({ ...form, height: e.target.value })} required />
            </label>
            <label>
              Weight (kg)
              <input type="number" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} required />
            </label>
            <label>
              Age
              <input type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} required />
            </label>
            <label>
              Gender
              <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
              </select>
            </label>
            <button type="submit" className="button button--primary">Calculate BMI</button>
          </form>
        </div>

        <div className="card result-card">
          <h3>Your Result</h3>
          {result ? (
            <>
              <p className="result-card__value">{result.toFixed(1)}</p>
              <p>{getRecommendation(result)}</p>
            </>
          ) : (
            <p>Enter your metrics to receive your body range and a recommendation.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default BMI
