export default function CategoryFilter({ category, setCategory }) {
  const categories = [
    "All", "Web Development", "App Development", "Marketing",
    "Branding", "Content", "Media", "Maintenance",
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className={`px-4 py-1.5 rounded-full border text-xs font-medium transition-all duration-150
            ${category === cat
              ? "bg-gray-900 text-white border-gray-900"
              : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-gray-800"
            }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}