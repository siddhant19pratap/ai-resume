require("dotenv").config();

const express = require("express");
const cors = require("cors");

const resumeRoutes = require("./routes/resume");
<<<<<<< HEAD
const jobRoutes = require("./routes/jobs");
const interviewRoutes = require("./routes/interview"); // ✅ NEW
=======
>>>>>>> 04d6e0920d9ccd4f008fb17a986b834bba3a6665

const app = express();

app.use(cors());
app.use(express.json());

<<<<<<< HEAD
// Resume parsing routes
app.use("/api", resumeRoutes);

// Job posting routes
app.use("/api/jobs", jobRoutes);

// Interview question generation routes
app.use("/api/interview", interviewRoutes); // ✅ NEW

=======
app.use("/api", resumeRoutes);

>>>>>>> 04d6e0920d9ccd4f008fb17a986b834bba3a6665
app.get("/", (req, res) => {
  res.send("Resume AI Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
<<<<<<< HEAD
}); 
=======
});
>>>>>>> 04d6e0920d9ccd4f008fb17a986b834bba3a6665
