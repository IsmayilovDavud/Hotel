import { useEffect, useState } from "react";

export default function ManageBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(stored);
  }, []);

  const handleDelete = (id) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));
    alert("Rezervasiya uğurla silindi!");
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        🧾 Bütün Rezervasiyalar
      </h2>

      {bookings.length === 0 ? (
        <p className="text-gray-600">Hazırda heç bir rezervasiya yoxdur.</p>
      ) : (
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="py-2 px-4 text-left">ID</th>
              <th className="py-2 px-4 text-left">İstifadəçi ID</th>
              <th className="py-2 px-4 text-left">Otaq</th>
              <th className="py-2 px-4 text-left">Qiymət</th>
              <th className="py-2 px-4 text-left">Tarix</th>
              <th className="py-2 px-4 text-left">Əməliyyat</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr
                key={b.id}
                className="border-b hover:bg-gray-100 transition"
              >
                <td className="py-2 px-4">{b.id}</td>
                <td className="py-2 px-4">{b.userId}</td>
                <td className="py-2 px-4">{b.roomName}</td>
                <td className="py-2 px-4">${b.price}</td>
                <td className="py-2 px-4">{b.date}</td>
                <td className="py-2 px-4">
                  <button
                    onClick={() => handleDelete(b.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                  >
                    Sil
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
