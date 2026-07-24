import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditContact() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [preview, setPreview] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    image: null,
  });

  useEffect(() => {
    fetchContact();
  }, []);

  const fetchContact = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get(`/contacts/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const contact = res.data.contact;

      setFormData({
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        address: contact.address,
        image: null,
      });

      if (contact.image) {
        setPreview(`http://localhost:5000/uploads/${contact.image}`);
      }
    } catch (error) {
      alert("Failed to load contact");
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

    try {
      const data = new FormData();

      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("address", formData.address);

      if (formData.image) {
        data.append("image", formData.image);
      }

      const token = localStorage.getItem("token");

      const res = await api.put(`/contacts/${id}`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert(res.data.message);

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Update failed");
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-800 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-white mb-8">
          Edit Contact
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

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full mb-4 p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 outline-none focus:border-cyan-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full mb-4 p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 outline-none focus:border-cyan-400"
          />

          <input
            type="text"
            name="phone"
            placeholder="Enter Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full mb-4 p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 outline-none focus:border-cyan-400"
          />

          <textarea
            name="address"
            rows="3"
            placeholder="Enter Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full mb-6 p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 outline-none focus:border-cyan-400"
          ></textarea>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="w-1/2 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-1/2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:scale-105 transition"
            >
              Update Contact
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditContact;