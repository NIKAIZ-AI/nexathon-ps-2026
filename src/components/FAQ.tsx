import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { RevealSection } from './InteractivePrimitives';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'When and where is the NEXATHON 2026 Grand Finale held?',
    answer: `The Grand Finale takes place offline on ${siteConfig.finaleDateLabel}, from ${siteConfig.finaleTimeLabel}, at ${siteConfig.department}, ${siteConfig.institution}, ${siteConfig.city}.`,
  },
  {
    question: 'Which programming languages, frameworks, or tools are permitted?',
    answer:
      'Participants may choose any suitable programming languages, tools, and frameworks for their chosen challenge. AI, IoT, and blockchain are optional unless the core problem statement explicitly calls for them.',
  },
  {
    question: 'Are full-scale hardware builds required for Hardware + Software challenges?',
    answer:
      'No. A focused working proof of concept, miniature prototype, or validated simulation is sufficient for applicable Hard challenges, provided you follow the safe low-voltage, controlled-experiment, and baseline-comparison rules stated in the challenge.',
  },
  {
    question: 'What is expected in the demonstration?',
    answer:
      'Teams must demonstrate core working functionality beyond a static dashboard or UI clone, using authorised or synthetic data, controlled experiments, and a defined baseline comparison with measurable outcomes, assumptions, and limitations.',
  },
  {
    question: 'What safety restrictions apply onsite?',
    answer:
      'Hazardous chemical processing, exposed high voltage, onsite gas storage, exhaust/unknown pollutant processing, and public-road autonomous testing are strictly prohibited. Refer to each problem statement for specific safety boundaries.',
  },
  {
    question: 'Where can I confirm eligibility, team size, or registration deadlines?',
    answer:
      'Any eligibility criteria, team size limits, or registration deadlines not published in this portal should be verified directly through official event communication from Techverse by SOC, School of Computers, IPS Academy.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqId = useId();

  return (
    <RevealSection id="faq" className="py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono-tech text-xs tracking-widest text-[#9261FF] uppercase">
          Frequently Asked Questions
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F3FF] sm:text-4xl">
          Verified Event & Challenge Guidance
        </h2>

        <div className="mt-8 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#11101D]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const answerId = `${faqId}-answer-${idx}`;
            return (
              <div key={item.question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#F5F3FF] transition-colors hover:bg-white/[0.03]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#9261FF] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div id={answerId} aria-hidden={!isOpen} className="nexa-faq-answer" data-open={isOpen}>
                  <div className="min-h-0 overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-[#B5B0C5]">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
