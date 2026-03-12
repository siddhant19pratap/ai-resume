require("dotenv").config();

const express = require("express");
const cors = require("cors");

const resumeRoutes = require("./routes/resume");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", resumeRoutes);

app.get("/", (req, res) => {
  res.send("Resume AI Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});