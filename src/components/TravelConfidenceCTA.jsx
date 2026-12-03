import React, { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarCheck, ArrowRight } from "lucide-react";
import { attachMagneticEffect } from "../utils/motion";

export default function TravelConfidenceCTA({ ctaData }) {
  const btnRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    return attachMagneticEffect(btnRef.current, { maxOffset: 4 });
  }, []);

  const handleClick = (e) => {
    e.preventDefault();
    const target = document.querySelector(ctaData.targetId || "#customize-package");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/packages#customize-package");
    }
  };

  return (
    <div className="why-cta-banner">
      {/* Background contour texture */}
      <div className="why-cta-texture" aria-hidden="true">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="why-cta-svg"
        >
          <path
            d="M0,40 C150,90 350,-20 500,40 C650,100 850,10 1000,50 C1100,70 1180,30 1200,40 L1200,120 L0,120 Z"
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1.5"
          />
          <path
            d="M0,20 C180,80 320,-10 480,30 C640,70 820,-10 980,40 C1080,60 1150,20 1200,30"
            fill="none"
            stroke="rgba(255, 255, 255, 0.06)"
            strokeWidth="1.5"
          />
          <path
            d="M0,60 C200,10 380,80 540,50 C700,20 880,90 1040,40 C1120,20 1170,50 1200,55"
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="why-cta-inner">
        <div className="why-cta-left">
          <div className="why-cta-icon-wrapper" aria-hidden="true">
            <CalendarCheck className="why-cta-calendar-icon" size={26} strokeWidth={1.7} />
          </div>
          <div className="why-cta-divider-v" aria-hidden="true" />
          <div className="why-cta-text-group">
            <h3 className="why-cta-title">{ctaData.title}</h3>
            <p className="why-cta-subtitle">{ctaData.subtitle}</p>
          </div>
        </div>

        <div className="why-cta-right">
          <a
            ref={btnRef}
            href="/packages#customize-package"
            onClick={handleClick}
            className="why-cta-btn btn--magnetic btn--shimmer"
          >
            <span>{ctaData.buttonText}</span>
            <ArrowRight className="why-cta-arrow cta-arrow-icon" size={17} strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </div>
  );
}
