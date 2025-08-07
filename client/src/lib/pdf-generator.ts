import html2canvas from "html2canvas";
import jsPDF from "jspdf";

interface BoardingPassData {
  passengerName: string;
  flightNumber: string;
  seatNumber: string;
  gate: string;
  departureTime: string;
  destination: string;
  origin: string;
  date: string;
  airline: string;
}

export async function generateBoardingPassPDF(data: BoardingPassData) {
  const element = document.getElementById("boarding-pass-preview");
  if (!element) {
    throw new Error("Boarding pass element not found");
  }

  try {
    // Generate canvas from HTML element
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    // Create PDF
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    // Calculate dimensions to fit the boarding pass
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pdfWidth - 20; // 10mm margin on each side
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    // Center the boarding pass on the page
    const x = 10; // 10mm from left
    const y = (pdfHeight - imgHeight) / 2; // Center vertically

    pdf.addImage(imgData, "PNG", x, y, imgWidth, imgHeight);

    // Download the PDF
    const filename = `boarding-pass-${data.flightNumber}-${data.passengerName.replace(/\s+/g, "-")}.pdf`;
    pdf.save(filename);

    return true;
  } catch (error) {
    console.error("Error generating PDF:", error);
    throw error;
  }
}
