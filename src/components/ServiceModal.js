import { useEffect } from "react";
import { categoryTerms } from "../data/services";

const tierConfig = [
  { key: "silver", label: "Silver", accent: "border-t-gray-400",  labelColor: "text-gray-500"   },
  { key: "gold",   label: "Gold",   accent: "border-t-amber-400", labelColor: "text-amber-700"  },
  { key: "platinum", label: "Platinum", accent: "border-t-violet-400", labelColor: "text-violet-700" },
];

export default function ServiceModal({ service, close }) {
  useEffect(() => {
    if (!service) return;
    const handler = (e) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [service, close]);

  if (!service) return null;

  const terms = categoryTerms[service.category];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className="bg-white rounded-2xl border border-gray-100 w-full max-w-lg max-h-[85vh] overflow-y-auto shadow-xl">
        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900">{service.name}</h2>
            <p className="text-xs text-gray-400 mt-0.5">{service.category}</p>
          </div>
          <button
            onClick={close}
            className="w-7 h-7 flex items-center justify-center rounded-full border border-gray-200
              text-gray-400 hover:bg-gray-50 text-sm leading-none transition"
          >
            ✕
          </button>
        </div>

        {/* Tier columns */}
        <div className="grid grid-cols-3 gap-3 px-6 pb-5">
          {tierConfig.map(({ key, label, accent, labelColor }) => (
            <div
              key={key}
              className={`border border-gray-100 border-t-2 ${accent} rounded-xl p-3`}
            >
              <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${labelColor}`}>
                {label}
              </p>
              <p className="text-sm font-semibold text-gray-900 mb-3">
                {service[key]}
              </p>
              <ul className="space-y-1">
                {(service.features?.[key] || []).map((f, i) => (
                  <li key={i} className="flex items-start gap-1.5 text-[11px] text-gray-500">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-gray-300 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Terms */}
        {terms && (
          <div className="border-t border-gray-100 px-6 py-5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-red-500 mb-3">
              Terms & Conditions
            </p>
            <ol className="space-y-2">
              {terms.map((t, i) => (
                <li key={i} className="flex gap-2.5 text-[12px] text-gray-500">
                  <span className="text-gray-300 font-medium flex-shrink-0">{i + 1}.</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}