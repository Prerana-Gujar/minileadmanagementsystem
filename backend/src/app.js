const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const leadRoutes = require("./routes/leadRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/leads", leadRoutes);

app.get("/", (req, res) => {
  res.send("Mini Lead Management Backend Running");
});

app.listen(process.env.PORT, () => {
  console.log("Server Started On Port 5000");
});