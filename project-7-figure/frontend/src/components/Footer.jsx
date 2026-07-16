import React from "react";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">

        <div className="grid lg:grid-cols-3 gap-14">

          {/* Left */}
          <div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#2a0a0f] text-white flex items-center justify-center font-serif text-xl">
                7
              </div>

              <div>
                <h3 className="font-serif text-3xl tracking-tight text-[#111]">
                  PROJECT 7 FIGURE
                </h3>

                <p className="uppercase tracking-[0.3em] text-xs text-gray-500 mt-1">
                  BY GR NETWORKS
                </p>
              </div>
            </div>

            <p className="mt-8 text-gray-600 leading-9 text-lg">
              An invitation-only premium placement program designed to
              transform ambitious professionals into top-MNC hires within
              <span className="font-semibold text-gray-900">
                {" "}30–45 days.
              </span>
            </p>
          </div>

          {/* Contact */}

          <div>
            <h4 className="uppercase tracking-[0.35em] text-xs text-gray-500 mb-8">
              Contact
            </h4>

            <a
              href="mailto:the7figure.careers@gmail.com"
              className="inline-flex items-center gap-3 text-xl text-gray-900 hover:text-rose-600 transition"
            >
              <Mail size={18} />
              the7figure.careers@gmail.com
            </a>

            <p className="mt-5 text-gray-500">
              Only shortlisted candidates will be contacted.
            </p>
          </div>

          {/* Programme */}

          <div>
            <h4 className="uppercase tracking-[0.35em] text-xs text-gray-500 mb-8">
              Programme
            </h4>

            <ul className="space-y-5 text-lg text-gray-700">
              <li>Premium Placement Track</li>
              <li>1-Month Intensive Training</li>
              <li>10 Candidates / Month</li>
              <li>Top MNCs Only</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} GR Networks · Project 7 Figure.
            All rights reserved.
          </p>

          <p className="uppercase tracking-[0.35em] text-sm text-gray-500">
            Crafted with Precision.
          </p>

        </div>
      </div>
    </footer>
  );
}