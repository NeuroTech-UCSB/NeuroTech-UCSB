"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

export function ExploreFaq({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        return (
          <div key={item.question} className="faq-item">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="faq-trigger"
            >
              <span className="faq-question">{item.question}</span>
              <span className="faq-plus" aria-hidden="true">
                +
              </span>
            </button>

            {isOpen && (
              <div id={panelId} className="faq-answer-wrap">
                <p className="faq-answer">{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
