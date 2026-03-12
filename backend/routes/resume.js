const express = require("express");
const multer = require("multer");

const parseResume = require("../services/parser");
const extractSkills = require("../services/extractSkills");
const matchSkills = require("../services/matchEngine");

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("resume"), async (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({ message: "No resume uploaded" });
    }

    const jobDescription = req.body.jobDescription;

    if (!jobDescription) {
      return res.status(400).json({ message: "Job description missing" });
    }

    // 1️⃣ Parse Resume
    const resumeText = await parseResume(req.file.path);

    // 2️⃣ Extract Skills
    const resumeSkills = extractSkills(resumeText);
    const jdSkills = extractSkills(jobDescription);

    // 3️⃣ Match Skills
    const result = matchSkills(resumeSkills, jdSkills);

    res.json({
      resumeSkills,
      jdSkills,
      ...result
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;