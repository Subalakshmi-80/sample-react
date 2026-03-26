const fs = require("fs");
const pdfParse = require("pdf-parse"); // now works as function

exports.parsePDF = async (filePath) => {
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdfParse(dataBuffer);
  return data.text;
};