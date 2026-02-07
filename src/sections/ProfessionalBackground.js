"use client";

import { useState } from "react";

export default function ProfessionalBackground() {
  const [openIndex, setOpenIndex] = useState(0);

  const data = [
    {
      title: "Education",
      content:
        "Doctor of Psychology (PsyD) in Clinical Psychology. My doctoral training focused on high-achieving adults, complex trauma, and the physiological impacts of chronic stress.",
    },
    {
      title: "Licensure",
      content:
        "Licensed Clinical Psychologist in the State of California. Practicing in accordance with the regulations set by the California Board of Psychology.",
    },
    {
      title: "Certifications & Training",
      content:
        "Advanced training in Eye Movement Desensitization and Reprocessing (EMDR) for trauma recovery, Cognitive Behavioral Therapy (CBT), and body-oriented (somatic) mindfulness techniques.",
    },
  ];

  return (
    <section className="bg-[#ede8df] px-6 md:px-24 py-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#6b704c] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
            Credentials
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1a2e1a]">
            Professional Background
          </h2>
        </div>

        <div className="space-y-4">
          {data.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`transition-all duration-500 border border-[#1a2e1a]/20 rounded-sm ${
                  isOpen ? "bg-[#f4f1ee] shadow-sm" : "bg-transparent"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between px-8 py-7 text-left group"
                >
                  <span className={`text-xl md:text-2xl font-serif transition-colors duration-300 ${
                    isOpen ? "text-[#1a2e1a]" : "text-[#4b5d4b] group-hover:text-[#1a2e1a]"
                  }`}>
                    {item.title}
                  </span>
                  <span className="text-2xl text-[#1a2e1a] font-light">
                    {isOpen ? "—" : "+"}
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-8 pb-8">
                    <div className="w-12 h-px bg-[#6b704c] mb-6 opacity-30"></div>
                    <p className="text-[#4b5d4b] leading-relaxed text-lg">
                      {item.content}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-xs text-[#6b704c] uppercase tracking-widest font-semibold">
            Santa Monica Office — Telehealth California
          </p>
        </div>
      </div>
    </section>
  );
}