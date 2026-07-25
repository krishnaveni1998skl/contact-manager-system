import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import ContactCard from "../components/ContactCard";

function Dashboard() {
  const navigate = useNavigate();

  const [contacts, setContacts] = useState([]);
  const [totalContacts, setTotalContacts] = useState(0);
  const [search, setSearch] = useState("");
const [filter, setFilter] = useState("all");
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
      setTotalContacts(res.data.totalContacts);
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
      setTotalContacts(res.data.contacts.length);
    } catch (error) {
      console.log(error);
    }
  };
const handleFilter = async (value) => {
  setFilter(value);

  const token = localStorage.getItem("token");

  if (value === "all") {
    fetchContacts();
    return;
  }

  try {
    const res = await api.get(`/contacts/filter?type=${value}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setContacts(res.data.contacts);

    // Filter செய்யப்பட்ட contacts count
    setTotalContacts(res.data.contacts.length);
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
  const handleFavorite = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.patch(
        `/contacts/${id}/favorite`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert(res.data.message);

      fetchContacts();
    } catch (error) {
      alert(error.response?.data?.message || "Favorite update failed");
    }
  };
  const handleExport = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/contacts/export", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([res.data]));

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "contacts.csv");

      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      alert("Export failed");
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
            <select
              value={filter}
              onChange={(e) => handleFilter(e.target.value)}
              className="p-3 rounded-xl bg-white/20 text-white border border-white/20 outline-none"
            >
              <option value="all" className="bg-gray-800 text-white">
                All Contacts
              </option>

              <option value="favorite" className="bg-gray-800 text-white">
                Favorite
              </option>

              <option value="recent" className="bg-gray-800 text-white">
                Recently Added
              </option>

              <option value="updated" className="bg-gray-800 text-white">
                Recently Updated
              </option>
            </select>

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
            <Link
              to="/categories"
              className="
    w-full
    sm:w-auto
    text-center
    bg-white/10
    backdrop-blur-md
    border
    border-purple-400
    text-white
    px-6
    py-3
    rounded-xl
    font-semibold
    hover:bg-purple-500
    hover:scale-105
    transition-all
    duration-300
  "
            >
              Categories
            </Link>
            <Link
              to="/change-password"
              className="w-full sm:w-auto text-center bg-white/10 backdrop-blur-md border border-yellow-400 text-white px-6 py-3 rounded-xl font-semibold hover:bg-yellow-500 transition-all duration-300"
            >
              Change Password
            </Link>
            <Link
              to="/profile"
              className="bg-white/10 border border-green-400 px-6 py-3 rounded-xl text-white hover:bg-green-500 transition"
            >
              Profile
            </Link>
            <button
              onClick={handleExport}
              className="
    w-full
    sm:w-auto
    bg-green-600
    hover:bg-green-700
    text-white
    px-6
    py-3
    rounded-xl
    font-semibold
    transition-all
    duration-300
  "
            >
              Export CSV
            </button>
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
            Total Contacts : {totalContacts}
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
              <ContactCard
                key={contact._id}
                contact={contact}
                handleDelete={handleDelete}
                handleFavorite={handleFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;