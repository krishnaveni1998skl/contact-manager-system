const express = require("express");
const authMiddleware = require("../Middleware/auth.middleware");
const upload = require("../Middleware/upload.middleware");
const csvUpload = require("../Middleware/csvUpload.middleware");
const {
  createContact,
  getAllContacts,
  getSingleContact,
  updateContact,
  deleteContact,
  searchContacts,
  toggleFavorite,
  filterContacts,
  importContacts,
  exportContacts,
  dashboardStats,
  categorySummary,
} = require("../Controllers/contact.controller");

const router = express.Router();

router.get("/dashboard-stats", authMiddleware, dashboardStats);
router.get("/category-summary", authMiddleware, categorySummary);
router.get("/", authMiddleware, getAllContacts);

router.get("/search", authMiddleware, searchContacts);

router.get("/filter", authMiddleware, filterContacts);



router.post("/", authMiddleware, upload.single("image"), createContact);

router.post(
  "/import",
  authMiddleware,
  csvUpload.single("file"),
  importContacts,
);
router.get("/export", authMiddleware, exportContacts);



router.put("/:id", authMiddleware, upload.single("image"), updateContact);

router.patch("/:id/favorite", authMiddleware, toggleFavorite);

router.delete("/:id", authMiddleware, deleteContact);
module.exports = router;
router.get("/:id", authMiddleware, getSingleContact);