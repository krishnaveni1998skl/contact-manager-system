const express = require("express");
const authMiddleware = require("../Middleware/auth.middleware");
const upload = require("../Middleware/upload.middleware");
const {
  createContact,
  getAllContacts,
  getSingleContact,
  updateContact,
  deleteContact,
  searchContacts,
} = require("../Controllers/contact.controller");

const router = express.Router();


router.get("/", authMiddleware, getAllContacts);
router.get("/search", authMiddleware, searchContacts);
router.get("/:id", authMiddleware, getSingleContact);
router.post("/", authMiddleware, upload.single("image"), createContact);
router.put("/:id", authMiddleware, upload.single("image"), updateContact);
router.delete("/:id", authMiddleware, deleteContact);
module.exports = router;
