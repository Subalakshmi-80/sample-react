import { useState } from "react";
import API from "../api/api";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
export default function Login() {
  const [data, setData] = useState({});
  const nav = useNavigate();

 const login = async () => {
  try {
    const res = await API.post("/auth/login", data);

    localStorage.setItem("token", res.data.token);

    toast.success("Login successful ✅");   // 🟢 SUCCESS

    nav("/dashboard");

  } catch (err) {
    toast.error("Invalid credentials ❌");  // 🔴 ERROR
  }
};

  return (
    <div className="flex h-screen">

      {/* LEFT */}
      <div className="hidden md:flex w-1/2 bg-blue-600 text-white flex-col justify-center items-center">
        <h1 className="text-4xl font-bold">
          AI Learning Assistant
        </h1>
        <p className="mt-4">
          Turn PDFs into smart learning 🚀
        </p>
      </div>

      {/* RIGHT */}
      <div className="flex flex-1 justify-center items-center">
        <div className="card w-96">

          <h2 className="text-2xl font-bold mb-6">Login</h2>

          <input
            className="input"
            placeholder="Email"
            onChange={(e) =>
              setData({ ...data, email: e.target.value })
            }
          />

          <input
            className="input mt-4"
            type="password"
            placeholder="Password"
            onChange={(e) =>
              setData({ ...data, password: e.target.value })
            }
          />

          <button
            onClick={login}
            className="btn-primary w-full mt-6"
          >
            Login
          </button>

          <p className="mt-4 text-center">
            New user?
            <Link to="/register" className="text-blue-600">
              Register
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}