import { NavLink } from "react-router-dom";
import { Fragment } from "react";

export default function Sidebar({ isOpen, onClose }) {
  const navItems = [
    { name: "Home", path: "/dashboard/home" },
    { name: "Backgrounds", path: "/dashboard/bggrounds" },
    { name: "Voluenterr Experience", path: "/dashboard/voluenterr_experience_form" },
    { name: "News", path: "/dashboard/news" },
    { name: "Activities", path: "/dashboard/activities" },
    { name: "Gallery", path: "/dashboard/gallery" },
    { name: "Team", path: "/dashboard/team" },
    { name: "Board Team", path: "/dashboard/board_team" },
    { name: "Users", path: "/dashboard/users" },
    { name: "Password Reset", path: "/dashboard/reset_password" },

  ];

  return (
    <Fragment>
      {/* Backdrop - Mobile Only */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Panel */}
      <aside
        className={`
          fixed md:static z-50 top-0 left-0 h-full w-64 bg-gradient-to-b from-slate-700 to-slate-900 text-white shadow-lg transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* Header */}
        <div className="relative p-6 border-b border-slate-700">
          <div>
            <h2 className="text-xl font-bold tracking-tight">
              Vande Mataram Admin
            </h2>
            <p className="text-sm text-slate-400">Dashboard Panel</p>
          </div>

          {/* Close Button - Mobile Only */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 md:hidden text-white text-2xl font-bold hover:text-red-500 focus:outline-none"
            aria-label="Close Sidebar"
          >
            &times;
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map(({ name, path }) => (
            <NavLink
              key={path}
              to={path}
              onClick={onClose} // Close on click (mobile)
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  isActive
                    ? "bg-slate-700 text-white"
                    : "text-slate-300 hover:bg-slate-700 hover:text-white"
                }`
              }
            >
              {name}
            </NavLink>
          ))}
        </nav>
      </aside>
    </Fragment>
  );
}
