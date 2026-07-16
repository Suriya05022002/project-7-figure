import React from "react";
import { Check, RotateCcw } from "lucide-react";
import { refundRequirements } from "../data/mock";

export default function MoneyBack() {
  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px),linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Main Card - மொபைல் பேடிங் (p-6) சரிசெய்யப்பட்டுள்ளது */}
        <div className="relative rounded-[34px] border border-gray-200 bg-white p-6 sm:p-12 lg:p-16 overflow-hidden">

          {/* Glow */}
          <div className="absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(120,20,43,0.10),transparent_70%)] blur-3xl" />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* Left */}
            <div>
              <div className="flex items-center gap-3 text-[11px] tracking-[0.35em] uppercase text-[#78142B]">
                <RotateCcw className="w-4 h-4" />
                MONEY-BACK POLICY
              </div>

              {/* மொபைல் எழுத்து அளவு (text-[32px]) மாற்றப்பட்டுள்ளது */}
              <h2 className="mt-6 sm:mt-8 font-serif text-[32px] sm:text-[42px] md:text-[58px] leading-tight sm:leading-none text-[#111]">
                Skin in the game.
                <br />
                <span className="italic text-[#78142B]">
                  Both sides of the table.
                </span>
              </h2>

              <p className="mt-6 sm:mt-8 text-[15px] sm:text-[17px] leading-7 sm:leading-8 text-gray-600 max-w-[520px]">
                Complete the journey with us. If you hit every milestone and
                still aren't placed, we gladly process your full refund.
                This guarantee is meant for those who finish—not those who
                step away midway.
              </p>
            </div>

           
            <div className="rounded-[26px] border border-gray-200 bg-white p-6 sm:p-10 shadow-sm hover:border-[#78142B] hover:shadow-xl transition-all duration-300">

              <div className="text-[11px] tracking-[0.35em] uppercase text-neutral-500">
                REFUND ELIGIBILITY REQUIRES
              </div>

             
              <ul className="mt-6 sm:mt-8 space-y-4 sm:space-y-6">
                {refundRequirements.map((item) => (
                  <li key={item} className="flex items-start gap-3 sm:gap-4">

                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#fff4f6] border border-[#f3b6c3] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-[#78142B]" />
                    </div>

                    <span className="text-[15px] sm:text-[18px] leading-6 sm:leading-8 text-gray-700">
                      {item}
                    </span>

                  </li>
                ))}
              </ul>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}