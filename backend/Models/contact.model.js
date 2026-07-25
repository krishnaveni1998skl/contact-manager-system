const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },
    company: {
      type: String,
      default: "",
      trim: true,
    },
    address: {
      type: String,
      default: "",
    },
    image: {
      type: String,
      default: "",
    },
    favorite: {
      type: Boolean,
      default: false,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },
  },
  {
    timestamps: true,
  },
);


const categorySummary = async (req, res) => {
  try {
    const summary = await Contact.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(req.user.id),
          category: { $ne: null },
        },
      },
      {
        $lookup: {
          from: "categories",
          localField: "category",
          foreignField: "_id",
          as: "category",
        },
      },
      {
        $unwind: "$category",
      },
      {
        $group: {
          _id: "$category.name",
          totalContacts: { $sum: 1 },
        },
      },
      {
        $sort: {
          totalContacts: -1,
        },
      },
    ]);

    res.status(200).json({ summary });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = mongoose.model("Contact", contactSchema);
