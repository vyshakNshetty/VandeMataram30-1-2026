import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../../service/api";
import Logo from '../../assets/logo/logo.png';

export default function Navbar({ onToggleSidebar }) {
  const [email, setEmail] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await axios.get("me/");
        setEmail(res.data.email);
      } catch (err) {
        console.error("Failed to fetch user:", err);
        setEmail(null);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  return (
    <header className="w-full bg-gradient-to-t from-slate-800 to-slate-800 px-4 py-3 flex items-center justify-between sticky top-0 z-50">
      {/* Left: Logo + Title */}
      <div className="flex items-center gap-3">
        {/* Mobile Sidebar Toggle */}
        <button
          onClick={onToggleSidebar}
          className="text-white md:hidden focus:outline-none"
          aria-label="Toggle Sidebar"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <img
          src={Logo}
          alt="Vande Mataram Gurukulam Logo"
          className="h-10 w-auto sm:h-12 object-contain"
        />
        <div className="text-white font-extrabold text-lg sm:text-2xl tracking-tight">
          Vande Mataram Gurukulam
        </div>
      </div>

      {/* Right: User Info & Logout */}
      <div className="flex items-center gap-2 sm:gap-4">
        {email && (
          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-700 bg-gray-100 px-3 py-1.5 rounded-full">
            <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center font-semibold">
              {email.charAt(0).toUpperCase()}
            </div>
            <span className="hidden sm:inline">{email}</span>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-md text-sm transition shadow-sm"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
