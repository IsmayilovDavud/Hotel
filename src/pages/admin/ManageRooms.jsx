import { useEffect, useState } from "react";
import { rooms as defaultRooms } from "../../data/rooms";

export default function ManageRooms() {
  const [rooms, setRooms] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    capacity: "",
    image: "",
    description: "",
    status: "available"
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("rooms"));
    if (stored && stored.length > 0) {
      setRooms(stored);
    } else {
      setRooms(defaultRooms);
      localStorage.setItem("rooms", JSON.stringify(defaultRooms));
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.price || !formData.capacity) {
      alert("Zəhmət olmasa bütün sahələri doldurun!");
      return;
    }

    let updatedRooms;

    if (editId) {
      updatedRooms = rooms.map((r) =>
        r.id === editId ? { ...formData, id: editId } : r
      );
      setEditId(null);
    } else {
      const newRoom = {
        ...formData,
        id: Date.now(),
        price: Number(formData.price),
        capacity: Number(formData.capacity)
      };
      updatedRooms = [...rooms, newRoom];
    }

    setRooms(updatedRooms);
    localStorage.setItem("rooms", JSON.stringify(updatedRooms));
    setFormData({
      name: "",
      price: "",
      capacity: "",
      image: "",
      description: "",
      status: "available"
    });
  };

  const handleEdit = (id) => {
    const room = rooms.find((r) => r.id === id);
    setFormData(room);
    setEditId(id);
  };

  const handleDelete = (id) => {
    const updated = rooms.filter((r) => r.id !== id);
    setRooms(updated);
    localStorage.setItem("rooms", JSON.stringify(updated));
  };

  return (
    <div className="p-8 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        🏠 Otaqları idarə et
      </h2>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"
      >
        <input
          type="text"
          name="name"
          placeholder="Otaq adı"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="number"
          name="price"
          placeholder="Qiymət ($)"
          value={formData.price}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="number"
          name="capacity"
          placeholder="Tutum (nəfər)"
          value={formData.capacity}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="image"
          placeholder="Şəkil linki"
          value={formData.image}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <textarea
          name="description"
          placeholder="Təsvir"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 rounded sm:col-span-2"
        />
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border p-2 rounded sm:col-span-2"
        >
          <option value="available">Mövcuddur</option>
          <option value="booked">Dolu</option>
        </select>
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 sm:col-span-2 transition"
        >
          {editId ? "Yenilə" : "Əlavə et"}
        </button>
      </form>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-blue-600 text-white">
            <th className="py-2 px-4 text-left">Otaq</th>
            <th className="py-2 px-4 text-left">Qiymət</th>
            <th className="py-2 px-4 text-left">Tutum</th>
            <th className="py-2 px-4 text-left">Status</th>
            <th className="py-2 px-4 text-left">Əməliyyat</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((room) => (
            <tr
              key={room.id}
              className="border-b hover:bg-gray-50 transition"
            >
              <td className="py-2 px-4">{room.name}</td>
              <td className="py-2 px-4">${room.price}</td>
              <td className="py-2 px-4">{room.capacity} nəfər</td>
              <td
                className={`py-2 px-4 font-semibold ${
                  room.status === "available"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {room.status === "available" ? "Mövcuddur" : "Dolu"}
              </td>
              <td className="py-2 px-4 flex gap-2">
                <button
                  onClick={() => handleEdit(room.id)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                >
                  Dəyiş
                </button>
                <button
                  onClick={() => handleDelete(room.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                >
                  Sil
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
