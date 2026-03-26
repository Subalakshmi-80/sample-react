import { Link, useLocation } from "react-router-dom";
import { FaTachometerAlt, FaFileUpload, FaUser } from "react-icons/fa";

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <FaTachometerAlt /> },
    { name: "Documents", path: "/upload", icon: <FaFileUpload /> },
    { name: "Profile", path: "/profile", icon: <FaUser /> },
  ];

  return (
    <div className="w-64 h-screen bg-blue-50 border-r shadow-md p-6 flex flex-col">
      <h1 className="text-2xl font-extrabold text-blue-700 mb-8 text-center">
        AI Learning
      </h1>

      <nav className="flex flex-col space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center px-4 py-2 rounded-lg transition-colors duration-200
              ${
                location.pathname === item.path
                  ? "bg-blue-600 text-white font-semibold"
                  : "text-blue-700 hover:bg-blue-200"
              }`}
          >
            <span className="mr-3 text-lg">{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="mt-auto text-sm text-gray-500 text-center">
        © 2026 AI Assistant
      </div>
    </div>
  );
}