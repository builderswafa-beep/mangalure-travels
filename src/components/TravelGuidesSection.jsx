import React, { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, ArrowRight } from "lucide-react";
import { travelGuidesData } from "../data/travelGuidesData";
import { attachMagneticEffect, isReducedMotion } from "../utils/motion";
import beachPhoto from "../assets/guide-travel-journal-beach-hd.jpg";
import "./TravelGuidesSection.css";

gsap.registerPlugin(ScrollTrigger);

export default function TravelGuidesSection() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const visualPanelRef = useRef(null);
  const scrollLayerRef = useRef(null);
  const cursorLayerRef = useRef(null);
  const ctaBtnRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Magnetic interaction on CTA button
    let detachBtn = () => {};
    if (ctaBtnRef.current) {
      detachBtn = attachMagneticEffect(ctaBtnRef.current, { maxOffset: 4 });
    }

    const reducedMotion = isReducedMotion();

    const ctx = gsap.context(() => {
      // 1. Content Staggered Entrance Animations
      if (!reducedMotion) {
        gsap.fromTo(
          ".journal-anim-item",
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      // 2. Scroll-responsive Photographic Animation (Zoom 1.02 -> 1.06)
      if (scrollLayerRef.current && sectionRef.current && !reducedMotion) {
        gsap.fromTo(
          scrollLayerRef.current,
          { scale: 1.02, y: -10 },
          {
            scale: 1.06,
            y: 10,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          }
        );
      }
    }, sectionRef);

    // 3. Cursor-Proximity Animation (Gentle directional movement & micro-zoom to 1.08)
    let cleanupCursor = () => {};
    const isFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (isFinePointer && !reducedMotion && cursorLayerRef.current && visualPanelRef.current) {
      const cursorTarget = cursorLayerRef.current;
      const xTo = gsap.quickTo(cursorTarget, "x", { duration: 0.55, ease: "power2.out" });
      const yTo = gsap.quickTo(cursorTarget, "y", { duration: 0.55, ease: "power2.out" });
      const scaleTo = gsap.quickTo(cursorTarget, "scale", { duration: 0.55, ease: "power2.out" });

      const PROXIMITY_THRESHOLD = 80;

      const handleMouseMove = (e) => {
        if (!visualPanelRef.current) return;
        const rect = visualPanelRef.current.getBoundingClientRect();
        const clientX = e.clientX;
        const clientY = e.clientY;

        const dx = Math.max(rect.left - clientX, 0, clientX - rect.right);
        const dy = Math.max(rect.top - clientY, 0, clientY - rect.bottom);
        const dist = Math.hypot(dx, dy);

        if (dist <= PROXIMITY_THRESHOLD) {
          const clampedX = Math.max(rect.left, Math.min(clientX, rect.right));
          const clampedY = Math.max(rect.top, Math.min(clientY, rect.bottom));
          const normX = ((clampedX - rect.left) / rect.width - 0.5) * 2;
          const normY = ((clampedY - rect.top) / rect.height - 0.5) * 2;
          const proximityFactor = 1 - dist / PROXIMITY_THRESHOLD;

          xTo(normX * 5 * proximityFactor);
          yTo(normY * 4 * proximityFactor);
          scaleTo(1 + 0.03 * proximityFactor);
        } else {
          xTo(0);
          yTo(0);
          scaleTo(1);
        }
      };

      const handleMouseLeave = () => {
        xTo(0);
        yTo(0);
        scaleTo(1);
      };

      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      visualPanelRef.current.addEventListener("mouseleave", handleMouseLeave);

      cleanupCursor = () => {
        window.removeEventListener("mousemove", handleMouseMove);
        if (visualPanelRef.current) {
          visualPanelRef.current.removeEventListener("mouseleave", handleMouseLeave);
        }
      };
    }

    return () => {
      detachBtn();
      cleanupCursor();
      ctx.revert();
    };
  }, []);

  const handlePhotoClick = () => {
    navigate(travelGuidesData.cta.url);
  };

  return (
    <section
      id="travel-guides"
      className="journal-section"
      ref={sectionRef}
      aria-label="The Travel Journal"
    >
      <div className="journal-container">
        {/* ── Separate Premium Horizontal Card with Straight Panel Separation ── */}
        <div ref={cardRef} className="journal-card">
          {/* ── Left Content Panel (~43% width, Deep Evergreen Gradient) ── */}
          <div className="journal-content-panel">
            {/* Subtle Topographic Contour Background */}
            <div className="journal-topography-bg" aria-hidden="true" />

            {/* Eyebrow: Book icon + THE TRAVEL JOURNAL + Rule */}
            <div className="journal-eyebrow journal-anim-item">
              <BookOpen size={14} className="journal-eyebrow-icon" aria-hidden="true" />
              <span className="journal-eyebrow-text">{travelGuidesData.eyebrow}</span>
              <span className="journal-eyebrow-rule" aria-hidden="true" />
            </div>

            {/* Main Editorial Heading: A local perspective. A better journey. */}
            <h2 className="journal-heading journal-anim-item">
              <span className="journal-heading-line1">{travelGuidesData.headingLine1}</span>
              <span className="journal-heading-line2">
                <em className="journal-heading-italic">{travelGuidesData.headingLine2}</em>
              </span>
            </h2>

            {/* Supporting Description */}
            <p className="journal-description journal-anim-item">
              {travelGuidesData.description}
            </p>

            {/* Refined Outlined CTA Button */}
            <div className="journal-cta-wrap journal-anim-item">
              <Link
                ref={ctaBtnRef}
                to={travelGuidesData.cta.url}
                className="journal-cta-btn btn--magnetic"
                aria-label="Explore Travel Guides"
              >
                <span>{travelGuidesData.cta.label}</span>
                <ArrowRight size={14} className="journal-cta-arrow" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* ── Right Photographic Panel (~57% width — Straight Vertical Separation) ── */}
          <div
            className="journal-visual-panel"
            ref={visualPanelRef}
            onClick={handlePhotoClick}
            role="button"
            tabIndex={0}
            aria-label="Click to explore coastal Karnataka travel guides"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handlePhotoClick();
              }
            }}
          >
            {/* Scroll-Responsive Transform Layer */}
            <div className="journal-scroll-layer" ref={scrollLayerRef}>
              {/* Cursor-Responsive Micro-Transform Layer */}
              <div className="journal-cursor-layer" ref={cursorLayerRef}>
                <img
                  src={beachPhoto}
                  alt={travelGuidesData.photographAlt}
                  className="journal-photo"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Natural Sunlight & Ambient Coastal Tone Overlays */}
            <div className="journal-photo-glow" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
