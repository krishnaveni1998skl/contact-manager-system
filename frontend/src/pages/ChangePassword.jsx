import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function ChangePassword() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword:"",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      alert("New Password and Confirm Password do not match");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const res = await api.put("/auth/change-password", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert(res.data.message);

      setFormData({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Password change failed");
    }
  };
  
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-800">
      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl w-[400px] text-white shadow-xl"
      >
        <h1 className="text-3xl font-bold text-center mb-6">Change Password</h1>

        <input
          type="password"
          name="oldPassword"
          placeholder="Current Password"
          value={formData.oldPassword}
          onChange={handleChange}
          required
          className="w-full p-3 rounded-lg mb-4 bg-white/20 border border-white/20 outline-none"
        />

        <input
          type="password"
          name="newPassword"
          placeholder="NewPassword"
          value={formData.newPassword}
          onChange={handleChange}
          required
          className="w-full p-3 rounded-lg mb-6 bg-white/20 border border-white/20 outline-none"
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          className="w-full p-3 rounded-lg mb-6 bg-white/20 border border-white/20 outline-none"
        />

        <button
          type="submit"
          className="w-full bg-cyan-500 hover:bg-cyan-600 py-3 rounded-lg font-semibold"
        >
          Change Password
        </button>
      </form>
    </div>
  );
}

export default ChangePassword;
