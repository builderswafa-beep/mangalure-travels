import React from "react";
import { MapPin, Coins, Route, Car } from "lucide-react";

const iconMap = {
  MapPin: MapPin,
  Coins: Coins,
  Route: Route,
  Car: Car,
};

export default function WhyChooseUsBenefitRow({ benefit }) {
  const IconComponent = iconMap[benefit.icon] || MapPin;

  return (
    <div className="why-benefit-row">
      <div className="why-benefit-icon-box" aria-hidden="true">
        <IconComponent className="why-benefit-icon" strokeWidth={1.8} size={24} />
      </div>
      <div className="why-benefit-content">
        <h3 className="why-benefit-title">{benefit.title}</h3>
        <p className="why-benefit-desc">{benefit.description}</p>
      </div>
    </div>
  );
}
