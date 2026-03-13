import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function Jobs() {

  const [jobs, setJobs] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {

    fetch("http://localhost:5000/api/jobs/list")
      .then((res) => res.json())
      .then((data) => setJobs(data))
      .catch((err) => console.error("Failed to load jobs", err));

  }, []);

  const checkMatch = (job: any) => {

    navigate("/upload", {
      state: {
        jobDescription: job.description,
        jobTitle: job.title,
        company: job.company
      }
    });

  };

  return (
    <div className="max-w-6xl mx-auto mt-16 px-6">

      <h1 className="text-4xl font-bold text-center mb-12">
        Available Jobs
      </h1>

      {jobs.length === 0 && (
        <p className="text-center text-gray-500">
          No jobs posted yet
        </p>
      )}

      <div className="grid md:grid-cols-2 gap-8">

        {jobs.map((job) => (

          <div
            key={job.id}
            className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-lg transition"
          >

            <h2 className="text-xl font-semibold mb-1">
              {job.title}
            </h2>

            <p className="text-indigo-600 font-medium mb-3">
              {job.company}
            </p>

            <p className="text-sm text-gray-600 mb-6 line-clamp-4">
              {job.description}
            </p>

            <button
              onClick={() => checkMatch(job)}
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Check Resume Match
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}