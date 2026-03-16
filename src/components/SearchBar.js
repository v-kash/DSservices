export default function SearchBar({ search, setSearch }) {
  return (
    <div className="relative mb-5">
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
        viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"
      >
        <circle cx="9" cy="9" r="6" />
        <path d="M14.5 14.5l3 3" strokeLinecap="round" />
      </svg>
      <input
        type="text"
        placeholder="Search services or categories..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full pl-11 pr-4 py-3 text-sm bg-white border border-gray-200 rounded-xl
          focus:outline-none focus:border-gray-400 transition placeholder:text-gray-400"
      />
    </div>
  );
}