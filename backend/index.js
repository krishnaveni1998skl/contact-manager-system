const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./Config/db");
const errorHandler = require("./Middleware/error.middleware");
dotenv.config();
const cors = require("cors");
const categoryRoutes = require("./Routes/category.routes");
const app = express();

connectDB();

app.use(express.json());
app.use("/uploads", express.static("uploads"));


app.get("/", (req, res) => {
  res.send("Contact Manager System API is Running...");
});
app.use(cors());
// Add this line
app.use("/api/auth", require("./Routes/auth.routes"));
app.use("/api/contacts", require("./Routes/contact.routes"));
app.use("/api/categories", categoryRoutes);
app.use("/api/upload", require("./Routes/upload.routes"));
app.use(errorHandler);
const PORT = process.env.PORT || 5000;

const authMiddleware = require("./Middleware/auth.middleware");

app.get("/api/profile", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "Protected Route Accessed Successfully",
    user: req.user,
  });
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
