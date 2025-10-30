export default function MyBookings() {
  const user = JSON.parse(localStorage.getItem("user"));
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  const myBookings = bookings.filter((b) => b.userId === user?.id);

  if (!myBookings.length) {
    return <p>Sizin heç bir rezervasiyanız yoxdur.</p>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Rezervasiyalarım</h2>
      <table className="w-full border-collapse bg-white shadow-md rounded-lg">
        <thead>
          <tr className="bg-blue-600 text-white">
            <th className="py-2 px-3 text-left">Otaq</th>
            <th className="py-2 px-3 text-left">Tarix</th>
            <th className="py-2 px-3 text-left">Qiymət</th>
          </tr>
        </thead>
        <tbody>
          {myBookings.map((b) => (
            <tr key={b.id} className="border-b hover:bg-gray-50">
              <td className="py-2 px-3">{b.roomName}</td>
              <td className="py-2 px-3">{b.date}</td>
              <td className="py-2 px-3">${b.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
