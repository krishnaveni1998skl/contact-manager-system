import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
  const navigate = useNavigate();

  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchContacts();
  }, []);

  // Fetch All Contacts
  const fetchContacts = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/contacts", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setContacts(res.data.contacts);
    } catch (error) {
      console.log(error);
    }
  };

  // Search Contact
  const handleSearch = async (value) => {
    setSearch(value);

    try {
      const token = localStorage.getItem("token");

      if (value.trim() === "") {
        fetchContacts();
        return;
      }

      const res = await api.get(`/contacts/search?name=${value}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setContacts(res.data.contacts);
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Contact
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this contact?",
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const res = await api.delete(`/contacts/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert(res.data.message);

      fetchContacts();
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");

    alert("Logout Successful");

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-800 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white">Contact Dashboard</h1>

          <p className="text-gray-300 mt-3 text-lg">
            Welcome 👋 Manage your contacts easily.
          </p>

          {/* Search + Add + Logout */}
<div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 w-full overflow-hidden">

  {/* Search */}
  <input
    type="text"
    placeholder="Search Contact..."
    value={search}
    onChange={(e) => handleSearch(e.target.value)}
    className="
      w-full
      sm:w-64
      lg:w-96
      p-3
      rounded-xl
      bg-white/20
      text-white
      placeholder-gray-300
      border
      border-white/20
      outline-none
      focus:border-cyan-400
    "
  />

  {/* Add Contact */}
  <Link
    to="/add-contact"
    className="
      w-full
      sm:w-auto
      text-center
      bg-white/10
      backdrop-blur-md
      border
      border-cyan-400
      text-white
      px-6
      py-3
      rounded-xl
      font-semibold
      hover:bg-cyan-500
      hover:scale-105
      transition-all
      duration-300
    "
  >
    + Add Contact
  </Link>

  {/* Logout */}
  <button
    onClick={handleLogout}
    className="
      w-full
      sm:w-auto
      bg-white/10
      backdrop-blur-md
      border
      border-red-400
      text-white
      px-6
      py-3
      rounded-xl
      font-semibold
      hover:bg-red-500
      hover:scale-105
      transition-all
      duration-300
    "
  >
    Logout
  </button>



          </div>

          <p className="text-white text-2xl font-bold mt-8">
            Total Contacts : {contacts.length}
          </p>
        </div>

        {/* No Contacts */}
        {contacts.length === 0 ? (
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-10 text-center text-white">
            <h2 className="text-2xl font-semibold">No Contacts Yet</h2>

            <p className="mt-3 text-gray-300">
              Click "Add Contact" to create your first contact.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contacts.map((contact) => (
              <div
                key={contact._id}
                className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 text-white shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300"
              >
                {/* Contact Image */}
                <div className="flex justify-center mb-4">
                  <img
                    src={
                      contact.image
                        ? `http://localhost:5000/uploads/${contact.image}`
                        : "https://via.placeholder.com/120"
                    }
                    alt={contact.name}
                    className="w-28 h-28 rounded-full object-cover border-4 border-cyan-400"
                  />
                </div>

                {/* Contact Details */}
                <h2 className="text-2xl font-bold text-center mb-4">
                  {contact.name}
                </h2>

                <p className="mb-2">
                  <span className="font-semibold">Email :</span> {contact.email}
                </p>

                <p className="mb-2">
                  <span className="font-semibold">Phone :</span> {contact.phone}
                </p>

                <p className="mb-5">
                  <span className="font-semibold">Address :</span>{" "}
                  {contact.address}
                </p>

                {/* Buttons */}
                <div className="flex gap-2">
                  <Link
                    to={`/view-contact/${contact._id}`}
                    className="flex-1 text-center py-2 rounded-xl bg-white/10 backdrop-blur-md border border-cyan-400 text-white font-semibold hover:bg-cyan-500 hover:scale-105 transition-all duration-300"
                  >
                    View
                  </Link>

                  <Link
                    to={`/edit-contact/${contact._id}`}
                    className="flex-1 text-center py-2 rounded-xl bg-white/10 backdrop-blur-md border border-purple-400 text-white font-semibold hover:bg-purple-500 hover:scale-105 transition-all duration-300"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(contact._id)}
                    className="flex-1 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-red-400 text-white font-semibold hover:bg-red-500 hover:scale-105 transition-all duration-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;