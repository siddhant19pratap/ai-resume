import { useState } from "react";
import { useNavigate, useLocation } from "react-router";

export default function Upload() {

  const navigate = useNavigate();
  const location = useLocation();

  const [file, setFile] = useState<File | null>(null);

  // Prefill JD if coming from Jobs page
  const [jobDescription, setJobDescription] = useState(
    location.state?.jobDescription || ""
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async () => {

    if (!file) {
      alert("Please upload a resume");
      return;
    }

    if (!jobDescription.trim()) {
      alert("Job description missing");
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

    } catch (err) {

      console.error(err);
      setError("Failed to analyze resume. Please try again.");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-16 px-6">

      <h1 className="text-4xl font-bold text-center mb-12">
        Upload Resume & Job Description
      </h1>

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
            Job Description
          </h2>

          <textarea
            rows={10}
            value={jobDescription}
            readOnly={!!location.state?.jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

        </div>

      </div>

      {/* Analyze Button */}
      <div className="flex justify-center mt-10">
        <button
          onClick={handleUpload}
          disabled={loading}
          className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-60"
        >
          {loading ? "Analyzing..." : "Analyze Resume Match"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="text-red-500 text-center mt-6">
          {error}
        </div>
      )}

    </div>
  );
}