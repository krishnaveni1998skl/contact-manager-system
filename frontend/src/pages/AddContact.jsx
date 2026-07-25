import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddContact() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    address: "",
    category: "",
    image: null,
  });

  const [preview, setPreview] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/categories", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCategories(res.data.categories);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    if (e.target.name === "image") {
      const file = e.target.files[0];

      setFormData({
        ...formData,
        image: file,
      });

      if (file) {
        setPreview(URL.createObjectURL(file));
      }
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.image) {
      return alert("Please select an image");
    }

    if (!formData.name.trim()) {
      return alert("Name is required");
    }

    if (!formData.email.trim()) {
      return alert("Email is required");
    }

    const emailRegex = /^\S+@\S+\.\S+$/;

    if (!emailRegex.test(formData.email)) {
      return alert("Invalid email format");
    }

    if (!formData.phone.trim()) {
      return alert("Phone number is required");
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      return alert("Phone number must be exactly 10 digits");
    }

    if (!formData.address.trim()) {
      return alert("Address is required");
    }

    if (!formData.category) {
      return alert("Please select a category");
    }

    try {
      const data = new FormData();

      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("company", formData.company);
      data.append("address", formData.address);
      data.append("category", formData.category);
      
      data.append("image", formData.image);

      const token = localStorage.getItem("token");

      const res = await api.post("/contacts", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert(res.data.message);

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create contact");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-800 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-white mb-8">
          Add Contact
        </h1>

        <form onSubmit={handleSubmit}>
          {/* Image */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-cyan-400 bg-white flex items-center justify-center">
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-6xl">👤</span>
              )}
            </div>

            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="mt-4 text-white"
            />
          </div>

          {/* Name */}
          <input
            type="text"
            name="name"
            required
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full mb-4 p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 outline-none focus:border-cyan-400"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            required
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full mb-4 p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 outline-none focus:border-cyan-400"
          />

          {/* Phone */}
          <input
            type="tel"
            name="phone"
            required
            maxLength={10}
            placeholder="Enter Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full mb-4 p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 outline-none focus:border-cyan-400"
          />
          {/* Company */}
          <input
            type="text"
            name="company"
            placeholder="Enter Company Name"
            value={formData.company}
            onChange={handleChange}
            className="w-full mb-4 p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 outline-none focus:border-cyan-400"
          />
          {/* Address */}
          <textarea
            name="address"
            rows="3"
            required
            placeholder="Enter Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full mb-4 p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 outline-none focus:border-cyan-400"
          ></textarea>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full mb-4 p-3 rounded-xl bg-white/20 text-white border border-white/20 outline-none focus:border-cyan-400"
          >
            <option value="" className="bg-gray-800 text-white">
              Select Category
            </option>

            {categories.map((cat) => (
              <option
                key={cat._id}
                value={cat._id}
                className="bg-gray-800 text-white"
              >
                {cat.name}
              </option>
            ))}
          </select>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="w-1/2 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-1/2 bg-gradient-to-r from-cyan-500 to-purple-600 hover:scale-105 transition text-white py-3 rounded-xl font-semibold"
            >
              Save Contact
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddContact;
