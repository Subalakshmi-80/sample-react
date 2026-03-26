import { useEffect, useState } from "react";
import API from "../api/api";
import MainLayout from "../components/MainLayout";
import toast from "react-hot-toast";

export default function Profile() {
  const [user, setUser] = useState({});
  const [originalUser, setOriginalUser] = useState({});
  const [password, setPassword] = useState("");

  // 🔹 Load profile
  useEffect(() => {
    API.get("/user/profile")
      .then((r) => {
        setUser(r.data);
        setOriginalUser(r.data); // store original for comparison
      })
      .catch(() => toast.error("Failed to load profile ❌"));
  }, []);

  // 🔹 Update profile
  const update = async () => {
    // Check if nothing changed
    if (
      user.name === originalUser.name &&
      user.email === originalUser.email
    ) {
      toast("No changes made 🙂");
      return;
    }

    try {
      await API.put("/user/profile", user);

      toast.success("Profile updated successfully ✅");

      // Update baseline
      setOriginalUser(user);
    } catch {
      toast.error("Update failed ❌");
    }
  };

  // 🔹 Change password
  const changePassword = async () => {
    if (!password) {
      toast.error("Enter a new password ❗");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters 🔒");
      return;
    }

    try {
      await API.put("/user/password", { password });

      toast.success("Password changed successfully 🔒");

      setPassword(""); // clear field
    } catch {
      toast.error("Password change failed ❌");
    }
  };

  return (
    <MainLayout>
      <div className="card w-96 p-6">

        <h2 className="font-bold text-xl mb-4">
          Profile
        </h2>

        {/* Name */}
        <label className="text-sm">Name</label>
        <input
          className="input"
          value={user.name || ""}
          onChange={(e) =>
            setUser({ ...user, name: e.target.value })
          }
        />

        {/* Email */}
        <label className="text-sm mt-3">Email</label>
        <input
          className="input mt-1"
          value={user.email || ""}
          onChange={(e) =>
            setUser({ ...user, email: e.target.value })
          }
        />

        {/* Update Button */}
        <button
          onClick={update}
          className="btn-primary mt-4 w-full"
        >
          Update Profile
        </button>

        {/* Password Section */}
        <h3 className="mt-8 font-bold">
          Change Password
        </h3>

        <input
          className="input mt-3"
          type="password"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={changePassword}
          className="btn-primary mt-3 w-full"
        >
          Change Password
        </button>

      </div>
    </MainLayout>
  );
}