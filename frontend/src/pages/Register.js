import { useState } from "react";
import API from "../api/api";
import { useNavigate ,Link} from "react-router-dom";
import toast from "react-hot-toast";
export default function Register() {
  const [data, setData] = useState({});
  const nav = useNavigate();

  const register = async () => {
  try {
    await API.post("/auth/register", data);

    toast.success("Account created successfully 🎉");  // 🟢 SUCCESS

    nav("/");  // Go to login page

  } catch (err) {
    toast.error(
      err.response?.data?.msg || "Registration failed ❌"
    );  // 🔴 ERROR
  }
};

  return (
      <div className="flex h-screen">

      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 bg-blue-600 text-white flex-col justify-center items-center">
        <h1 className="text-4xl font-bold">AI Learning Assistant</h1>
        <p className="mt-4 text-lg">Turn PDFs into smart learning 🚀</p>
      </div>

    {/* RIGHT SIDE */}
      <div className="flex flex-1 justify-center items-center">
        <div className="card w-96">
          <h2 className="text-2xl font-bold mb-6">Create Account</h2>

        <input placeholder="Name" className="input mt-6" onChange={(e)=>setData({...data,name:e.target.value})}/>
        <input placeholder="Email" className="input mt-6"
          onChange={(e)=>setData({...data,email:e.target.value})}
        />
        <input type="password" placeholder="Password" className="input mt-6"
          onChange={(e)=>setData({...data,password:e.target.value})}
        />

         <button onClick={register}className="btn-primary w-full mt-6">
            Register
          </button>
        <p className="mt-4 text-center">
                    Already have an account? <Link to="/" className="text-blue-600">Login</Link>
                  </p>
      </div>
    </div>
    </div>
  );
}