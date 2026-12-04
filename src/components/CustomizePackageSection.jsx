import { useState, useRef, useEffect } from 'react'
import {
  Compass,
  Coins,
  Headphones,
  CheckCircle2,
  Calendar,
  MapPin,
  ArrowRight
} from 'lucide-react'
import gsap from 'gsap'
import TripProgressIndicator from './TripProgressIndicator'
import Step1Destinations from './Step1Destinations'
import Step2TravelDetails from './Step2TravelDetails'
import Step3Preferences from './Step3Preferences'
import TripSummary from './TripSummary'
import EnquiryConfirmation from './EnquiryConfirmation'
import { plannerDestinations, durationOptions } from '../data/customPackageData'
import coastalFortImg from '../assets/intro_coastal_fort_clean.jpg'
import './CustomizePackageSection.css'

export default function CustomizePackageSection() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedDestinations, setSelectedDestinations] = useState(['mangalore'])
  const [isFlexible, setIsFlexible] = useState(false)

  // Step 2 Form State
  const [travelDetails, setTravelDetails] = useState({
    pickupLocation: 'Mangalore (Airport / Station / City)',
    startDate: '',
    isDateFlexible: false,
    duration: '2-3-days',
    adults: 2,
    children: 0,
    infants: 0,
    groupType: 'family'
  })

  // Step 3 Preferences State
  const [preferences, setPreferences] = useState({
    interests: ['beaches', 'temples', 'food'],
    budgetTier: 'standard',
    accommodation: 'standard-hotel',
    transportation: 'sedan',
    specialRequests: ''
  })

  // Contact Information State
  const [contactInfo, setContactInfo] = useState({
    name: '',
    phone: '',
    email: ''
  })

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [referenceId, setReferenceId] = useState('')

  // Section & Animation Refs
  const sectionRef = useRef(null)
  const introRef = useRef(null)
  const plannerCardRef = useRef(null)

  // GSAP scroll entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReducedMotion) return

      if (introRef.current) {
        gsap.fromTo(
          introRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: introRef.current,
              start: 'top 85%',
              once: true,
            }
          }
        )
      }

      if (plannerCardRef.current) {
        gsap.fromTo(
          plannerCardRef.current,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: plannerCardRef.current,
              start: 'top 82%',
              once: true,
            }
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Toggle destination selection
  const handleToggleDestination = (id) => {
    if (isFlexible) {
      setIsFlexible(false)
    }
    setSelectedDestinations((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleToggleFlexible = () => {
    setIsFlexible((prev) => {
      const next = !prev
      if (next) setSelectedDestinations([])
      return next
    })
  }

  // Update travel details
  const handleUpdateDetails = (fields) => {
    setTravelDetails((prev) => ({ ...prev, ...fields }))
  }

  // Update preferences
  const handleUpdatePreferences = (fields) => {
    setPreferences((prev) => ({ ...prev, ...fields }))
  }

  // Update contact info
  const handleUpdateContact = (fields) => {
    setContactInfo((prev) => ({ ...prev, ...fields }))
  }

  // Generate Reference ID & Submit
  const generateRefId = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000)
    return `MT-2026-${randomNum}`
  }

  const handleSubmit = () => {
    setIsSubmitting(true)
    const ref = generateRefId()
    setReferenceId(ref)

    // Simulate reliable API submission with smooth transition
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 600)
  }

  const handleWhatsAppSubmit = () => {
    const ref = generateRefId()
    setReferenceId(ref)
    setIsSubmitted(true)

    // Format WhatsApp message
    const destNames = isFlexible
      ? ['Flexible (Curated Itinerary)']
      : selectedDestinations.map(
          (id) => plannerDestinations.find((d) => d.id === id)?.name || id
        )
    const durationLabel =
      durationOptions.find((d) => d.id === travelDetails.duration)?.label || '2–3 Days'
    const dateStr = travelDetails.isDateFlexible
      ? 'Flexible Dates'
      : travelDetails.startDate || 'Upcoming'
    const travellers = `${travelDetails.adults} Adults${
      travelDetails.children > 0 ? `, ${travelDetails.children} Kids` : ''
    }`

    const msg = encodeURIComponent(
      `Hello MangaloreTravells! I would like to customize a trip [Ref: ${ref}]:\n\n` +
      `*Name:* ${contactInfo.name}\n` +
      `*Phone:* ${contactInfo.phone}\n` +
      `*Destinations:* ${destNames.join(', ')}\n` +
      `*Travel Date:* ${dateStr}\n` +
      `*Duration:* ${durationLabel}\n` +
      `*Travellers:* ${travellers}\n` +
      `*Budget:* ${preferences.budgetTier}\n` +
      `*Vehicle:* ${preferences.transportation}\n\n` +
      `Please provide customized itinerary options and quotation.`
    )

    window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank', 'noopener,noreferrer')
  }

  const handleReset = () => {
    setIsSubmitted(false)
    setCurrentStep(1)
    setSelectedDestinations(['mangalore'])
    setIsFlexible(false)
    setTravelDetails({
      pickupLocation: 'Mangalore (Airport / Station / City)',
      startDate: '',
      isDateFlexible: false,
      duration: '2-3-days',
      adults: 2,
      children: 0,
      infants: 0,
      groupType: 'family'
    })
    setContactInfo({ name: '', phone: '', email: '' })
  }

  // Summary Data formatting for confirmation view
  const destNames = isFlexible
    ? ['Flexible (Curated Itinerary)']
    : selectedDestinations.map(
        (id) => plannerDestinations.find((d) => d.id === id)?.name || id
      )
  const durationLabel =
    durationOptions.find((d) => d.id === travelDetails.duration)?.label || '2–3 Days'
  const dateStr = travelDetails.isDateFlexible
    ? 'Flexible Dates'
    : travelDetails.startDate
    ? new Date(travelDetails.startDate).toLocaleDateString('en-IN', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    : 'Flexible Dates'
  const travellersCount = `${travelDetails.adults} Adults${
    travelDetails.children > 0 ? `, ${travelDetails.children} Child(ren)` : ''
  }`

  return (
    <section
      id="customize-package"
      className="customize-section"
      ref={sectionRef}
      aria-label="Customize Your Package Planner"
    >
      <div className="customize-container">
        <div className="customize-layout">
          {/* ── Left Introduction Panel (32% width) ──────────────── */}
          <div className="customize-intro" ref={introRef}>
            <div className="customize-eyebrow">
              <span className="customize-eyebrow__dash" />
              <span>CUSTOMIZE YOUR PACKAGE</span>
            </div>

            <h2 className="customize-h2">
              Plan Your
              <span className="customize-h2__sub">Perfect Trip</span>
            </h2>

            <p className="customize-desc">
              Tell us your travel preferences and we'll create a personalized itinerary just for you.
              Choose your favourite destinations, adjust your schedule, and explore at your own pace.
            </p>

            {/* 3 Compact Supporting Benefits */}
            <div className="customize-benefits">
              <div className="benefit-item">
                <div className="benefit-item__icon-wrap" aria-hidden="true">
                  <Compass size={20} className="benefit-item__icon" />
                </div>
                <div className="benefit-item__text">
                  <h3 className="benefit-item__title">Personalized Itineraries</h3>
                  <p className="benefit-item__desc">Trips designed around your interests</p>
                </div>
              </div>

              <div className="benefit-item">
                <div className="benefit-item__icon-wrap" aria-hidden="true">
                  <Coins size={20} className="benefit-item__icon" />
                </div>
                <div className="benefit-item__text">
                  <h3 className="benefit-item__title">Flexible Budget Options</h3>
                  <p className="benefit-item__desc">Choices for every travel style</p>
                </div>
              </div>

              <div className="benefit-item">
                <div className="benefit-item__icon-wrap" aria-hidden="true">
                  <Headphones size={20} className="benefit-item__icon" />
                </div>
                <div className="benefit-item__text">
                  <h3 className="benefit-item__title">Local Travel Assistance</h3>
                  <p className="benefit-item__desc">Expert support from our team</p>
                </div>
              </div>
            </div>

            {/* Decorative Genuine Coastal Fort Photograph */}
            <div className="customize-intro__photo-wrap" aria-hidden="true">
              <img
                src={coastalFortImg}
                alt="Scenic coastal fort ramparts overlooking Arabian Sea"
                className="customize-intro__photo"
                loading="lazy"
              />
              <div className="customize-intro__photo-overlay" />
            </div>
          </div>

          {/* ── Right Interactive Trip Planner (68% width) ────────── */}
          <div className="customize-planner-wrap" ref={plannerCardRef}>
            <div className="planner-card">
              {!isSubmitted ? (
                <>
                  {/* Step Progress Indicator */}
                  <TripProgressIndicator
                    currentStep={currentStep}
                    onStepClick={(stepNum) => setCurrentStep(stepNum)}
                  />

                  {/* Step 01: Choose Destinations */}
                  {currentStep === 1 && (
                    <Step1Destinations
                      selectedDestinations={selectedDestinations}
                      onToggleDestination={handleToggleDestination}
                      isFlexible={isFlexible}
                      onToggleFlexible={handleToggleFlexible}
                      onContinue={() => setCurrentStep(2)}
                    />
                  )}

                  {/* Step 02: Travel Details */}
                  {currentStep === 2 && (
                    <Step2TravelDetails
                      travelDetails={travelDetails}
                      onUpdateDetails={handleUpdateDetails}
                      onBack={() => setCurrentStep(1)}
                      onContinue={() => setCurrentStep(3)}
                    />
                  )}

                  {/* Step 03: Preferences & Enquiry */}
                  {currentStep === 3 && (
                    <Step3Preferences
                      preferences={preferences}
                      onUpdatePreferences={handleUpdatePreferences}
                      contactInfo={contactInfo}
                      onUpdateContact={handleUpdateContact}
                      onBack={() => setCurrentStep(2)}
                      onSubmit={handleSubmit}
                      onWhatsAppSubmit={handleWhatsAppSubmit}
                      isSubmitting={isSubmitting}
                    />
                  )}

                  {/* Integrated Live Trip Summary for Steps 2 & 3 */}
                  {currentStep > 1 && (
                    <div className="planner-live-summary-wrap">
                      <TripSummary
                        selectedDestinations={selectedDestinations}
                        isFlexible={isFlexible}
                        travelDetails={travelDetails}
                        preferences={preferences}
                        onJumpToStep={(s) => setCurrentStep(s)}
                      />
                    </div>
                  )}
                </>
              ) : (
                /* Successful Enquiry Confirmation State */
                <EnquiryConfirmation
                  referenceId={referenceId}
                  customerName={contactInfo.name || 'Valued Traveller'}
                  summaryData={{
                    destNames,
                    dateStr,
                    travellersCount,
                    durationLabel,
                    phone: contactInfo.phone
                  }}
                  onReset={handleReset}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
