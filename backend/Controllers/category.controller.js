const Category = require("../Models/category.model");
const Contact = require("../Models/contact.model");
// Create Category
const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const exists = await Category.findOne({
      name: name.trim(),
      user: req.user.id,
    });

    if (exists) {
      return res.status(400).json({
        message: "Category already exists",
      });
    }

    const category = await Category.create({
      name,
      user: req.user.id,
    });

    res.status(201).json({
      message: "Category created successfully",
      category,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({
      user: req.user.id,
    });

    res.status(200).json({
      categories,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Update Category
const updateCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const exists = await Category.findOne({
      name: name.trim(),
      user: req.user.id,
      _id: { $ne: req.params.id },
    });

    if (exists) {
      return res.status(400).json({
        message: "Category already exists",
      });
    }

    if (!name.trim()) {
      return res.status(400).json({
        message: "Category name is required",
      });
    }

    const category = await Category.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        name,
      },
      {
        new: true,
      }
    );

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    res.status(200).json({
      message: "Category updated successfully",
      category,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Delete Category
const deleteCategory = async (req, res) => {
  try {
    // Check if category exists
    const category = await Category.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    // Check whether this category is used by any contact
    const contactExists = await Contact.findOne({
      category: req.params.id,
      user: req.user.id,
    });

    if (contactExists) {
      return res.status(400).json({
        message:
          "Category is assigned to contacts. Please change or delete those contacts first.",
      });
    }

    // Delete category
    await Category.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Category deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory,
};
