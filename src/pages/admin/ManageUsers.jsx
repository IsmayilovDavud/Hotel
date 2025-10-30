import { useEffect, useState } from "react";
import { users as defaultUsers } from "../../data/users";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    fullName: "",
    role: "user"
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("users"));
    if (stored && stored.length > 0) {
      setUsers(stored);
    } else {
      setUsers(defaultUsers);
      localStorage.setItem("users", JSON.stringify(defaultUsers));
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

    if (!formData.username || !formData.password || !formData.fullName) {
      alert("Zəhmət olmasa bütün sahələri doldurun!");
      return;
    }

    let updated;

    if (editId) {
      updated = users.map((u) =>
        u.id === editId ? { ...formData, id: editId } : u
      );
      setEditId(null);
    } else {
      const newUser = { ...formData, id: Date.now() };
      updated = [...users, newUser];
    }

    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
    setFormData({ username: "", password: "", fullName: "", role: "user" });
  };

  const handleEdit = (id) => {
    const user = users.find((u) => u.id === id);
    setFormData(user);
    setEditId(id);
  };

  const handleDelete = (id) => {
    const updated = users.filter((u) => u.id !== id);
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
  };

  return (
    <div className="p-8 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">👥 İstifadəçilər</h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"
      >
        <input
          type="text"
          name="username"
          placeholder="İstifadəçi adı"
          value={formData.username}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="password"
          name="password"
          placeholder="Şifrə"
          value={formData.password}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="fullName"
          placeholder="Tam ad"
          value={formData.fullName}
          onChange={handleChange}
          className="border p-2 rounded sm:col-span-2"
        />
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="border p-2 rounded sm:col-span-2"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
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
            <th className="py-2 px-4 text-left">ID</th>
            <th className="py-2 px-4 text-left">Ad Soyad</th>
            <th className="py-2 px-4 text-left">İstifadəçi adı</th>
            <th className="py-2 px-4 text-left">Rolu</th>
            <th className="py-2 px-4 text-left">Əməliyyat</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-b hover:bg-gray-50 transition">
              <td className="py-2 px-4">{u.id}</td>
              <td className="py-2 px-4">{u.fullName}</td>
              <td className="py-2 px-4">{u.username}</td>
              <td
                className={`py-2 px-4 font-semibold ${
                  u.role === "admin" ? "text-red-600" : "text-green-600"
                }`}
              >
                {u.role === "admin" ? "Admin" : "User"}
              </td>
              <td className="py-2 px-4 flex gap-2">
                <button
                  onClick={() => handleEdit(u.id)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                >
                  Dəyiş
                </button>
                <button
                  onClick={() => handleDelete(u.id)}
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
