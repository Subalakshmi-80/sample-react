const PDFDocument = require("pdfkit");

exports.exportNotes = (req, res) => {
  const doc = new PDFDocument();

  res.setHeader("Content-Type", "application/pdf");
  doc.pipe(res);

  doc.text(req.body.notes);
  doc.end();
};
exports.exportFlashcards = (req, res) => {
  const PDFDocument = require("pdfkit");
  const doc = new PDFDocument();

  res.setHeader("Content-Type", "application/pdf");
  doc.pipe(res);

  req.body.cards.forEach((c, i) => {
    doc.text(`Q${i + 1}: ${c.question}`);
    doc.text(`A: ${c.answer}`);
    doc.moveDown();
  });

  doc.end();
};
