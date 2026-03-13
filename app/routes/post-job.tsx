import { useState } from "react";

export default function PostJob() {

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {

    if (!title || !company || !description) {
      alert("Please fill all fields");
      return;
    }

    try {

      const res = await fetch("http://localhost:5000/api/jobs/post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          company,
          description
        })
      });

      const data = await res.json();

      setMessage("Job posted successfully!");

      setTitle("");
      setCompany("");
      setDescription("");

    } catch (err) {

      console.error(err);
      setMessage("Failed to post job");

    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-16 px-6">

      <h1 className="text-3xl font-bold text-center mb-10">
        Post a Job
      </h1>

      <div className="bg-white border rounded-xl shadow-sm p-8 space-y-6">

        <input
          type="text"
          placeholder="Job Title"
          className="w-full border rounded-lg p-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Company Name"
          className="w-full border rounded-lg p-3"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <textarea
          placeholder="Job Description"
          rows={6}
          className="w-full border rounded-lg p-3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
        >
          Post Job
        </button>

        {message && (
          <p className="text-center text-green-600">
            {message}
          </p>
        )}

      </div>

    </div>
  );
}