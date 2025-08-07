import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { generateBoardingPassPDF } from "@/lib/pdf-generator";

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

interface BoardingPassPreviewProps {
  data: BoardingPassData;
}

export default function BoardingPassPreview({ data }: BoardingPassPreviewProps) {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const qrData = JSON.stringify({
    passenger: data.passengerName,
    flight: data.flightNumber,
    seat: data.seatNumber,
    gate: data.gate,
    time: data.departureTime,
  });

  const handleDownloadPDF = async () => {
    setIsGeneratingPDF(true);
    try {
      await generateBoardingPassPDF(data);
    } catch (error) {
      console.error("Failed to generate PDF:", error);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-900">Boarding Pass Preview</h3>
        <Button 
          onClick={handleDownloadPDF}
          disabled={isGeneratingPDF}
          variant="outline"
          size="sm"
        >
          <i className="fas fa-download mr-1"></i>
          {isGeneratingPDF ? "Generating..." : "Download PDF"}
        </Button>
      </div>

      <div id="boarding-pass-preview" className="boarding-pass max-w-sm mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-primary-600 text-white p-4 rounded-t-lg">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h4 className="text-lg font-bold">{data.airline}</h4>
              <p className="text-primary-100 text-sm">Boarding Pass</p>
            </div>
            <i className="fas fa-plane text-2xl"></i>
          </div>
          <div className="border-t border-primary-500 pt-3">
            <p className="text-primary-100 text-xs uppercase tracking-wider">Passenger</p>
            <p className="text-white font-semibold text-lg">{data.passengerName.toUpperCase()}</p>
          </div>
        </div>

        {/* Flight Details */}
        <div className="bg-white p-4 border-l-2 border-r-2 border-slate-200">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">From</p>
              <p className="font-bold text-slate-900">{data.origin}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">To</p>
              <p className="font-bold text-slate-900">{data.destination}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Flight</p>
              <p className="font-bold text-slate-900">{data.flightNumber}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Gate</p>
              <p className="font-bold text-slate-900">{data.gate}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Seat</p>
              <p className="font-bold text-slate-900">{data.seatNumber}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Date</p>
              <p className="font-bold text-slate-900">{data.date}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Departure</p>
              <p className="font-bold text-slate-900">{data.departureTime}</p>
            </div>
          </div>
        </div>

        {/* QR Code */}
        <div className="bg-white p-4 rounded-b-lg border-2 border-t-0 border-dashed border-slate-300">
          <div className="flex justify-center">
            <QRCodeSVG value={qrData} size={96} />
          </div>
          <p className="text-center text-xs text-slate-500 mt-2">Scan QR code at gate</p>
        </div>
      </div>
    </div>
  );
}
