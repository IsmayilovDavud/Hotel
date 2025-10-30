import { Link } from "react-router-dom";

export default function RoomCard({ room }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
      <img src={room.image} alt={room.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800">{room.name}</h3>
        <p className="text-gray-600 text-sm mt-1">{room.description.slice(0, 60)}...</p>
        <p className="text-blue-600 font-semibold mt-2">${room.price} / night</p>
        <p className="text-sm text-gray-500 mt-1">👥 {room.capacity} nəfərlik</p>
        <p
          className={`mt-2 text-sm font-semibold ${
            room.status === "available" ? "text-green-600" : "text-red-600"
          }`}
        >
          {room.status === "available" ? "Mövcuddur" : "Dolu"}
        </p>
        <Link
          to={`/room/${room.id}`}
          className="mt-3 inline-block bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition"
        >
          Ətraflı bax
        </Link>
      </div>
    </div>
  );
}
