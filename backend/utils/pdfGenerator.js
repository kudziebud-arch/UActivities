const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');
const QRCode = require('qrcode');

const ensureDirectory = (directory) => {
  if (!fs.existsSync(directory)) {
    fs.mkdirSync(directory, { recursive: true });
  }
};

const createCertificatePdf = async ({ studentName, eventTitle, issueDate, signature, certificateId }) => {
  const certificatesDir = path.join(__dirname, '../certificates');
  ensureDirectory(certificatesDir);

  const fileName = `certificate-${certificateId}.pdf`;
  const filePath = path.join(certificatesDir, fileName);

  const pdf = new PDFDocument({ size: 'A4', margin: 48 });
  const writeStream = fs.createWriteStream(filePath);
  pdf.pipe(writeStream);

  const dateString = new Date(issueDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  pdf.rect(20, 20, pdf.page.width - 40, pdf.page.height - 40).stroke('#cbd5e1');
  pdf.fontSize(26).fillColor('#1f2937').text('Certificate of Completion', { align: 'center', underline: true });
  pdf.moveDown(2);
  pdf.fontSize(16).text(`This certificate is awarded to`, { align: 'center' });
  pdf.moveDown(1);
  pdf.fontSize(30).fillColor('#111827').text(studentName, { align: 'center', bold: true });
  pdf.moveDown(1);
  pdf.fontSize(16).fillColor('#374151').text(`for successfully completing`, { align: 'center' });
  pdf.moveDown(0.5);
  pdf.fontSize(22).fillColor('#0f172a').text(eventTitle, { align: 'center' });
  pdf.moveDown(1.5);
  pdf.fontSize(14).fillColor('#4b5563').text(`Issued on ${dateString}`, { align: 'center' });
  pdf.moveDown(2);
  pdf.fontSize(16).text(signature, { align: 'center' });
  pdf.fontSize(12).text('UActivities Registrar', { align: 'center' });

  const baseUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
  const qrData = `${baseUrl.replace(/\/$/, '')}/verify/${certificateId}`;
  const qrImageData = await QRCode.toDataURL(qrData);
  const qrBuffer = Buffer.from(qrImageData.split(',')[1], 'base64');
  pdf.image(qrBuffer, pdf.page.width / 2 - 60, pdf.y + 30, { width: 120, height: 120 });

  pdf.end();

  return new Promise((resolve, reject) => {
    writeStream.on('finish', () => resolve({ fileName, filePath }));
    writeStream.on('error', reject);
  });
};

module.exports = { createCertificatePdf };
