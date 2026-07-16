import React from "react";
import * as Icons from "lucide-react";
import { supportItems } from "../data/mock";

export default function Support() {
  return (
    <section className="relative py-28 bg-[#fafafa] text-[#111] overflow-hidden">
      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at 30% 20%, black 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 30% 20%, black 40%, transparent 80%)",
        }}
      />

      {/* Background Glow */}
      <div className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(220,20,60,0.12),transparent_70%)] blur-3xl pointer-events-none" />

      <div className="relative max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="max-w-3xl">
          <div className="text-[11px] tracking-[0.3em] uppercase text-neutral-500">
            WHAT YOU GET
          </div>

          <h2 className="mt-4 font-serif text-[42px] md:text-[60px] leading-[1.05] tracking-[-0.01em]">
            Comprehensive{" "}
            <span className="italic text-[#8d0f27]">career support</span>
          </h2>

          <p className="mt-6 text-[16px] leading-[1.7] text-gray-600 max-w-[640px]">
            Turn challenging technical rounds into guaranteed job offers
            through personalised, real-time coaching across every dimension of
            the placement journey.
          </p>
        </div>

        {/* Support Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {supportItems.map((s) => {
            const Icon = Icons[s.icon] || Icons.Sparkles;

            return (
              <div
                key={s.title}
                className="
                  group
                  relative
                  rounded-[22px]
                  p-7
                  border
                  border-gray-200
                  bg-white
                  shadow-sm
                  transition-all
                  duration-300
                  hover:bg-[#fff4f6]
                  hover:border-[#d90429]
                  hover:shadow-xl
                  hover:-translate-y-1
                  cursor-pointer
                "
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl grid place-items-center bg-gradient-to-b from-rose-100 to-rose-50 border border-rose-200 transition-all duration-300 group-hover:from-rose-200 group-hover:to-rose-100">
                  <Icon className="w-6 h-6 text-[#b00020]" />
                </div>

                {/* Title */}
                <h3 className="mt-6 font-serif text-[22px] leading-tight text-[#111] group-hover:text-[#b00020] transition-colors duration-300">
                  {s.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-[15px] leading-[1.7] text-gray-600">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}