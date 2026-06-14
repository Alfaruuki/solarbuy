"use client"

import React from "react";

export type Tag = {
  id: string;
  label: string;
  icon: string;
  items: string[];
};

export const TAGS: Tag[] = [
  { id: "ess", label: "All-in-One ESS", icon: "🔋", items: ["ESS Model A", "ESS Model B", "ESS Model C"] },
  { id: "charge", label: "Charge Controllers", icon: "⚡", items: ["Controller A", "Controller B", "Controller C"] },
  { id: "inv", label: "Inverters", icon: "🔌", items: ["Inverter A", "Inverter B", "Inverter C"] },
  { id: "portgen", label: "Portable Gen", icon: "🔋", items: ["Generator A", "Generator B"] },
  { id: "bundles", label: "Bundles", icon: "📦", items: ["Bundle A", "Bundle B", "Bundle C"] },
  { id: "accessories", label: "Accessories", icon: "🔧", items: ["Accessory A", "Accessory B", "Accessory C"] },
  { id: "freezer", label: "Freezers", icon: "❄", items: ["Freezer A", "Freezer B"] },
  { id: "appliances", label: "Appliances", icon: "🏠", items: ["Appliance A", "Appliance B", "Appliance C"] },
  { id: "panels", label: "Panels", icon: "☀", items: ["Panel A", "Panel B", "Panel C"] },
  { id: "support", label: "Support Items", icon: "🛠", items: ["Support A", "Support B"] },
  { id: "batt", label: "Batteries", icon: "🔋", items: ["Battery A", "Battery B", "Battery C"] },
  { id: "cableacc", label: "Cable Acc.", icon: "🔌", items: ["Cable Acc A", "Cable Acc B"] },
  { id: "elecacc", label: "Elec. Acc.", icon: "⚙", items: ["Elec Acc A", "Elec Acc B", "Elec Acc C"] },
  { id: "dccables", label: "DC Cables", icon: "🔌", items: ["DC Cable A", "DC Cable B"] },
  { id: "led", label: "LED Lighting", icon: "💡", items: ["LED Kit A", "LED Kit B"] },
  { id: "lighting", label: "Lighting", icon: "💡", items: ["Light A", "Light B", "Light C"] },
  { id: "street", label: "Street Lights", icon: "🚦", items: ["Street Light A", "Street Light B", "Street Light C"] },
];

type FloatingTagsProps = {
  onSelect: (tag: Tag) => void;
};

export default function FloatingTags({ onSelect }: FloatingTagsProps) {
  return (
    <>
      <div className="floating-tag tag-left-top" role="button" onClick={() => onSelect(TAGS[0])}>
        <span className="ft-icon">{TAGS[0].icon}</span>
        <span className="ft-label">{TAGS[0].label}</span>
      </div>
      <div className="floating-tag tag-left-mid" role="button" onClick={() => onSelect(TAGS[1])}>
        <span className="ft-icon">{TAGS[1].icon}</span>
        <span className="ft-label">{TAGS[1].label}</span>
      </div>
      <div className="floating-tag tag-left-bottom" role="button" onClick={() => onSelect(TAGS[2])}>
        <span className="ft-icon">{TAGS[2].icon}</span>
        <span className="ft-label">{TAGS[2].label}</span>
      </div>
      <div className="floating-tag tag-right-top" role="button" onClick={() => onSelect(TAGS[3])}>
        <span className="ft-icon">{TAGS[3].icon}</span>
        <span className="ft-label">{TAGS[3].label}</span>
      </div>
      <div className="floating-tag tag-right-mid" role="button" onClick={() => onSelect(TAGS[4])}>
        <span className="ft-icon">{TAGS[4].icon}</span>
        <span className="ft-label">{TAGS[4].label}</span>
      </div>
      <div className="floating-tag tag-right-bottom" role="button" onClick={() => onSelect(TAGS[5])}>
        <span className="ft-icon">{TAGS[5].icon}</span>
        <span className="ft-label">{TAGS[5].label}</span>
      </div>
    </>
  );
}