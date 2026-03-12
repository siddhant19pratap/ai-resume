const skills = require("./skills");

function extractSkills(text) {

  if (!text) return [];

  const normalizedText = text
    .toLowerCase()
    .replace(/[^a-z0-9+.#\s]/g, " ")
    .replace(/\s+/g, " ");

  const foundSkills = [];

  for (const skillKey in skills) {

    const aliases = skills[skillKey];

    for (const alias of aliases) {

      const escapedAlias = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      const pattern = new RegExp(`(^|\\s)${escapedAlias}(\\s|$)`, "i");

      if (pattern.test(normalizedText)) {

        foundSkills.push(skillKey);
        break;

      }
    }
  }

  return foundSkills;
}

module.exports = extractSkills;