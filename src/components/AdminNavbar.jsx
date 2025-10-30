import { Link } from "react-router-dom";

export default function AdminNavbar() {
  return (
    <nav className="flex flex-col gap-4">
      <h2 className="text-xl font-bold mb-4">Admin Panel</h2>
      <Link to="/admin/dashboard">📊 Dashboard</Link>
      <Link to="/admin/rooms">🏠 Manage Rooms</Link>
      <Link to="/admin/bookings">🧾 Bookings</Link>
      <Link to="/admin/users">👥 Users</Link>
    </nav>
  );
}
