export default function ServiceTable({ services, open }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-widest text-gray-400">Service</th>
            <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-widest text-gray-400">Category</th>
            <th className="px-4 py-3 text-center text-[10px] font-semibold uppercase tracking-widest text-gray-400">Silver</th>
            <th className="px-4 py-3 text-center text-[10px] font-semibold uppercase tracking-widest text-gray-400">Gold</th>
            <th className="px-4 py-3 text-center text-[10px] font-semibold uppercase tracking-widest text-gray-400">Platinum</th>
          </tr>
        </thead>
        <tbody>
          {services.length === 0 ? (
            <tr>
              <td colSpan={5} className="py-12 text-center text-sm text-gray-400">
                No services found
              </td>
            </tr>
          ) : (
            services.map((s, i) => (
              <tr
                key={i}
                onClick={() => open(s)}
                className="border-t border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <td className="px-4 py-3 font-semibold text-gray-900 text-[13px]">{s.name}</td>
                <td className="px-4 py-3 text-[12px] text-gray-400">{s.category}</td>
                <td className="px-4 py-3 text-center">
                  <span className="inline-block px-3 py-1 rounded-md text-[11px] font-medium bg-gray-100 text-gray-600">
                    {s.silver}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="inline-block px-3 py-1 rounded-md text-[11px] font-medium bg-amber-50 text-amber-800">
                    {s.gold}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="inline-block px-3 py-1 rounded-md text-[11px] font-medium bg-violet-50 text-violet-800">
                    {s.platinum}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}