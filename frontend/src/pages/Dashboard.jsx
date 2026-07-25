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

  const [stats, setStats] = useState({
    totalContacts: 0,
    favoriteContacts: 0,
    recentlyAdded: 0,
    recentlyUpdated: 0,
    totalCategories: 0,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const limit = 6;

  const [categorySummary, setCategorySummary] = useState([]);
  useEffect(() => {
    fetchContacts(currentPage);
    fetchDashboardStats();
    fetchCategorySummary();
  }, [currentPage]);
  // Fetch All Contacts
  const fetchContacts = async (page = 1) => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get(`/contacts?page=${page}&limit=${limit}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setContacts(res.data.contacts);
      setTotalContacts(res.data.totalContacts);
      setCurrentPage(res.data.currentPage);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.log(error);
    }
  };  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/contacts/dashboard-stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  const fetchCategorySummary = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/contacts/category-summary", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCategorySummary(res.data.summary);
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
        fetchContacts(currentPage);
        return;
      }

      const res = await api.get(`/contacts/search?search=${value}`, {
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
      fetchContacts(currentPage);
      return;
    }

    try {
      const res = await api.get(`/contacts/filter?type=${value}`, {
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

      fetchContacts(currentPage);
      fetchDashboardStats();
      fetchCategorySummary();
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

      fetchContacts(currentPage);
      fetchDashboardStats();
      fetchCategorySummary();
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

         {/* Search */}
         <div className="w-full mb-4">
           <input
             type="text"
             placeholder="Search Contact..."
             value={search}
             onChange={(e) => handleSearch(e.target.value)}
             className="w-full lg:w-96 mx-auto block p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 outline-none focus:border-cyan-400"
           />
         </div>

         {/* Buttons */}
         <div className="grid grid-cols-2 md:grid-cols-4 lg:flex lg:flex-wrap lg:justify-center gap-3">
           {/* Filter */}
           <select
             value={filter}
             onChange={(e) => handleFilter(e.target.value)}
             className="p-3 rounded-xl bg-white/20 text-white border border-white/20 outline-none"
           >
             <option value="all" className="bg-gray-800">
               All Contacts
             </option>

             <option value="favorite" className="bg-gray-800">
               Favorite
             </option>

             <option value="recent" className="bg-gray-800">
               Recently Added
             </option>

             <option value="updated" className="bg-gray-800">
               Recently Updated
             </option>
           </select>

           {/* Add Contact */}
           <Link
             to="/add-contact"
             className="px-6 py-3 rounded-xl text-white text-center font-medium
            bg-white/10 backdrop-blur-lg
            border border-white/20
            transition-all duration-300
            hover:bg-cyan-500/20
            hover:border-cyan-400
            hover:shadow-[0_0_20px_rgba(34,211,238,0.45)]
            hover:scale-105"
           >
             + Add Contact
           </Link>

           {/* Categories */}
           <Link
             to="/categories"
             className="px-6 py-3 rounded-xl text-white text-center font-medium
            bg-white/10 backdrop-blur-lg
            border border-white/20
            transition-all duration-300
            hover:bg-cyan-500/20
            hover:border-cyan-400
            hover:shadow-[0_0_20px_rgba(34,211,238,0.45)]
            hover:scale-105"
           >
             Categories
           </Link>

           {/* Profile */}
           <Link
             to="/profile"
             className="px-6 py-3 rounded-xl text-white text-center font-medium
            bg-white/10 backdrop-blur-lg
            border border-white/20
            transition-all duration-300
            hover:bg-cyan-500/20
            hover:border-cyan-400
            hover:shadow-[0_0_20px_rgba(34,211,238,0.45)]
            hover:scale-105"
           >
             Profile
           </Link>

           {/* Change Password */}
           <Link
             to="/change-password"
             className="px-6 py-3 rounded-xl text-white text-center font-medium
            bg-white/10 backdrop-blur-lg
            border border-white/20
            transition-all duration-300
            hover:bg-cyan-500/20
            hover:border-cyan-400
            hover:shadow-[0_0_20px_rgba(34,211,238,0.45)]
            hover:scale-105"
           >
             Change Password
           </Link>

           {/* Export CSV */}
           <button
             onClick={handleExport}
             className="px-6 py-3 rounded-xl text-white text-center font-medium
            bg-white/10 backdrop-blur-lg
            border border-white/20
            transition-all duration-300
            hover:bg-cyan-500/20
            hover:border-cyan-400
            hover:shadow-[0_0_20px_rgba(34,211,238,0.45)]
            hover:scale-105"
           >
             Export CSV
           </button>

           {/* Logout */}
           <button
             onClick={handleLogout}
             className="px-6 py-3 rounded-xl text-white text-center font-medium
            bg-white/10 backdrop-blur-lg
            border border-white/20
            transition-all duration-300
            hover:bg-red-500/20
            hover:border-red-400
            hover:shadow-[0_0_20px_rgba(239,68,68,0.45)]
            hover:scale-105"
           >
             Logout
           </button>
         </div>

         {/* Dashboard Cards */}
         <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
           <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-5 text-center transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(34,211,238,0.35)]">
             <h3 className="text-gray-300 text-sm">👥 Total Contacts</h3>
             <p className="text-3xl font-bold text-white mt-2">
               {stats.totalContacts}
             </p>
           </div>

           <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-5 text-center transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,215,0,0.35)]">
             <h3 className="text-gray-300 text-sm">⭐ Favorites</h3>
             <p className="text-3xl font-bold text-white mt-2">
               {stats.favoriteContacts}
             </p>
           </div>

           <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-5 text-center transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(34,197,94,0.35)]">
             <h3 className="text-gray-300 text-sm">🆕 Added</h3>
             <p className="text-3xl font-bold text-white mt-2">
               {stats.recentlyAdded}
             </p>
           </div>

           <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-5 text-center transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(168,85,247,0.35)]">
             <h3 className="text-gray-300 text-sm">✏️ Updated</h3>
             <p className="text-3xl font-bold text-white mt-2">
               {stats.recentlyUpdated}
             </p>
           </div>

           <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-5 text-center transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(6,182,212,0.35)]">
             <h3 className="text-gray-300 text-sm">📂 Categories</h3>
             <p className="text-3xl font-bold text-white mt-2">
               {stats.totalCategories}
             </p>
           </div>
         </div>

         {/* Category Summary */}

         <div className="mt-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
           <h2 className="text-2xl font-bold text-white mb-5">
             📂 Category Summary
           </h2>

           {categorySummary.length === 0 ? (
             <p className="text-gray-300">No category data available.</p>
           ) : (
             <div className="space-y-3">
               {categorySummary.map((item) => (
                 <div
                   key={item._id}
                   className="flex justify-between items-center bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl px-5 py-4 transition-all duration-300 hover:bg-white/20 hover:scale-[1.02]"
                 >
                   <span className="text-white font-medium">{item._id}</span>

                   <span className="text-cyan-300 font-bold">
                     {item.totalContacts} Contacts
                   </span>
                 </div>
               ))}
             </div>
           )}
         </div>
         {/* Contact List */}

         {contacts.length === 0 ? (
           <div className="mt-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-10 text-center">
             <h2 className="text-2xl font-bold text-white">No Contacts Yet</h2>

             <p className="mt-3 text-gray-300">
               Click{" "}
               <span className="text-cyan-300 font-semibold">
                 "Add Contact"
               </span>{" "}
               to create your first contact.
             </p>
           </div>
         ) : (
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
             {contacts.map((contact) => (
               <div
                 key={contact._id}
                 className="transition-all duration-300 hover:scale-105 hover:-translate-y-1"
               >
                 <ContactCard
                   contact={contact}
                   handleDelete={handleDelete}
                   handleFavorite={handleFavorite}
                 />
               </div>
             ))}
           </div>
         )}
         <div className="flex justify-center items-center gap-3 mt-10">
           <button
             disabled={currentPage === 1}
             onClick={() => setCurrentPage(currentPage - 1)}
             className="px-4 py-2 bg-cyan-600 rounded-lg text-white disabled:opacity-40"
           >
             Previous
           </button>

           {[...Array(totalPages)].map((_, index) => (
             <button
               key={index}
               onClick={() => setCurrentPage(index + 1)}
               className={`px-4 py-2 rounded-lg ${
                 currentPage === index + 1
                   ? "bg-pink-500 text-white"
                   : "bg-white/20 text-white"
               }`}
             >
               {index + 1}
             </button>
           ))}

           <button
             disabled={currentPage === totalPages}
             onClick={() => setCurrentPage(currentPage + 1)}
             className="px-4 py-2 bg-cyan-600 rounded-lg text-white disabled:opacity-40"
           >
             Next
           </button>
         </div>
       </div>
     </div>
   </div>
 );

}

export default Dashboard;
