"use client";

import { useState } from "react";
import { services } from "../data/services";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import ComboSuggestions from "../components/ComboSuggestion";
import ServiceTable from "../components/ServiceTable";
import ServiceModal from "../components/ServiceModal";

export default function Page() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = services.filter((service) => {
    const matchSearch =
      service.name.toLowerCase().includes(search.toLowerCase()) ||
      service.category.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || service.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <main className="min-h-screen bg-gray-50 p-8 md:p-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Digital Sahaay
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Browse and compare service packages across all categories
          </p>
        </div>

        <SearchBar search={search} setSearch={setSearch} />
        <CategoryFilter category={category} setCategory={setCategory} />
        <ComboSuggestions />
        <ServiceTable services={filtered} open={setSelected} />
        <ServiceModal service={selected} close={() => setSelected(null)} />
      </div>
    </main>
  );
}