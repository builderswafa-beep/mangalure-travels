import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, ShieldCheck, Tag, Headphones } from "lucide-react";
import { isReducedMotion } from "../utils/motion";
import "./TrustStrip.css";

gsap.registerPlugin(ScrollTrigger);

const trustItems = [
  {
    id: "local-expertise",
    icon: "pin",
    title: "Local Expertise",
    description: "Deep knowledge of the region",
  },
  {
    id: "trusted-service",
    icon: "shield",
    title: "Trusted Service",
    description: "Reliable & customer-first",
  },
  {
    id: "best-plans",
    icon: "tag",
    title: "Best Travel Plans",
    description: "Value for money packages",
  },
  {
    id: "dedicated-support",
    icon: "headset",
    title: "Dedicated Support",
    description: "From planning to your return",
  },
];

export default function TrustStrip() {
  const stripRef = useRef(null);

  useEffect(() => {
    if (isReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".trust-item",
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: stripRef.current,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, stripRef);

    return () => ctx.revert();
  }, []);

  const renderIcon = (type) => {
    switch (type) {
      case "pin":
        return (
          <div className="trust-icon-box trust-icon-box--pin">
            <MapPin size={28} strokeWidth={1.65} className="trust-icon" />
            <span className="trust-icon-ground" aria-hidden="true" />
          </div>
        );
      case "shield":
        return (
          <div className="trust-icon-box trust-icon-box--shield">
            <ShieldCheck size={28} strokeWidth={1.65} className="trust-icon" />
          </div>
        );
      case "tag":
        return (
          <div className="trust-icon-box trust-icon-box--tag">
            <Tag size={28} strokeWidth={1.65} className="trust-icon" />
          </div>
        );
      case "headset":
        return (
          <div className="trust-icon-box trust-icon-box--headset">
            <Headphones size={28} strokeWidth={1.65} className="trust-icon" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="trust-strip" ref={stripRef} aria-label="Customer trust and service commitments">
      <div className="trust-strip-container">
        {trustItems.map((item, index) => (
          <div key={item.id} className="trust-item-wrapper">
            <div className="trust-item">
              {renderIcon(item.icon)}
              <div className="trust-text-group">
                <span className="trust-title">{item.title}</span>
                <span className="trust-desc">{item.description}</span>
              </div>
            </div>
            {index < trustItems.length - 1 && (
              <div className="trust-divider" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
