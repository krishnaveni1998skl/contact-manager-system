import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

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

  const handleAddCategory = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      return alert("Category name is required");
    }

    try {
      const token = localStorage.getItem("token");

      const res = await api.post(
        "/categories",
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert(res.data.message);

      setName("");
      fetchCategories();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add category");
    }
  };

  const handleEdit = (category) => {
    setName(category.name);
    setEditId(category._id);
    setIsEditing(true);
  };

  const handleUpdateCategory = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      return alert("Category name is required");
    }

    try {
      const token = localStorage.getItem("token");

      const res = await api.put(
        `/categories/${editId}`,
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert(res.data.message);

      setName("");
      setEditId(null);
      setIsEditing(false);

      fetchCategories();
    } catch (error) {
      alert(error.response?.data?.message || "Update failed");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?",
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const res = await api.delete(`/categories/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert(res.data.message);

      if (editId === id) {
        setName("");
        setEditId(null);
        setIsEditing(false);
      }

      fetchCategories();
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };
const filteredCategories = categories.filter((cat) =>
  cat.name.toLowerCase().includes(search.toLowerCase()),
);
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-800 p-8">
      <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
        <h1 className="text-3xl font-bold text-white text-center mb-8">
          Categories Management
        </h1>

        {/* Add / Update Form */}
        <form
          onSubmit={isEditing ? handleUpdateCategory : handleAddCategory}
          className="flex gap-3 mb-8"
        >
          <input
            type="text"
            placeholder="Enter Category Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 outline-none focus:border-cyan-400"
          />

          <button
            type="submit"
            className="px-6 py-3 rounded-xl font-semibold text-white
                       bg-white/10 backdrop-blur-md border border-cyan-400
                       hover:bg-cyan-500 hover:scale-105
                       transition-all duration-300"
          >
            {isEditing ? "Update" : "Add"}
          </button>
        </form>
        <input
          type="text"
          placeholder="Search Category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full mb-6 p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 outline-none focus:border-cyan-400"
        />
        {/* Category List */}
        <div className="space-y-3">
          {categories.length === 0 ? (
            <p className="text-center text-white">No Categories Found</p>
          ) : (
          filteredCategories.map((cat) =>  (
              <div
                key={cat._id}
                className="flex justify-between items-center bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20"
              >
                <span className="text-white font-semibold text-lg">
                  {cat.name}
                </span>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleEdit(cat)}
                    className="px-4 py-2 rounded-xl font-semibold text-white
                               bg-white/10 backdrop-blur-md border border-yellow-400
                               hover:bg-yellow-500 hover:scale-105
                               transition-all duration-300"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(cat._id)}
                    className="px-4 py-2 rounded-xl font-semibold text-white
                               bg-white/10 backdrop-blur-md border border-red-400
                               hover:bg-red-500 hover:scale-105
                               transition-all duration-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Back Button */}
        <Link
          to="/dashboard"
          className="block mt-8 text-center
                     bg-white/10 backdrop-blur-md border border-purple-400
                     text-white py-3 rounded-xl font-semibold
                     hover:bg-purple-500 hover:scale-105
                     transition-all duration-300"
        >
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default Categories;
