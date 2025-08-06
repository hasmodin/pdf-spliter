import fs from 'fs';
import { PDFDocument } from 'pdf-lib';


// export const getPdfUploader = (req, res) => {
//     res.render("index.ejs");
// }

export const splitPdfPages = async (req, res) => {
  try {
    const filePath = req.file.path;
    const pdfBytes = fs.readFileSync(filePath);
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const newPdf = await PDFDocument.create();

    for (let i = 0; i < pdfDoc.getPageCount(); i++) {
      const page = pdfDoc.getPage(i);
      const { width, height } = page.getSize();

      for (let j = 0; j < 2; j++) {
        const [copiedPage] = await newPdf.copyPages(pdfDoc, [i]);
        const newPage = newPdf.addPage([width / 2, height]);

        newPage.drawPage(copiedPage, {
          x: -j * (width / 2),
          y: 0,
        });
      }
    }

    const outputPdfBytes = await newPdf.save();

    res.setHeader('Content-Disposition', 'attachment; filename=split.pdf');
    res.setHeader('Content-Type', 'application/pdf');
    res.send(Buffer.from(outputPdfBytes));

    fs.unlinkSync(filePath); // Cleanup temp file
  } catch (error) {
    console.error('PDF split error:', error);
    res.status(500).json({ error: 'Failed to split PDF pages.' });
  }
};
