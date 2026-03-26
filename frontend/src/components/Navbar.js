import { useContext } from "react";
import AppContext from "../context/AppContext";


import { useNavigate, Link } from "react-router-dom";


export default function Navbar() {
  const { user } = useContext(AppContext);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="flex justify-between p-4 bg-white border-b">
       <h1 className="text-2xl font-bold text-blue-700">Welcome, {user?.name}</h1>

      <div>
         <Link to="/profile" className="text-blue-600">
              👤
            </Link> {user?.name}
        <button onClick={logout} className="ml-4 text-red-500">
          Logout
        </button>
      </div>
    </div>
  );
}