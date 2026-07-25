import { Link } from "react-router-dom";

function ContactCard({ contact, handleDelete, handleFavorite }) {
  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 text-white shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300">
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
      <h2 className="text-2xl font-bold text-center mb-4">{contact.name}</h2>

      <p className="mb-2">
        <span className="font-semibold">Email :</span> {contact.email}
      </p>

      <p className="mb-2">
        <span className="font-semibold">Phone :</span> {contact.phone}
      </p>

      <p className="mb-2">
        <span className="font-semibold">Company :</span>{" "}
        {contact.company || "N/A"}
      </p>

      <p className="mb-2">
        <span className="font-semibold">Address :</span>{" "}
        {contact.address || "N/A"}
      </p>

      <p className="mb-5">
        <span className="font-semibold">Category :</span>{" "}
        {contact.category?.name || "No Category"}
      </p>

      {/* Favorite Button */}
      <button
        onClick={() => handleFavorite(contact._id)}
        className={`w-full mb-4 py-2 rounded-xl font-semibold transition ${
          contact.favorite
            ? "bg-pink-500 hover:bg-pink-600 text-white"
            : "bg-white/10 backdrop-blur-md border border-pink-400 text-white hover:bg-pink-500"
        }`}
      >
        {contact.favorite ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
      </button>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <Link
          to={`/view-contact/${contact._id}`}
          className="flex-1 text-center py-2 rounded-xl bg-white/10 backdrop-blur-md border border-cyan-400 text-white font-semibold hover:bg-cyan-500 transition"
        >
          View
        </Link>

        <Link
          to={`/edit-contact/${contact._id}`}
          className="flex-1 text-center py-2 rounded-xl bg-white/10 backdrop-blur-md border border-purple-400 text-white font-semibold hover:bg-purple-500 transition"
        >
          Edit
        </Link>

        <button
          onClick={() => handleDelete(contact._id)}
          className="flex-1 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-red-400 text-white font-semibold hover:bg-red-500 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ContactCard;
