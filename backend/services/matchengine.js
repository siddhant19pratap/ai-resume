function matchSkills(resumeSkills, jdSkills) {

  const matchedSkills = resumeSkills.filter(skill =>
    jdSkills.includes(skill)
  );

  const missingSkills = jdSkills.filter(skill =>
    !resumeSkills.includes(skill)
  );

  const score = Math.round(
    (matchedSkills.length / jdSkills.length) * 100
  );

  return {
    score,
    matchedSkills,
    missingSkills
  };
}

module.exports = matchSkills;