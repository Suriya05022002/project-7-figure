import React from "react";
import { framework } from "@/data/mock";

export default function Framework() {
  return (
    <section
      id="framework"
      className="relative py-28 bg-white overflow-hidden"
    >
      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(circle at center, black 60%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black 60%, transparent 100%)",
        }}
      />

      {/* Background Glow */}
      <div className="absolute -top-24 right-0 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(120,20,43,0.10),transparent_70%)] blur-3xl pointer-events-none" />

      <div className="relative max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="text-[11px] tracking-[0.35em] uppercase text-neutral-500">
            OUR PROVEN FRAMEWORK
          </div>

          <h2 className="mt-4 font-serif text-[44px] md:text-[60px] leading-tight text-[#111]">
            A five-step{" "}
            <span className="italic text-[#78142B]">
              transformation
            </span>
          </h2>

          <p className="mt-6 text-[16px] leading-8 text-gray-600">
            Engineered with precision. Every stage prepares you for the next,
            ensuring you're fully ready to crack interviews and secure offers
            from top MNCs.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-24">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute left-0 right-0 top-8 h-[2px] bg-gradient-to-r from-transparent via-[#78142B]/20 to-transparent"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {framework.map((item, index) => (
              <div
                key={item.step}
                className="group relative flex flex-col items-center text-center"
              >
                {/* Step Circle */}
                <div className="relative z-10 w-16 h-16 rounded-full bg-white border-2 border-gray-200 shadow-sm flex items-center justify-center font-serif italic text-2xl text-[#111] transition-all duration-300 group-hover:bg-[#fff4f6] group-hover:border-[#78142B] group-hover:text-[#78142B] group-hover:shadow-lg">
                  {item.step}
                </div>

                {/* Arrow */}
                {index !== framework.length - 1 && (
                  <div className="hidden lg:block absolute top-8 right-[-22px] w-5 h-5 border-t-2 border-r-2 border-[#78142B]/30 rotate-45"></div>
                )}

                {/* Card */}
                <div className="mt-8 w-full rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:bg-[#fff4f6] hover:border-[#78142B] hover:shadow-xl">
                  <h3 className="font-serif text-[22px] leading-tight text-[#111] transition-colors duration-300 group-hover:text-[#78142B]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-7 text-gray-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}