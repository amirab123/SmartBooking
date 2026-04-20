import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

export default function Details() {
  const { id } = useParams();
  const { data } = useFetch();

  const item = data.find((p) => p.id.toString() === id);

  if (!item) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{item.name}</h1>
      <p className="text-gray-600">{item.email}</p>

      <div className="mt-4 bg-white p-4 rounded-xl shadow">
        <p>📍 Ville: {item.address?.city}</p>
        <p>🏢 Company: {item.company?.name}</p>
      </div>
    </div>
  );
}