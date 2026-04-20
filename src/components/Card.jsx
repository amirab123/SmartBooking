import { Link } from "react-router-dom";

export default function Card({ item }) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4 
                    transition duration-300 ease-in-out
                    hover:scale-105 hover:shadow-xl hover:bg-blue-50">

      <h2 className="text-lg font-bold transition-colors duration-300 group-hover:text-blue-600">
        {item.name}
      </h2>

      <p className="text-gray-500 transition-colors duration-300 hover:text-gray-700">
        {item.email}
      </p>

      <Link to={`/details/${item.id}`}>
        <button className="mt-3 bg-blue-500 text-white px-3 py-1 rounded-lg
                           transition duration-300
                           hover:bg-blue-600 hover:scale-105 active:scale-95">
          Voir détails
        </button>
      </Link>
    </div>
  );
}