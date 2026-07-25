const express = require("express");
const authMiddleware = require("../Middleware/auth.middleware");

const {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory,
} = require("../Controllers/category.controller");

const router = express.Router();

router.post("/", authMiddleware, createCategory);

router.get("/", authMiddleware, getAllCategories);
router.put("/:id", authMiddleware, updateCategory);
router.delete("/:id", authMiddleware, deleteCategory);
module.exports = router;
