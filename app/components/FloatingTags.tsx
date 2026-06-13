"use client"

import React, { useState } from "react";

type Tag = {
  id: string;
  label: string;
  icon: string;
  items: string[]; // placeholder image URLs or descriptions
};

const TAGS: Tag[] = [
  { id: "panels", label: "Solar Panels", icon: "☀", items: ["Panel A","Panel B","Panel C"] },
  { id: "batt", label: "Batteries", icon: "🔋", items: ["Battery A","Battery B"] },
  { id: "inv", label: "Inverters", icon: "⚡", items: ["Inverter A","Inverter B","Inverter C"] },
  { id: "freezer", label: "Solar Freezers", icon: "❄", items: ["Freezer A","Freezer B"] },
  { id: "ac", label: "Solar Air Conditioners", icon: "💨", items: ["AC A","AC B"] },
  { id: "pump", label: "Solar Pumps", icon: "🚰", items: ["Pump A","Pump B"] },
  { id: "packages", label: "Solar Packages", icon: "🏠", items: ["Package 1","Package 2","Package 3"] },
];

export default function FloatingTags() {
  const [activeTag, setActiveTag] = useState<Tag | null>(null);
  const [index, setIndex] = useState(0);

  const openTag = (tag: Tag) => {
    setActiveTag(tag);
    setIndex(0);
  };

  const next = () => {
    if (!activeTag) return;
    if (index < activeTag.items.length - 1) setIndex(i => i + 1);
  };

  const prev = () => {
    if (!activeTag) return;
    if (index > 0) setIndex(i => i - 1);
  };

  const finish = () => {
    // only re-show tags when user finishes (reached last and clicked finish)
    setActiveTag(null);
    setIndex(0);
  };

  return (
    <>
      {!activeTag && (
        <>
          <div className="floating-tag tag-left-top" role="button" onClick={() => openTag(TAGS[0])}>
            <span className="ft-icon">{TAGS[0].icon}</span>
            <span className="ft-label">{TAGS[0].label}</span>
          </div>

          <div className="floating-tag tag-left-mid" role="button" onClick={() => openTag(TAGS[1])}>
            <span className="ft-icon">{TAGS[1].icon}</span>
            <span className="ft-label">{TAGS[1].label}</span>
          </div>

          <div className="floating-tag tag-left-bottom" role="button" onClick={() => openTag(TAGS[2])}>
            <span className="ft-icon">{TAGS[2].icon}</span>
            <span className="ft-label">{TAGS[2].label}</span>
          </div>

          <div className="floating-tag tag-right-top" role="button" onClick={() => openTag(TAGS[3])}>
            <span className="ft-icon">{TAGS[3].icon}</span>
            <span className="ft-label">{TAGS[3].label}</span>
          </div>

          <div className="floating-tag tag-right-mid" role="button" onClick={() => openTag(TAGS[4])}>
            <span className="ft-icon">{TAGS[4].icon}</span>
            <span className="ft-label">{TAGS[4].label}</span>
          </div>

          <div className="floating-tag tag-right-bottom" role="button" onClick={() => openTag(TAGS[5])}>
            <span className="ft-icon">{TAGS[5].icon}</span>
            <span className="ft-label">{TAGS[5].label}</span>
          </div>

          <div className="floating-tag tag-bottom-center" role="button" onClick={() => openTag(TAGS[6])}>
            <span className="ft-icon">{TAGS[6].icon}</span>
            <span className="ft-label">{TAGS[6].label}</span>
          </div>
        </>
      )}

      {activeTag && (
        <div className="category-overlay" role="dialog" aria-modal="true" aria-label={`${activeTag.label} viewer`}>
          <div className="overlay-inner">
            <header className="overlay-header">
              <strong>{activeTag.label}</strong>
              <button className="overlay-close" onClick={finish} aria-label="Finish and close">Done</button>
            </header>

            <div className="overlay-body">
              <div className="overlay-image">{activeTag.items[index]}</div>
            </div>

            <footer className="overlay-footer">
              <button onClick={prev} disabled={index === 0} className="overlay-nav">Prev</button>
              {index < activeTag.items.length - 1 ? (
                <button onClick={next} className="overlay-nav primary">Next</button>
              ) : (
                <button onClick={finish} className="overlay-nav primary">Finish</button>
              )}
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
