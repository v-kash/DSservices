"use client";

import { useState } from "react";
import { combos } from "../data/combos";

const tierStyles = {
  Starter: { badge: "bg-blue-50 text-blue-800", border: "border-t-blue-300" },
  Growth:  { badge: "bg-green-50 text-green-800", border: "border-t-green-400" },
  Pro:     { badge: "bg-violet-50 text-violet-800", border: "border-t-violet-400" },
};

export default function ComboSuggestions() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-6">
      {/* Toggle Row */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 mb-3 group"
      >
        <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 group-hover:text-gray-600 transition">
          Suggested Combos
        </p>
        <svg
          className={`w-3 h-3 text-gray-400 group-hover:text-gray-600 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8"
        >
          <path d="M2 4l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Collapsible Content */}
      <div
        className={`grid grid-cols-1 md:grid-cols-3 gap-3 overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {combos.map((combo, i) => {
          const style = tierStyles[combo.tier] || tierStyles.Starter;
          return (
            <div
              key={i}
              className={`bg-white border border-gray-100 border-t-2 ${style.border}
                rounded-xl p-4 hover:-translate-y-0.5 transition-transform duration-150`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="font-semibold text-sm text-gray-900">
                  {combo.name}
                </span>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${style.badge}`}>
                  {combo.tier}
                </span>
              </div>
              <p className="text-sm font-semibold text-gray-800 mb-3">{combo.price}</p>
              <ul className="space-y-1">
                {combo.features.map((f, idx) => (
                  <li key={idx} className="flex items-start gap-1.5 text-[11px] text-gray-500">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-gray-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}