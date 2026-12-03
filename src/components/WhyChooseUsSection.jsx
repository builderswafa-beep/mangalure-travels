import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whyChooseUsData } from "../data/whyChooseUsData";
import WhyChooseUsBenefitRow from "./WhyChooseUsBenefitRow";
import TravelConfidenceCTA from "./TravelConfidenceCTA";
import coastalPhoto from "../assets/why-choose-coastal.jpg";
import "./WhyChooseUsSection.css";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUsSection() {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);
  const rowsRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Gentle subtle entrance animation on scroll
      gsap.from(".why-header-anim", {
        opacity: 0,
        y: 20,
        duration: 0.75,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      if (photoRef.current) {
        gsap.from(photoRef.current, {
          opacity: 0,
          scale: 0.97,
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: {
            trigger: photoRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }

      if (rowsRef.current) {
        gsap.from(rowsRef.current.querySelectorAll(".why-benefit-row"), {
          opacity: 0,
          y: 18,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: rowsRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }

      if (ctaRef.current) {
        gsap.from(ctaRef.current, {
          opacity: 0,
          y: 18,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 88%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="why-choose-us" className="why-choose-section" ref={sectionRef}>
      <div className="why-choose-container">
        {/* Section Heading */}
        <div className="why-header">
          <div className="why-eyebrow-wrapper why-header-anim">
            <span className="why-eyebrow-accent" aria-hidden="true" />
            <span className="why-eyebrow-text">{whyChooseUsData.eyebrow}</span>
          </div>

          <h2 className="why-main-title why-header-anim">
            <span>{whyChooseUsData.headingPart1}</span>
            <span className="why-title-brand">
              {" "}
              {whyChooseUsData.headingPart2}
            </span>
          </h2>

          <p className="why-description why-header-anim">
            {whyChooseUsData.description}
          </p>
        </div>

        {/* Two-Column Showcase */}
        <div className="why-grid">
          {/* Left Column: Coastal Karnataka Photography */}
          <div className="why-photo-col">
            <div className="why-photo-card" ref={photoRef}>
              <img
                src={coastalPhoto}
                alt="Coastal Karnataka shoreline with traditional seaside cottage and rocks at Mangalore"
                className="why-photo-img"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column: 4 Benefit Rows */}
          <div className="why-benefits-col" ref={rowsRef}>
            {whyChooseUsData.benefits.map((benefit, index) => (
              <React.Fragment key={benefit.id}>
                <WhyChooseUsBenefitRow benefit={benefit} />
                {index < whyChooseUsData.benefits.length - 1 && (
                  <hr className="why-benefit-divider" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Bottom Banner: Plan Your Trip with Confidence */}
        <div className="why-cta-wrapper" ref={ctaRef}>
          <TravelConfidenceCTA ctaData={whyChooseUsData.ctaBanner} />
        </div>
      </div>
    </section>
  );
}
