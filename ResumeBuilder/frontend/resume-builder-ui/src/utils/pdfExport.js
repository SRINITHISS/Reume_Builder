import jsPDF from "jspdf";

export function generatePDF(data) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const marginLeft = 50;
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 60;
  const lineHeight = 18;
  const sectionGap = 14;

  const checkPage = () => {
    if (y > 780) { doc.addPage(); y = 50; }
  };

  const sectionTitle = (title) => {
    checkPage();
    y += sectionGap;
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(37, 99, 235);
    doc.text(title.toUpperCase(), marginLeft, y);
    doc.setDrawColor(200, 200, 200);
    doc.line(marginLeft, y + 3, pageWidth - marginLeft, y + 3);
    doc.setTextColor(0, 0, 0);
    y += lineHeight;
  };

  
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text(data.fullName || "Your Name", marginLeft, y);
  y += 28;

  
  const contact = [data.email, data.phone, data.address].filter(Boolean).join("   |   ");
  if (contact) {
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(80, 80, 80);
    doc.text(contact, marginLeft, y);
    doc.setTextColor(0, 0, 0);
    y += lineHeight;
  }

  
  doc.setDrawColor(37, 99, 235);
  doc.setLineWidth(1.5);
  doc.line(marginLeft, y, pageWidth - marginLeft, y);
  doc.setLineWidth(0.5);
  y += sectionGap;

  
  if (data.summary) {
    sectionTitle("Summary");
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.splitTextToSize(data.summary, pageWidth - marginLeft * 2).forEach((line) => {
      checkPage();
      doc.text(line, marginLeft, y);
      y += lineHeight;
    });
  }

  
  if (data.experiences?.length > 0) {
    sectionTitle("Experience");
    data.experiences.forEach((exp) => {
      checkPage();
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text(exp.role || "", marginLeft, y);
      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(100, 100, 100);
      doc.text([exp.startDate, exp.endDate].filter(Boolean).join(" – "), pageWidth - marginLeft, y, { align: "right" });
      doc.setTextColor(0, 0, 0);
      y += lineHeight - 4;
      doc.setFontSize(10);
      doc.setFont("helvetica", "italic");
      doc.text(exp.company || "", marginLeft, y);
      y += lineHeight - 2;
      if (exp.description) {
        doc.setFont("helvetica", "normal");
        doc.splitTextToSize(exp.description, pageWidth - marginLeft * 2).forEach((line) => {
          checkPage();
          doc.text(line, marginLeft, y);
          y += lineHeight - 2;
        });
      }
      y += 6;
    });
  }

  
  if (data.educations?.length > 0) {
    sectionTitle("Education");
    data.educations.forEach((edu) => {
      checkPage();
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text(edu.degree || "", marginLeft, y);
      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(100, 100, 100);
      doc.text(edu.year || "", pageWidth - marginLeft, y, { align: "right" });
      doc.setTextColor(0, 0, 0);
      y += lineHeight - 4;
      doc.setFontSize(10);
      doc.setFont("helvetica", "italic");
      doc.text(edu.institution || "", marginLeft, y);
      y += lineHeight + 4;
    });
  }

  
  if (data.skills?.length > 0) {
    sectionTitle("Skills");
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.splitTextToSize(data.skills.join("   •   "), pageWidth - marginLeft * 2).forEach((line) => {
      checkPage();
      doc.text(line, marginLeft, y);
      y += lineHeight;
    });
  }

  doc.save((data.fullName || "resume").replace(/\s+/g, "_") + "_resume.pdf");
}