import { useEffect, useState } from "react";
import { rooms } from "../../data/rooms";
import { users } from "../../data/users";

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({
    totalRooms: 0,
    totalBookings: 0,
    totalUsers: 0,
    totalRevenue: 0
  });

  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];

    const totalRevenue = storedBookings.reduce(
      (sum, b) => sum + Number(b.price),
      0
    );

    setBookings(storedBookings);
    setStats({
      totalRooms: rooms.length,
      totalBookings: storedBookings.length,
      totalUsers: users.length,
      totalRevenue
    });
  }, []);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        📊 Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm uppercase mb-2">Otaqlar</h2>
          <p className="text-3xl font-bold text-blue-600">{stats.totalRooms}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm uppercase mb-2">Rezervasiyalar</h2>
          <p className="text-3xl font-bold text-green-600">
            {stats.totalBookings}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm uppercase mb-2">İstifadəçilər</h2>
          <p className="text-3xl font-bold text-indigo-600">
            {stats.totalUsers}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm uppercase mb-2">Ümumi gəlir</h2>
          <p className="text-3xl font-bold text-emerald-600">
            ${stats.totalRevenue}
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">
          Son rezervasiyalar
        </h2>
        {bookings.length === 0 ? (
          <p className="text-gray-500">Hələ heç bir rezervasiya yoxdur.</p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="py-2 px-4 text-left">Otaq</th>
                <th className="py-2 px-4 text-left">İstifadəçi ID</th>
                <th className="py-2 px-4 text-left">Tarix</th>
                <th className="py-2 px-4 text-left">Qiymət</th>
              </tr>
            </thead>
            <tbody>
              {bookings
                .slice()
                .reverse()
                .slice(0, 5)
                .map((b) => (
                  <tr
                    key={b.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="py-2 px-4">{b.roomName}</td>
                    <td className="py-2 px-4">{b.userId}</td>
                    <td className="py-2 px-4">{b.date}</td>
                    <td className="py-2 px-4">${b.price}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
