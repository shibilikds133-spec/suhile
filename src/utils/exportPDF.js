import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const exportTablePDF = async (elementId, filename) => {
  const element = document.getElementById(elementId);
  const canvas = await html2canvas(element, { scale: 2 });
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  pdf.save(filename);
};

export const exportDocumentPDF = async (elementId, filename) => {
  const element = document.getElementById(elementId);
  const canvas = await html2canvas(element, { scale: 2 });
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a5' });
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  pdf.save(filename);
};

// ✅ Fixed receipt export — forces desktop 900px width before capture
// so mobile viewport does NOT cause text wrap/overlap issues
export const exportReceiptAsPDF = async (elementId, fileName = 'receipt') => {
  const element = document.getElementById(elementId);
  if (!element) return;

  // Save original styles
  const originalWidth     = element.style.width;
  const originalTransform = element.style.transform;
  const originalPosition  = element.style.position;

  // Force desktop width before capture
  element.style.width     = '900px';
  element.style.transform = 'none';
  element.style.position  = 'relative';

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    windowWidth: 900,   // tells html2canvas to treat it as 900px wide viewport
    scrollX: 0,
    scrollY: -window.scrollY,
  });

  // Restore original styles so UI doesn't break
  element.style.width     = originalWidth;
  element.style.transform = originalTransform;
  element.style.position  = originalPosition;

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [canvas.width / 2, canvas.height / 2],
  });

  pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2);
  pdf.save(`${fileName}.pdf`);
};
