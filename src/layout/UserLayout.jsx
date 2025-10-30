import { Outlet } from "react-router-dom";
import UserNavbar from "../components/UserNavbar";

export default function UserLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <UserNavbar />
      <main className="flex-1 bg-gray-50 p-6">
        <Outlet />
      </main>
      <footer className="bg-gray-800 text-white text-center py-3">
        © 2025 Hotel Booking System
      </footer>
    </div>
  );
}
