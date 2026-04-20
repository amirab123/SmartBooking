import { useState } from "react";
import useFetch from "../hooks/useFetch";
import Card from "../components/Card";

export default function Home() {
  const { data, loading, error } = useFetch();
  const [search, setSearch] = useState("");

  const filtered = data.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center text-red-500">Error...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-purple-100 p-6">

      {/* 🔹 Title */}
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
        Discover Places
      </h1>

      {/* 🔍 Search */}
      <div className="max-w-md mx-auto mb-6">
        <input
          className="w-full p-3 rounded-lg border shadow-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Search places..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* 🧾 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>

    </div>
  );
}