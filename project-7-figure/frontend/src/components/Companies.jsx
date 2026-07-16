import React from "react";
import { companies, companiesRow2, companiesRow3 } from "../data/mock";

function Row({ items, reverse = false, speed = 20 }) {
 
  const list = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-2 w-full">
      <div
        className="flex flex-row items-center gap-6 md:gap-8 whitespace-nowrap will-change-transform"
        style={{
          animation: `${reverse ? "marquee-r" : "marquee-l"} ${speed}s linear infinite`,
        }}
      >
        {list.map((company, index) => (
          <div
            key={index}
            className="
              group
              w-[200px]      md:w-[250px]
              min-w-[200px]  md:min-w-[250px]
              h-[85px]       md:h-[105px]
              shrink-0
              rounded-[20px] md:rounded-[24px]
              border
              border-gray-200
              bg-white
              flex
              items-center
              justify-center
              shadow-sm
              cursor-pointer
              transition-all
              duration-300
              hover:bg-[#fff5f6]
              hover:border-[#78142B]
              hover:shadow-xl
              hover:-translate-y-1
            "
          >
            <span className="font-serif text-[16px] md:text-[19px] text-gray-700 transition-colors duration-300 group-hover:text-[#78142B]">
              {company.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Companies() {
  return (
    <section
      id="outcomes"
      className="relative py-20 md:py-28 bg-[#fafafa] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute -top-24 right-0 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(120,20,43,0.08),transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="text-center">
          <p className="text-[11px] tracking-[0.35em] uppercase text-neutral-500">
            TRUSTED OUTCOMES
          </p>

          <h2 className="mt-5 font-serif text-[#111] text-[32px] md:text-[60px] leading-tight tracking-[-0.02em]">
            Our candidates work at the world's{" "}
            <span className="italic text-[#78142B]">
              top MNCs
            </span>
          </h2>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto text-[14px] md:text-[16px] leading-7">
            Our learners have secured opportunities in leading multinational
            companies across product, service, consulting, and technology
            domains.
          </p>
        </div>

        {/* Company Cards */}
        <div className="relative mt-12 md:mt-16">
          {/* Left Fade */}
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-r from-[#fafafa] to-transparent z-20 pointer-events-none" />

          {/* Right Fade */}
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-l from-[#fafafa] to-transparent z-20 pointer-events-none" />

          <div className="space-y-4 md:space-y-6">
            <Row items={companies} speed={15} />
            <Row items={companiesRow2} reverse speed={18} />
            <Row items={companiesRow3} speed={16} />
          </div>
        </div>
      </div>
    </section>
  );
}