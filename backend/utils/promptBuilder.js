exports.buildPrompt = (type, text, language, extra = "") => {
  return `
Respond ONLY in ${language}

TASK: ${type}

CONTENT:
${text}

${extra}
`;
};