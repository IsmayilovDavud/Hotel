import { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [formData, setFormData] = useState({
    fullName: "",
    password: ""
  });
  const [isEditing, setIsEditing] = useState(false);

  // Məlumatları oxuma
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    const allBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    setUser(loggedUser);
    setBookings(allBookings.filter((b) => b.userId === loggedUser?.id));

    if (loggedUser) {
      setFormData({
        fullName: loggedUser.fullName,
        password: loggedUser.password
      });
    }
  }, []);

  // Input dəyişiklikləri
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Dəyişiklikləri yadda saxlamaq
  const handleSave = () => {
    if (!user) return;

    const updatedUser = { ...user, ...formData };
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));

    // Ümumi user siyahısını da yeniləyək
    const allUsers = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = allUsers.map((u) =>
      u.id === updatedUser.id ? updatedUser : u
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("Profil uğurla yeniləndi!");
    setIsEditing(false);
  };

  if (!user) return <p>Yüklənir...</p>;

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">👤 Profil</h2>

      {/* İstifadəçi məlumatları */}
      <div className="space-y-3 mb-6">
        <p>
          <span className="font-semibold">Tam ad:</span>{" "}
          {isEditing ? (
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="border rounded p-1 ml-2"
            />
          ) : (
            <span>{user.fullName}</span>
          )}
        </p>
        <p>
          <span className="font-semibold">İstifadəçi adı:</span> {user.username}
        </p>
        <p>
          <span className="font-semibold">Şifrə:</span>{" "}
          {isEditing ? (
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              className="border rounded p-1 ml-2"
            />
          ) : (
            "********"
          )}
        </p>
        <p>
          <span className="font-semibold">Rolu:</span>{" "}
          <span
            className={`font-semibold ${
              user.role === "admin" ? "text-red-600" : "text-green-600"
            }`}
          >
            {user.role === "admin" ? "Admin" : "User"}
          </span>
        </p>
        <p>
          <span className="font-semibold">Rezervasiya sayı:</span>{" "}
          {bookings.length}
        </p>
      </div>

      {/* Dəyişiklik və yadda saxlama düymələri */}
      {isEditing ? (
        <div className="flex gap-3">
          <button
            onClick={handleSave}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Yadda saxla
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition"
          >
            Ləğv et
          </button>
        </div>
      ) : (
        <button
          onClick={() => setIsEditing(true)}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          Profil məlumatlarını dəyiş
        </button>
      )}

      {/* Rezervasiya siyahısı */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-3 text-gray-700">
          📅 Son rezervasiyalar
        </h3>
        {bookings.length === 0 ? (
          <p className="text-gray-500">Hələ rezervasiya etməmisiniz.</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {bookings.map((b) => (
              <li key={b.id} className="py-3">
                <span className="font-semibold">{b.roomName}</span> — {b.date} —{" "}
                <span className="text-blue-600 font-semibold">
                  ${b.price}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
