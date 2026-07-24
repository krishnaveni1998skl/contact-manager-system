const Contact = require("../Models/contact.model");
const fs = require("fs");
const path = require("path");
// Create Contact
// Create Contact
const createContact = async (req, res) => {
  try {

     console.log("BODY:", req.body);
     console.log("FILE:", req.file);
    const { name, phone, email, address } = req.body;

    // Name validation
    if (!name) {
      return res.status(400).json({
        message: "Name is required",
      });
    }

    // Email validation
    if (!email) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    const emailRegex = /^\S+@\S+\.\S+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email format",
      });
    }

    // Phone validation
    if (!phone) {
      return res.status(400).json({
        message: "Phone number is required",
      });
    }

    if (!/^\d{10}$/.test(phone)) {
      return res.status(400).json({
        message: "Phone number must be exactly 10 digits",
      });
    }

    const contact = await Contact.create({
      name,
      phone,
      email,
      address,
      image: req.file ? req.file.filename : "",
      user: req.user.id,
    });

    res.status(201).json({
      message: "Contact created successfully",
      contact,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Get All Contacts with Pagination & Sorting
const getAllContacts = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;

    const sortField = req.query.sort || "createdAt";
    const order = req.query.order === "asc" ? 1 : -1;

    const skip = (page - 1) * limit;

    const contacts = await Contact.find({
      user: req.user.id,
    })
      .populate("user", "name email")
      .sort({ [sortField]: order })
      .skip(skip)
      .limit(limit);

    const totalContacts = await Contact.countDocuments({
      user: req.user.id,
    });

    res.status(200).json({
      message: "Contacts fetched successfully",
      currentPage: page,
      totalPages: Math.ceil(totalContacts / limit),
      totalContacts,
      contacts,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Search Contacts
const searchContacts = async (req, res) => {
  try {
    const { name } = req.query;

    const contacts = await Contact.find({
      user: req.user.id,
      name: {
        $regex: name,
        $options: "i",
      },
    });

    res.status(200).json({
      message: "Search completed successfully",
      contacts,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Single Contact
const getSingleContact = async (req, res) => {
  try {
    const contact = await Contact.findOne({
      _id: req.params.id,
      user: req.user.id,
    }).populate("user", "name email");

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found",
      });
    }

    res.status(200).json({
      message: "Contact fetched successfully",
      contact,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Contact
const updateContact = async (req, res) => {
  try {
    const contact = await Contact.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found",
      });
    }

    // Old image delete
    if (req.file && contact.image) {
      const imagePath = path.join(__dirname, "../uploads", contact.image);

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    // Prepare update data
    const updateData = {
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      address: req.body.address,
    };

    // If new image uploaded
    if (req.file) {
      updateData.image = req.file.filename;
    }

    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
      },
    );

    res.status(200).json({
      message: "Contact updated successfully",
      contact: updatedContact,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Delete Contact
// Delete Contact
const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found",
      });
    }

    // Delete image from uploads folder
    if (contact.image) {
      const imagePath = path.join(__dirname, "../uploads", contact.image);

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    // Delete contact from MongoDB
    await Contact.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Contact deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createContact,
  getAllContacts,
  getSingleContact,
  updateContact,
  deleteContact,
  searchContacts,
};
