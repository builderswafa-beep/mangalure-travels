import { CheckCircle2, MessageCircle, RotateCcw, Calendar, MapPin, Users, PhoneCall } from 'lucide-react'

export default function EnquiryConfirmation({
  referenceId,
  customerName,
  summaryData,
  onReset
}) {
  const { destNames, dateStr, travellersCount, durationLabel, phone } = summaryData

  // WhatsApp click handler
  const handleOpenWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello MangaloreTravells! I have submitted custom trip enquiry #${referenceId}.\n\n` +
      `*Name:* ${customerName}\n` +
      `*Destinations:* ${destNames.join(', ')}\n` +
      `*Duration:* ${durationLabel}\n` +
      `*Date:* ${dateStr}\n` +
      `*Travellers:* ${travellersCount}\n\n` +
      `Please share the customized itinerary and quotation.`
    )
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="enquiry-confirm" role="status" aria-live="polite">
      {/* Success Badge */}
      <div className="enquiry-confirm__badge-wrap">
        <div className="enquiry-confirm__check-circle">
          <CheckCircle2 size={44} className="enquiry-confirm__icon" />
        </div>
      </div>

      <div className="enquiry-confirm__ref">
        <span>ENQUIRY REFERENCE:</span>
        <strong>{referenceId}</strong>
      </div>

      <h3 className="enquiry-confirm__title">Your Custom Trip Request is Received!</h3>

      <p className="enquiry-confirm__msg">
        Thank you, <strong>{customerName}</strong>! Our destination coordinators at MangaloreTravells
        are reviewing your preferences and preparing a customized day-by-day itinerary and quotation.
      </p>

      {/* Booking Summary Box */}
      <div className="enquiry-confirm__summary-box">
        <h4 className="enquiry-confirm__summary-h4">Itinerary Highlights</h4>
        <div className="enquiry-confirm__summary-grid">
          <div className="enquiry-confirm__summary-item">
            <MapPin size={15} className="enquiry-confirm__summary-icon" />
            <div>
              <span className="enquiry-confirm__label">Destinations</span>
              <span className="enquiry-confirm__val">{destNames.join(', ')}</span>
            </div>
          </div>

          <div className="enquiry-confirm__summary-item">
            <Calendar size={15} className="enquiry-confirm__summary-icon" />
            <div>
              <span className="enquiry-confirm__label">Date & Duration</span>
              <span className="enquiry-confirm__val">{dateStr} • {durationLabel}</span>
            </div>
          </div>

          <div className="enquiry-confirm__summary-item">
            <Users size={15} className="enquiry-confirm__summary-icon" />
            <div>
              <span className="enquiry-confirm__label">Travellers</span>
              <span className="enquiry-confirm__val">{travellersCount}</span>
            </div>
          </div>

          <div className="enquiry-confirm__summary-item">
            <PhoneCall size={15} className="enquiry-confirm__summary-icon" />
            <div>
              <span className="enquiry-confirm__label">Contact Number</span>
              <span className="enquiry-confirm__val">+91 {phone}</span>
            </div>
          </div>
        </div>
      </div>

      <p className="enquiry-confirm__timenote">
        ⏱️ You will receive your customized plan on WhatsApp and SMS within <strong>2 to 4 business hours</strong>.
      </p>

      {/* Action Buttons */}
      <div className="enquiry-confirm__actions">
        <button
          type="button"
          onClick={handleOpenWhatsApp}
          className="planner-btn planner-btn--whatsapp"
        >
          <MessageCircle size={16} />
          <span>Chat with Planner on WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="planner-btn planner-btn--reset"
        >
          <RotateCcw size={15} />
          <span>Customize Another Trip</span>
        </button>
      </div>
    </div>
  )
}
