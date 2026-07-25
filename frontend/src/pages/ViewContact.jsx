import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function ViewContact() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [contact, setContact] = useState(null);

  useEffect(() => {
    fetchContact();
  }, [id]);

  const fetchContact = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get(`/contacts/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setContact(res.data.contact);
    } catch (error) {
      console.log(error);
      alert("Failed to load contact");
    }
  };

  if (!contact) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-800 text-white text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-800 flex justify-center items-center px-4 py-10">
      <div className="w-full max-w-lg bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl p-8 text-white">
        <h1 className="text-3xl font-bold text-center mb-8">Contact Details</h1>

        <div className="flex justify-center mb-6">
          <img
            src={
              contact.image
                ? `http://localhost:5000/uploads/${contact.image}`
                : "https://via.placeholder.com/150"
            }
            alt={contact.name}
            className="w-40 h-40 rounded-full object-cover border-4 border-cyan-400"
          />
        </div>

        <div className="space-y-4 text-lg">
          <p>
            <span className="font-semibold">Name:</span> {contact.name}
          </p>

          <p>
            <span className="font-semibold">Email:</span> {contact.email}
          </p>

          <p>
            <span className="font-semibold">Phone:</span> {contact.phone}
          </p>
          <p>
            <span className="font-semibold">Company:</span>{" "}
            {contact.company || "N/A"}
          </p>
          <p>
            <span className="font-semibold">Address:</span> {contact.address}
          </p>
          <p>
            <strong>Category:</strong> {contact.category?.name || "No Category"}
          </p>
          <p>
            <span className="font-semibold">Created:</span>{" "}
            {new Date(contact.createdAt).toLocaleString()}
          </p>
          <p>
            <span className="font-semibold">Updated:</span>{" "}
            {new Date(contact.updatedAt).toLocaleString()}
          </p>
        </div>
        <p>
          <span className="font-semibold">Favorite:</span>{" "}
          {contact.favorite ? "⭐ Yes" : "No"}
        </p>

        <div className="flex gap-4 mt-8">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex-1 bg-white/20 hover:bg-red-500 border border-red-400 py-3 rounded-xl transition"
          >
            Back
          </button>

          <Link
            to={`/edit-contact/${contact._id}`}
            className="flex-1 bg-white/20 hover:bg-purple-500 border border-purple-400 py-3 rounded-xl text-center transition"
          >
            Edit
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ViewContact;