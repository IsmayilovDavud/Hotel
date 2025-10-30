import { useParams, useNavigate } from "react-router-dom";
import { rooms } from "../../data/rooms";

export default function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const room = rooms.find((r) => r.id === Number(id));
  const user = JSON.parse(localStorage.getItem("user"));

  if (!room) return <p>Otaq tapılmadı.</p>;

  const handleBooking = () => {
    if (!user) {
      alert("Zəhmət olmasa əvvəlcə daxil olun!");
      navigate("/login");
      return;
    }

    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    // eyni otaq artıq bron olunubsa xəbərdarlıq
    const alreadyBooked = bookings.find(
      (b) => b.roomId === room.id && b.userId === user.id
    );
    if (alreadyBooked) {
      alert("Bu otağı artıq rezerv etmisiniz!");
      return;
    }

    const newBooking = {
      id: Date.now(),
      userId: user.id,
      roomId: room.id,
      roomName: room.name,
      price: room.price,
      date: new Date().toLocaleDateString()
    };

    bookings.push(newBooking);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("Rezervasiya uğurla yaradıldı!");
    navigate("/my-bookings");
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <img
        src={room.image}
        alt={room.name}
        className="w-full md:w-1/2 rounded-lg shadow-md"
      />
      <div>
        <h2 className="text-2xl font-bold mb-2">{room.name}</h2>
        <p className="text-gray-700 mb-4">{room.description}</p>
        <p className="text-lg font-semibold text-blue-600 mb-2">
          Qiymət: ${room.price} / gecə
        </p>
        <p>👥 Tutum: {room.capacity} nəfər</p>
        <button
          onClick={handleBooking}
          className="mt-6 bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
