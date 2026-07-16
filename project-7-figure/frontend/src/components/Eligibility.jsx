import React from "react";
import * as Icons from "lucide-react";
import { eligibility } from "@/data/mock";

export default function Eligibility() {
  return (
    <section
      id="eligibility"
      className="relative py-28 bg-[#fafafa] overflow-hidden"
    >
      {/* Grid Background */}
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
      <div className="absolute -top-24 left-0 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(120,20,43,0.08),transparent_70%)] blur-3xl pointer-events-none" />

      <div className="relative max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="max-w-3xl">
          <div className="text-[11px] tracking-[0.35em] uppercase text-neutral-500">
            ELIGIBILITY CRITERIA
          </div>

          <h2 className="mt-4 font-serif text-[#111] text-[44px] md:text-[60px] leading-tight">
            Selective by design,
            <br />
            <span className="italic text-[#78142B]">
              not by snobbery.
            </span>
          </h2>

          <p className="mt-6 text-[16px] leading-8 text-gray-600 max-w-[650px]">
            We extend Project 7 Figure to professionals who meet a clear,
            human standard. Career gaps don't disqualify you. Commitment does.
          </p>
        </div>

        {/* Eligibility Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {eligibility.map((item, index) => {
            const Icon = Icons[item.icon] || Icons.Check;

            return (
              <div
                key={item.title}
                className={`group rounded-[24px] bg-white border border-gray-200 p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#78142B] hover:shadow-xl animate-fadeInUp ${
                  [
                    "stagger-1",
                    "stagger-2",
                    "stagger-3",
                    "stagger-4",
                    "stagger-5",
                    "stagger-6",
                  ][index]
                }`}
              >
                <div className="flex items-start gap-5">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[#faf7f5] border border-gray-200 transition-all duration-300 group-hover:border-[#78142B]">
                    <Icon className="w-6 h-6 text-gray-700 transition-colors duration-300 group-hover:text-[#78142B]" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-serif text-[22px] text-[#111] leading-tight">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-[15px] leading-7 text-gray-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}