const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");//permission helper
const config = require("config");
const logger = require("./middlewares/logger");
const productRoutes = require("./routes/products");
    
const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);
app.use("/api/products", productRoutes);

mongoose
  .connect(config.get("mongoURI"))
  .then(function () { console.log("MongoDB connected"); })
  .catch(function (err) { console.error("MongoDB connection error:", err.message); });

app.get("/api/health", function (req, res) {
  res.json({ status: "ok" });//check if server is running
});

const PORT = config.get("port");
app.listen(PORT, function () {
  console.log("Server running on http://localhost:" + PORT);
});