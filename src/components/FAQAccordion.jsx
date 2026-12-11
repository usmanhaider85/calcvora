import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!items.length) return null;

  return (
    <div className="faq-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div className="faq-item" key={idx}>
            <button
              type="button"
              className="faq-accordion-btn"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span>{item.question}</span>
              <ChevronDown
                size={18}
                className={`faq-accordion-icon ${isOpen ? 'open' : ''}`}
                aria-hidden="true"
              />
            </button>
            {isOpen && <div className="faq-accordion-body">{item.answer}</div>}
          </div>
        );
      })}
    </div>
  );
}
