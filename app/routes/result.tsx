import { useLocation } from "react-router";
import ScoreCircle from "~/components/Scorecircle";

export default function Result() {

  const location = useLocation();
  const { score, matchedSkills, missingSkills } = location.state || {};

  // If user opens page directly
  if (location.state === null) {
    return (
      <p className="text-center mt-10">
        No result available
      </p>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-16 px-6">

      <h1 className="text-3xl font-bold text-center mb-10">
        Resume Match Result
      </h1>

      <div className="flex justify-center mb-6">
        <ScoreCircle score={score} />
      </div>

      {/* Message when score = 0 */}
      {score === 0 && (
        <p className="text-center text-red-500 mb-8">
          No matching skills found between your resume and the job description.
        </p>
      )}

      <div className="grid md:grid-cols-2 gap-10">

        {/* Matched Skills */}
        <div>

          <h3 className="text-lg font-semibold text-green-600 mb-4">
            Matched Skills
          </h3>

          {matchedSkills?.length === 0 ? (
            <p className="text-gray-500">
              No skills matched.
            </p>
          ) : (
            <ul className="space-y-2">
              {matchedSkills?.map((skill: string, index: number) => (
                <li key={index}>✔ {skill}</li>
              ))}
            </ul>
          )}

        </div>

        {/* Missing Skills */}
        <div>

          <h3 className="text-lg font-semibold text-red-600 mb-4">
            Missing Skills
          </h3>

          {missingSkills?.length === 0 ? (
            <p className="text-gray-500">
              No missing skills detected.
            </p>
          ) : (
            <ul className="space-y-2">
              {missingSkills?.map((skill: string, index: number) => (
                <li key={index}>✘ {skill}</li>
              ))}
            </ul>
          )}

        </div>

      </div>

    </div>
  );
}