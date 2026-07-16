import React from "react";
import { compensation } from "../data/mock";

export default function Compensation() {
  return (
    <section className="relative py-28 bg-white border-y border-black/5">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">

        {/* Top Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <div>
            <div className="text-[11px] tracking-[0.35em] uppercase text-[#c81d3a]">
              TARGET COMPENSATION OUTCOMES
            </div>

            <h2 className="mt-6 font-serif text-[56px] leading-[1.05] tracking-[-0.03em] text-[#111]">
              The baseline,
              <br />
              <span className="italic text-[#8d0f27]">
                not the ceiling.
              </span>
            </h2>
          </div>

          {/* Right */}
          <div>
            <p className="text-[18px] leading-9 text-neutral-600">
              The tiers below reflect the realistic minimum potential of the
              Project 7 Figure track. Final packages are dynamically optimised
              against your skills, experience, interview execution, and
              communication.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">

          {compensation.map((c) => (
            <div
              key={c.title}
              className={`
                relative
                rounded-[24px]
                p-10
                border
                transition-all
                duration-300
                ${
                  c.featured
                    ? "border-[#f28b99] bg-gradient-to-b from-[#fff5f7] to-white"
                    : "border-gray-200 bg-white hover:border-[#f28b99] hover:bg-[#fff8f9]"
                }
              `}
            >

              {/* Badge */}
              {c.featured && (
                <div className="absolute top-7 right-7 rounded-full border border-[#f28b99] px-4 py-1 text-[11px] uppercase tracking-[0.28em] text-[#d61f3d] bg-white">
                  Most Chosen
                </div>
              )}

              {/* Experience */}
              <div className="text-[12px] uppercase tracking-[0.35em] text-neutral-500">
                {c.experience}
              </div>

              {/* Amount */}
              <div className="mt-10 flex items-end gap-2">
                <span className="font-serif text-[72px] leading-none text-[#111]">
                  {c.amount}
                </span>

                <span className="text-[16px] text-[#d61f3d] tracking-[0.2em] mb-3">
                  {c.unit}
                </span>
              </div>

              <div className="mt-10 border-t border-gray-200 pt-8">
                <h3 className="font-serif text-[22px] text-[#111]">
                  {c.title}
                </h3>

                <p className="mt-4 text-[16px] leading-8 text-neutral-600">
                  {c.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <p className="mt-12 text-center text-[14px] text-neutral-500">
          Variables that move the number —
          <span className="text-[#111]"> Core Skills </span> ·
          <span className="text-[#111]"> Experience </span> ·
          <span className="text-[#111]"> Interview Execution </span> ·
          <span className="text-[#111]"> Communication</span>
        </p>

      </div>
    </section>
  );
}