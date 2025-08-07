import { useState } from "react";
import BoardingPassPreview from "@/components/boarding-pass-preview";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface BoardingPassFormData {
  passengerName: string;
  passportId: string;
  flightNumber: string;
  seatNumber: string;
  gate: string;
  departureTime: string;
  destination: string;
  origin: string;
  date: string;
  airline: string;
}

export default function BoardingPass() {
  const [formData, setFormData] = useState<BoardingPassFormData>({
    passengerName: "",
    passportId: "",
    flightNumber: "",
    seatNumber: "",
    gate: "",
    departureTime: "",
    destination: "",
    origin: "",
    date: "",
    airline: "",
  });
  const [showPreview, setShowPreview] = useState(false);
  const [processingPayment, setProcessingPayment] = useState(false);
  
  const { toast } = useToast();

  const handleInputChange = (field: keyof BoardingPassFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerateBoardingPass = () => {
    // Validate required fields
    const requiredFields: (keyof BoardingPassFormData)[] = [
      "passengerName", "flightNumber", "seatNumber", "gate", 
      "departureTime", "destination", "origin", "date", "airline"
    ];
    
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    if (missingFields.length > 0) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setShowPreview(true);
    toast({
      title: "Boarding Pass Generated",
      description: "Your digital boarding pass is ready",
    });
  };

  const handlePayment = async (method: "paypal" | "card") => {
    setProcessingPayment(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setProcessingPayment(false);
      toast({
        title: "Payment Successful",
        description: `Payment processed successfully via ${method === "paypal" ? "PayPal" : "Credit Card"}`,
      });
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Digital Boarding Pass</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Boarding Pass Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <i className="fas fa-qrcode mr-2"></i>
              Generate Boarding Pass
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="passenger-name">Full Name *</Label>
              <Input
                id="passenger-name"
                placeholder="John Smith"
                value={formData.passengerName}
                onChange={(e) => handleInputChange("passengerName", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="passport-id">Passport/ID Number</Label>
              <Input
                id="passport-id"
                placeholder="123456789"
                value={formData.passportId}
                onChange={(e) => handleInputChange("passportId", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="flight-number">Flight Number *</Label>
              <Input
                id="flight-number"
                placeholder="AA 1234"
                value={formData.flightNumber}
                onChange={(e) => handleInputChange("flightNumber", e.target.value.toUpperCase())}
              />
            </div>
            <div>
              <Label htmlFor="airline">Airline *</Label>
              <Input
                id="airline"
                placeholder="American Airlines"
                value={formData.airline}
                onChange={(e) => handleInputChange("airline", e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="seat-number">Seat Number *</Label>
                <Input
                  id="seat-number"
                  placeholder="6A"
                  value={formData.seatNumber}
                  onChange={(e) => handleInputChange("seatNumber", e.target.value.toUpperCase())}
                />
              </div>
              <div>
                <Label htmlFor="gate">Gate Number *</Label>
                <Input
                  id="gate"
                  placeholder="A12"
                  value={formData.gate}
                  onChange={(e) => handleInputChange("gate", e.target.value.toUpperCase())}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="origin">Origin *</Label>
                <Input
                  id="origin"
                  placeholder="ATL"
                  value={formData.origin}
                  onChange={(e) => handleInputChange("origin", e.target.value.toUpperCase())}
                />
              </div>
              <div>
                <Label htmlFor="destination">Destination *</Label>
                <Input
                  id="destination"
                  placeholder="JFK"
                  value={formData.destination}
                  onChange={(e) => handleInputChange("destination", e.target.value.toUpperCase())}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="date">Date *</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange("date", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="departure-time">Departure Time *</Label>
                <Input
                  id="departure-time"
                  type="time"
                  value={formData.departureTime}
                  onChange={(e) => handleInputChange("departureTime", e.target.value)}
                />
              </div>
            </div>
            <Button 
              onClick={handleGenerateBoardingPass} 
              className="w-full"
              disabled={showPreview}
            >
              <i className="fas fa-qrcode mr-2"></i>
              {showPreview ? "Boarding Pass Generated" : "Generate Boarding Pass"}
            </Button>
          </CardContent>
        </Card>

        {/* Boarding Pass Preview and Payment */}
        <div className="space-y-6">
          {showPreview ? (
            <>
              <BoardingPassPreview
                data={{
                  ...formData,
                  date: formData.date ? new Date(formData.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric"
                  }) : ""
                }}
              />
              
              {/* Payment Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <i className="fas fa-credit-card mr-2"></i>
                    Payment Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-slate-50 rounded-lg p-4 mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-600">Seat Selection Fee:</span>
                      <span className="font-medium">$25.00</span>
                    </div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-slate-600">Processing Fee:</span>
                      <span className="font-medium">$5.00</span>
                    </div>
                    <div className="border-t border-slate-300 pt-2">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-slate-900">Total:</span>
                        <span className="font-bold text-lg text-slate-900">$30.00</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Button
                      onClick={() => handlePayment("paypal")}
                      disabled={processingPayment}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      <i className="fab fa-paypal mr-2"></i>
                      {processingPayment ? "Processing..." : "Pay with PayPal"}
                    </Button>
                    <Button
                      onClick={() => handlePayment("card")}
                      disabled={processingPayment}
                      className="w-full bg-purple-600 hover:bg-purple-700"
                    >
                      <i className="fas fa-credit-card mr-2"></i>
                      {processingPayment ? "Processing..." : "Pay with Card"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <i className="fas fa-qrcode text-4xl text-slate-300 mb-4"></i>
                <h3 className="text-lg font-medium text-slate-900 mb-2">Boarding Pass Preview</h3>
                <p className="text-slate-600">
                  Fill in the form to generate your digital boarding pass
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
