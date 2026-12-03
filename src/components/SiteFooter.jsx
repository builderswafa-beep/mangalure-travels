import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import gsap from "gsap";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUp,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Briefcase,
  Car,
  Users,
  Compass,
  Hotel,
  X,
} from "lucide-react";
import { footerData } from "../data/footerData";
import { attachMagneticEffect, isReducedMotion } from "../utils/motion";
import "./SiteFooter.css";

// Service Icon Lookup
const serviceIcons = {
  Briefcase: Briefcase,
  Car: Car,
  Users: Users,
  Compass: Compass,
  Hotel: Hotel,
};

// Clean vector SVGs for social media
function SocialIcon({ id }) {
  switch (id) {
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "youtube":
      return (
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    default:
      return null;
  }
}

// Lightweight Coastal Karnataka Silhouette SVG Artwork
function CoastalSilhouetteArtwork() {
  return (
    <div className="footer-silhouette" aria-hidden="true">
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="footer-silhouette-svg"
      >
        <defs>
          <linearGradient id="silhouetteGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#042C24" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#031F19" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* Gentle Coastline Rolling Hills */}
        <path
          d="M0,130 Q280,105 600,125 T1100,110 Q1280,95 1440,115 L1440,180 L0,180 Z"
          fill="url(#silhouetteGrad)"
        />

        {/* Ocean Waves */}
        <path
          d="M0,150 Q360,135 720,150 T1440,140 L1440,180 L0,180 Z"
          fill="#031A15"
          opacity="0.3"
        />

        {/* Right Knoll with Kaup Lighthouse Silhouette */}
        <g transform="translate(1260, 68) scale(0.65)" fill="#021612" opacity="0.6">
          {/* Lighthouse Base & Shaft */}
          <polygon points="26,100 32,30 48,30 54,100" />
          {/* Gallery & Balcony */}
          <rect x="28" y="24" width="24" height="6" rx="1" />
          {/* Lantern Room */}
          <rect x="32" y="12" width="16" height="12" rx="1" />
          {/* Dome & Finial */}
          <path d="M32,12 Q40,2 48,12 Z" />
          <line x1="40" y1="2" x2="40" y2="-4" stroke="#021612" strokeWidth="2" />
        </g>

        {/* Coastal Coconut Palms along the Ridge */}
        <g transform="translate(1120, 85) scale(0.55)" fill="#021612" opacity="0.5">
          {/* Tree 1 */}
          <path d="M40,110 Q48,50 35,0" stroke="#021612" strokeWidth="3" fill="none" />
          <path d="M35,0 Q10,-10 0,15 Q25,5 35,0 Q40,-25 55,-5 Q40,5 35,0 Q65,-10 75,15 Q50,5 35,0 Q20,-30 5,-15 Q20,-5 35,0" />
          {/* Tree 2 */}
          <path d="M75,110 Q70,60 85,15" stroke="#021612" strokeWidth="3" fill="none" />
          <path d="M85,15 Q60,5 50,30 Q75,20 85,15 Q90,-10 105,10 Q90,20 85,15 Q115,5 125,30 Q100,20 85,15" />
          {/* Tree 3 */}
          <path d="M110,110 Q118,70 125,35" stroke="#021612" strokeWidth="2.5" fill="none" />
          <path d="M125,35 Q105,25 95,45 Q115,40 125,35 Q135,15 145,30 Q135,40 125,35 Q150,30 155,50 Q135,45 125,35" />
        </g>
      </svg>
    </div>
  );
}

export default function SiteFooter() {
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const [activeLegal, setActiveLegal] = useState(null);
  const footerRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    let detachCta = () => {};
    if (ctaRef.current) {
      detachCta = attachMagneticEffect(ctaRef.current, { maxOffset: 4 });
    }

    // Ensure footer columns are immediately 100% visible with zero fade or opacity lock
    // Guarantee no invisible text or pending animation delay
    return () => {
      detachCta();
    };
  }, []);

  const toggleAccordion = (key) => {
    setMobileAccordion((prev) => (prev === key ? null : key));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    if (document.documentElement) {
      document.documentElement.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
    if (document.body) {
      document.body.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  };

  const navigate = useNavigate();
  const location = useLocation();

  const handleCtaClick = (e, href) => {
    if (!href) return;
    if (href.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (href.includes("#")) {
      e.preventDefault();
      const [path, hash] = href.split("#");
      if (location.pathname === path) {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate(href);
      }
    } else if (href.startsWith("/")) {
      e.preventDefault();
      navigate(href);
    }
  };

  return (
    <footer ref={footerRef} className="mt-site-footer" aria-labelledby="footer-heading">
      {/* Main Footer Container */}
      <div className="footer-main-wrap">
        <h2 id="footer-heading" className="sr-only">
          MangaloreTravells Footer
        </h2>

        {/* Coastal Silhouette Artwork */}
        <CoastalSilhouetteArtwork />

        <div className="footer-container">
          <div className="footer-grid">
            {/* Column 01: Brand Identity */}
            <div className="footer-col footer-col-brand">
              <a href="/" className="footer-logo" aria-label="MangaloreTravells Home">
                <span className="footer-logo-mark">{footerData.brand.mark}</span>
                <span className="footer-logo-text">
                  {footerData.brand.namePart1}
                  <span className="footer-logo-italic">
                    {footerData.brand.namePart2}
                  </span>
                </span>
              </a>

              <p className="footer-brand-desc">{footerData.brand.description}</p>

              {/* Social Media Links */}
              <div
                className="footer-social-row"
                aria-label="Follow MangaloreTravells on social media"
              >
                {footerData.brand.socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label={s.label}
                    title={s.label}
                  >
                    <SocialIcon id={s.id} />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 02: Quick Links (with mobile accordion toggle) */}
            <div className="footer-col footer-col-links">
              <div
                className="footer-col-header"
                onClick={() => toggleAccordion("quickLinks")}
                role="button"
                tabIndex={0}
                aria-expanded={mobileAccordion === "quickLinks"}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleAccordion("quickLinks");
                  }
                }}
              >
                <h3 className="footer-col-title">Quick Links</h3>
                <ChevronDown
                  className={`footer-accordion-icon ${
                    mobileAccordion === "quickLinks" ? "is-open" : ""
                  }`}
                  size={18}
                  aria-hidden="true"
                />
              </div>

              <ul
                className={`footer-nav-list ${
                  mobileAccordion === "quickLinks" ? "is-expanded" : ""
                }`}
              >
                {footerData.quickLinks.map((link) => (
                  <li key={link.label} className="footer-nav-item">
                    <a
                      href={link.href}
                      onClick={(e) => handleCtaClick(e, link.href)}
                      className="footer-nav-link"
                    >
                      <span className="footer-link-chevron" aria-hidden="true">
                        &gt;
                      </span>
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 03: Our Services (with mobile accordion toggle) */}
            <div className="footer-col footer-col-services">
              <div
                className="footer-col-header"
                onClick={() => toggleAccordion("services")}
                role="button"
                tabIndex={0}
                aria-expanded={mobileAccordion === "services"}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleAccordion("services");
                  }
                }}
              >
                <h3 className="footer-col-title">Our Services</h3>
                <ChevronDown
                  className={`footer-accordion-icon ${
                    mobileAccordion === "services" ? "is-open" : ""
                  }`}
                  size={18}
                  aria-hidden="true"
                />
              </div>

              <ul
                className={`footer-services-list ${
                  mobileAccordion === "services" ? "is-expanded" : ""
                }`}
              >
                {footerData.services.map((svc) => {
                  const SvcIcon = serviceIcons[svc.icon] || Briefcase;
                  return (
                    <li key={svc.label} className="footer-svc-item">
                      <a
                        href={svc.href}
                        onClick={(e) => handleCtaClick(e, svc.href)}
                        className="footer-svc-link"
                      >
                        <SvcIcon className="footer-svc-icon" size={15} strokeWidth={1.8} />
                        <span>{svc.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Column 04: Get in Touch */}
            <div className="footer-col footer-col-contact">
              <h3 className="footer-col-title">Get in Touch</h3>

              <div className="footer-contact-list">
                {/* Location */}
                <div className="footer-contact-item">
                  <MapPin className="footer-contact-icon" size={16} strokeWidth={1.8} />
                  <span>{footerData.contact.location}</span>
                </div>

                {/* Phone */}
                <div className="footer-contact-item">
                  <Phone className="footer-contact-icon" size={16} strokeWidth={1.8} />
                  <a href={footerData.contact.phoneHref} className="footer-contact-link">
                    {footerData.contact.phone}
                  </a>
                </div>

                {/* Email */}
                <div className="footer-contact-item">
                  <Mail className="footer-contact-icon" size={16} strokeWidth={1.8} />
                  <a href={footerData.contact.emailHref} className="footer-contact-link">
                    {footerData.contact.email}
                  </a>
                </div>

                {/* WhatsApp */}
                <div className="footer-contact-item">
                  <div className="footer-contact-icon footer-wa-icon" aria-hidden="true">
                    <SocialIcon id="whatsapp" />
                  </div>
                  <a
                    href={footerData.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-contact-link"
                  >
                    {footerData.contact.whatsapp}
                  </a>
                </div>
              </div>

              {/* Plan Your Trip CTA Button */}
              <div className="footer-cta-wrap">
                <a
                  ref={ctaRef}
                  href={footerData.contact.cta.href}
                  onClick={(e) => {
                    e.preventDefault()
                    window.dispatchEvent(new CustomEvent('mt:open-plan-trip'))
                  }}
                  className="footer-btn-cta btn--magnetic btn--shimmer"
                >
                  <span>{footerData.contact.cta.label}</span>
                  <ArrowRight size={16} strokeWidth={2.2} className="cta-arrow-icon" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Copyright Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="footer-bottom-container">
            <div className="footer-copyright-text">
              &copy; {new Date().getFullYear()} MangaloreTravells. All rights reserved.
            </div>

            <div className="footer-legal-nav">
              {footerData.legal.map((item, idx) => (
                <React.Fragment key={item.label}>
                  <button
                    type="button"
                    onClick={() => setActiveLegal(item.label)}
                    className="footer-legal-link"
                  >
                    {item.label}
                  </button>
                  {idx < footerData.legal.length - 1 && (
                    <span className="footer-legal-divider" aria-hidden="true">
                      |
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightweight Accessible Legal Modal Dialog */}
      {activeLegal && (
        <div
          className="footer-modal-overlay"
          onClick={() => setActiveLegal(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <div
            className="footer-modal-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="footer-modal-header">
              <h3 id="legal-modal-title" className="footer-modal-title">
                {activeLegal}
              </h3>
              <button
                type="button"
                className="footer-modal-close"
                onClick={() => setActiveLegal(null)}
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>
            </div>
            <div className="footer-modal-body">
              <p>
                <strong>MangaloreTravells</strong> is committed to transparent,
                ethical, and reliable tourism experiences across Mangalore,
                Karnataka, and South India.
              </p>
              {activeLegal === "Privacy Policy" && (
                <p>
                  We respect your personal privacy. Customer details, itinerary
                  preferences, and contact numbers gathered through our enquiry
                  forms are strictly utilized to coordinate your travel
                  arrangements and are never sold or shared with external third
                  parties.
                </p>
              )}
              {activeLegal === "Terms & Conditions" && (
                <p>
                  All bookings, vehicle reservations, and holiday packages
                  arranged through MangaloreTravells are subject to standard
                  operational guidelines, weather considerations along coastal
                  routes, and confirmed itinerary schedules.
                </p>
              )}
              {activeLegal === "Cancellation Policy" && (
                <p>
                  We offer flexible, customer-friendly cancellation terms. Trips
                  cancelled at least 48 hours prior to scheduled departure are
                  eligible for rescheduling or refund adjustments minus minimal
                  administrative and hotel advance holds.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
