const express = require("express");
const upload = require("../Middleware/upload.middleware");

const router = express.Router();

router.post("/", upload.single("image"), (req, res) => {
  res.status(201).json({
    message: "Image uploaded successfully",
    file: req.file,
  });
});

module.exports = router;
