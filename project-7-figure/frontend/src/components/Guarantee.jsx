import React from "react";
import { Users, ShieldCheck, Clock, UserCheck } from "lucide-react";

export default function Guarantee() {
  return (
    <section
      id="guarantee"
      className="relative py-20 md:py-28 bg-white overflow-hidden"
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

      <div className="relative max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Card */}
          <div className="group relative rounded-[30px] border border-gray-200 bg-white p-6 sm:p-12 shadow-sm hover:border-[#78142B] hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="absolute -top-24 -right-20 w-72 h-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(120,20,43,0.10),transparent_70%)] blur-3xl" />

            <div className="relative">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.35em] uppercase text-[#78142B]">
                <Users className="w-4 h-4" />
                LIMITED INTAKE
              </div>

              <h2 className="mt-6 sm:mt-8 font-serif text-[32px] sm:text-[42px] md:text-[58px] leading-tight sm:leading-none text-[#111]">
                Only <span className="text-[#78142B]">10</span>{" "}
                <span className="italic">seats</span>
                <br />
                per month.
              </h2>

              <p className="mt-6 sm:mt-8 text-[14px] sm:text-[16px] leading-7 sm:leading-8 text-gray-600">
                We work with a maximum of ten candidates each cohort to preserve
                personalised attention and ensure outcomes worthy of the Project
                7 Figure name. Our focus is quality, commitment and career
                transformation — never volume.
              </p>

              {/* Progress */}
              <div className="mt-8 sm:mt-10">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Seats filling for next cohort</span>
                  <span className="font-semibold text-[#78142B]">
                    7 / 10
                  </span>
                </div>

                <div className="mt-4 h-2 rounded-full bg-gray-200 overflow-hidden">
                  <div className="h-full w-[70%] rounded-full bg-gradient-to-r from-[#d90429] to-[#78142B]" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Card */}
          <div className="group relative rounded-[30px] border border-[#f0b3c1] bg-white p-6 sm:p-12 shadow-sm hover:border-[#78142B] hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,20,60,0.12),transparent_70%)]" />

            <div className="relative">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.35em] uppercase text-[#78142B]">
                <ShieldCheck className="w-4 h-4" />
                POST-PLACEMENT POLICY
              </div>

              <h2 className="mt-6 sm:mt-8 font-serif text-[32px] sm:text-[42px] md:text-[58px] leading-tight sm:leading-none text-[#111]">
                <span className="text-[#78142B]">100%</span> Placement
                <br />
                <span className="italic">Guaranteed.</span>
              </h2>

              <p className="mt-6 sm:mt-8 text-[14px] sm:text-[16px] leading-7 sm:leading-8 text-gray-600">
                We guarantee placement exclusively in top MNCs — never random
                startups. While we secure the opportunity, your long-term
                success depends on your on-the-job performance and adherence to
                employer expectations.
              </p>

             
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 sm:mt-10">
                <MiniStat
                  icon={<ShieldCheck className="w-5 h-5" />}
                  value="Top"
                  label="MNCs ONLY"
                />

                <MiniStat
                  icon={<Clock className="w-5 h-5" />}
                  value="30–45"
                  label="DAYS TO OFFER"
                />

                <MiniStat
                  icon={<UserCheck className="w-5 h-5" />}
                  value="1:1"
                  label="MENTORSHIP"
                />
              </div>

              <p className="mt-6 sm:mt-8 text-xs sm:text-sm text-gray-500">
                * Additional job support can be availed separately if required.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MiniStat({ icon, value, label }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:border-[#78142B] hover:shadow-lg flex flex-col items-center sm:items-start text-center sm:text-left">
      <div className="flex items-center gap-2 text-[#78142B]">
        {icon}
      </div>

      <div className="mt-2 sm:mt-3 font-serif text-[28px] sm:text-[34px] text-[#111] leading-none">
        {value}
      </div>

      <div className="mt-2 text-[10px] tracking-[0.22em] sm:tracking-[0.28em] uppercase text-gray-500 leading-tight">
        {label}
      </div>
    </div>
  );
}