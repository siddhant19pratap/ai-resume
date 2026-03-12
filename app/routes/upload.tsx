import { useState } from "react";
import ScoreCircle from "~/components/Scorecircle";

export default function Upload() {

  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");

  const [score, setScore] = useState<number | null>(null);
  const [matchedSkills, setMatchedSkills] = useState<string[]>([]);
  const [missingSkills, setMissingSkills] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async () => {

    if (!file) {
      alert("Please upload a resume");
      return;
    }

    if (!jobDescription) {
      alert("Please paste a job description");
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

      const data = await res.json();

      setScore(data?.score ?? 0);
      setMatchedSkills(data?.matchedSkills ?? []);
      setMissingSkills(data?.missingSkills ?? []);

    } catch (err) {

      console.error(err);
      setError("Something went wrong while analyzing the resume.");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-16 px-6">

      <h1 className="text-4xl font-bold text-center mb-12">
        Upload Resume & Job Description
      </h1>

      {/* INPUT GRID */}
      <div className="grid md:grid-cols-2 gap-8">

        {/* Resume Upload */}
        <div className="bg-white border rounded-xl shadow-sm p-6">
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
        </div>

        {/* Job Description */}
        <div className="bg-white border rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4">
            Paste Job Description
          </h2>

          <textarea
            placeholder="Paste the job description here..."
            rows={10}
            className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />

        </div>

      </div>

      {/* BUTTON */}
      <div className="flex justify-center mt-10">
        <button
          onClick={handleUpload}
          className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          {loading ? "Analyzing..." : "Analyze Resume Match"}
        </button>
      </div>

      {/* ERROR */}
      {error && (
        <div className="text-red-500 text-center mt-6">
          {error}
        </div>
      )}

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

    </div>
  );
}