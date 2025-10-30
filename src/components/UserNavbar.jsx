import { Link } from "react-router-dom";

export default function UserNavbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-3 bg-blue-600 text-white shadow-md">
      <div className="font-bold text-xl">🏨 HotelBooking</div>
      <div className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/rooms">Rooms</Link>
        <Link to="/my-bookings">My Bookings</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </nav>
  );
}
