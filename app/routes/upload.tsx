import { useState } from "react";
<<<<<<< HEAD
import { useNavigate, useLocation } from "react-router";

export default function Upload() {

  const navigate = useNavigate();
  const location = useLocation();

  const [file, setFile] = useState<File | null>(null);

  // Prefill JD if coming from Jobs page
  const [jobDescription, setJobDescription] = useState(
    location.state?.jobDescription || ""
  );
=======
import ScoreCircle from "~/components/Scorecircle";

export default function Upload() {

  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");

  const [score, setScore] = useState<number | null>(null);
  const [matchedSkills, setMatchedSkills] = useState<string[]>([]);
  const [missingSkills, setMissingSkills] = useState<string[]>([]);
>>>>>>> 04d6e0920d9ccd4f008fb17a986b834bba3a6665

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async () => {

    if (!file) {
      alert("Please upload a resume");
      return;
    }

<<<<<<< HEAD
    if (!jobDescription.trim()) {
      alert("Job description missing");
=======
    if (!jobDescription) {
      alert("Please paste a job description");
>>>>>>> 04d6e0920d9ccd4f008fb17a986b834bba3a6665
      return;
    }

    try {

      setLoading(true);
      setError("");

      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobDescription", jobDescription);

      const res = await fetch("http://localhost:5000/api/upload", {
        method: "POST",
        body: formData,
      });

<<<<<<< HEAD
      if (!res.ok) {
        throw new Error("Server error");
      }

      const data = await res.json();

      navigate("/result", {
        state: {
          score: data?.score ?? 0,
          matchedSkills: data?.matchedSkills ?? [],
          missingSkills: data?.missingSkills ?? []
        }
      });
=======
      const data = await res.json();

      setScore(data?.score ?? 0);
      setMatchedSkills(data?.matchedSkills ?? []);
      setMissingSkills(data?.missingSkills ?? []);
>>>>>>> 04d6e0920d9ccd4f008fb17a986b834bba3a6665

    } catch (err) {

      console.error(err);
<<<<<<< HEAD
      setError("Failed to analyze resume. Please try again.");
=======
      setError("Something went wrong while analyzing the resume.");
>>>>>>> 04d6e0920d9ccd4f008fb17a986b834bba3a6665

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-16 px-6">

      <h1 className="text-4xl font-bold text-center mb-12">
        Upload Resume & Job Description
      </h1>

<<<<<<< HEAD
=======
      {/* INPUT GRID */}
>>>>>>> 04d6e0920d9ccd4f008fb17a986b834bba3a6665
      <div className="grid md:grid-cols-2 gap-8">

        {/* Resume Upload */}
        <div className="bg-white border rounded-xl shadow-sm p-6">
<<<<<<< HEAD

=======
>>>>>>> 04d6e0920d9ccd4f008fb17a986b834bba3a6665
          <h2 className="text-xl font-semibold mb-4">
            Upload Resume
          </h2>

          <div className="border-2 border-dashed rounded-lg p-10 text-center hover:border-indigo-500 transition">

            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />

            <p className="text-sm text-gray-500 mt-2">
              Upload your resume (PDF)
            </p>

          </div>
<<<<<<< HEAD

=======
>>>>>>> 04d6e0920d9ccd4f008fb17a986b834bba3a6665
        </div>

        {/* Job Description */}
        <div className="bg-white border rounded-xl shadow-sm p-6">
<<<<<<< HEAD

          <h2 className="text-xl font-semibold mb-4">
            Job Description
          </h2>

          <textarea
            rows={10}
            value={jobDescription}
            readOnly={!!location.state?.jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
=======
          <h2 className="text-xl font-semibold mb-4">
            Paste Job Description
          </h2>

          <textarea
            placeholder="Paste the job description here..."
            rows={10}
            className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
>>>>>>> 04d6e0920d9ccd4f008fb17a986b834bba3a6665
          />

        </div>

      </div>

<<<<<<< HEAD
      {/* Analyze Button */}
      <div className="flex justify-center mt-10">
        <button
          onClick={handleUpload}
          disabled={loading}
          className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-60"
=======
      {/* BUTTON */}
      <div className="flex justify-center mt-10">
        <button
          onClick={handleUpload}
          className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
>>>>>>> 04d6e0920d9ccd4f008fb17a986b834bba3a6665
        >
          {loading ? "Analyzing..." : "Analyze Resume Match"}
        </button>
      </div>

<<<<<<< HEAD
      {/* Error */}
=======
      {/* ERROR */}
>>>>>>> 04d6e0920d9ccd4f008fb17a986b834bba3a6665
      {error && (
        <div className="text-red-500 text-center mt-6">
          {error}
        </div>
      )}

<<<<<<< HEAD
=======
      {/* RESULT */}
      {score !== null && !loading && (

        <div className="mt-16 bg-white border rounded-xl shadow-sm p-8">

          <div className="flex flex-col items-center mb-10">

            <h2 className="text-2xl font-semibold mb-6">
              Resume Match Score
            </h2>

            <ScoreCircle score={score} />

          </div>

          <div className="grid md:grid-cols-2 gap-10">

            {/* Matched Skills */}
            <div>

              <h3 className="text-lg font-semibold mb-4 text-green-600">
                Matched Skills
              </h3>

              <ul className="space-y-2">
                {matchedSkills.map((skill, index) => (
                  <li key={index} className="flex items-center gap-2">
                    ✔ {skill}
                  </li>
                ))}
              </ul>

            </div>

            {/* Missing Skills */}
            <div>

              <h3 className="text-lg font-semibold mb-4 text-red-600">
                Missing Skills
              </h3>

              <ul className="space-y-2">
                {missingSkills.map((skill, index) => (
                  <li key={index} className="flex items-center gap-2">
                    ✘ {skill}
                  </li>
                ))}
              </ul>

            </div>

          </div>

        </div>

      )}

>>>>>>> 04d6e0920d9ccd4f008fb17a986b834bba3a6665
    </div>
  );
}