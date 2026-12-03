import { useState, useEffect } from 'react'
import { Search, Calendar, Users, ChevronDown } from 'lucide-react'
import { destinations } from '../data/destinations'
import './EnquiryPanel.css'

export default function EnquiryPanel({ currentDest }) {
  const [form, setForm] = useState({
    destination: currentDest?.name || '',
    date: '',
    travellers: '2',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError]         = useState('')
  // Track if user has manually changed the destination
  const [userPicked, setUserPicked] = useState(false)

  // Auto-sync destination when carousel changes (unless user manually picked one)
  useEffect(() => {
    if (!userPicked && currentDest?.name) {
      setForm(f => ({ ...f, destination: currentDest.name }))
    }
  }, [currentDest, userPicked])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.destination) {
      setError('Please select a destination.')
      return
    }
    if (!form.date) {
      setError('Please select a travel date.')
      return
    }
    setError('')
    setSubmitted(true)
    // In production: send to your CRM / booking system
    console.log('Enquiry submitted:', form)
  }

  if (submitted) {
    return (
      <div className="enquiry enquiry--success" id="enquiry">
        <p className="enquiry__success-msg">
          ✓ &nbsp;Thanks! We'll send your <strong>{form.destination}</strong> packages to your inbox shortly.
        </p>
        <button
          className="enquiry__reset"
          onClick={() => setSubmitted(false)}
        >
          New Search
        </button>
      </div>
    )
  }

  return (
    <form className="enquiry" id="enquiry" onSubmit={handleSubmit} noValidate>
      {/* Destination */}
      <div className="enquiry__field">
        <label className="enquiry__label" htmlFor="eq-dest">
          Destination
        </label>
        <div className="enquiry__select-wrap">
          <select
            id="eq-dest"
            className="enquiry__select"
            value={form.destination}
            onChange={e => {
              setUserPicked(true)
              setForm(f => ({ ...f, destination: e.target.value }))
            }}
          >
            <option value="">Select destination</option>
            {destinations.map(d => (
              <option key={d.id} value={d.name}>{d.name}</option>
            ))}
            <option value="Murudeshwar">Murudeshwar</option>
            <option value="Custom">Custom / Multi-destination</option>
          </select>
          <ChevronDown size={14} className="enquiry__select-icon" />
        </div>
      </div>

      {/* Date */}
      <div className="enquiry__field">
        <label className="enquiry__label" htmlFor="eq-date">
          <Calendar size={12} />
          Travel Date
        </label>
        <input
          id="eq-date"
          type="date"
          className="enquiry__input"
          value={form.date}
          min={new Date().toISOString().split('T')[0]}
          onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
        />
      </div>

      {/* Travellers */}
      <div className="enquiry__field">
        <label className="enquiry__label" htmlFor="eq-travellers">
          <Users size={12} />
          Travellers
        </label>
        <div className="enquiry__select-wrap">
          <select
            id="eq-travellers"
            className="enquiry__select"
            value={form.travellers}
            onChange={e => setForm(f => ({ ...f, travellers: e.target.value }))}
          >
            {[1,2,3,4,5,6,'7+'].map(n => (
              <option key={n} value={n}>{n} {n === 1 ? 'person' : 'people'}</option>
            ))}
          </select>
          <ChevronDown size={14} className="enquiry__select-icon" />
        </div>
      </div>

      {/* Submit */}
      <button type="submit" className="enquiry__submit">
        <Search size={15} />
        Search Packages
      </button>

      {error && <p className="enquiry__error">{error}</p>}
    </form>
  )
}
