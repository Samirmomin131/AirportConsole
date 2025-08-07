import { useState } from "react";
import { useBookingByReference } from "@/hooks/use-bookings";
import SeatMap from "@/components/seat-map";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

export default function CheckIn() {
  const [bookingReference, setBookingReference] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedSeat, setSelectedSeat] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  
  const { data: booking, isLoading, error } = useBookingByReference(bookingReference);
  const { toast } = useToast();

  const handleFindBooking = () => {
    if (!bookingReference.trim()) {
      toast({
        title: "Error",
        description: "Please enter a booking reference",
        variant: "destructive",
      });
      return;
    }
    setHasSearched(true);
  };

  const handleSeatSelect = (seatNumber: string) => {
    setSelectedSeat(seatNumber);
    toast({
      title: "Seat Selected",
      description: `You selected seat ${seatNumber}`,
    });
  };

  const handleConfirmCheckIn = () => {
    if (!selectedSeat) {
      toast({
        title: "Error",
        description: "Please select a seat before checking in",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Check-in Successful",
      description: `You have successfully checked in to seat ${selectedSeat}`,
    });

    // In a real app, you would update the booking here
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Online Check-In</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Check-in Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <i className="fas fa-user mr-2"></i>
              Passenger Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="booking-reference">Booking Reference</Label>
              <Input
                id="booking-reference"
                placeholder="ABC123"
                value={bookingReference}
                onChange={(e) => setBookingReference(e.target.value.toUpperCase())}
                maxLength={6}
              />
            </div>
            <div>
              <Label htmlFor="last-name">Last Name</Label>
              <Input
                id="last-name"
                placeholder="Smith"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="john.smith@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <Button 
              onClick={handleFindBooking} 
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? "Finding..." : "Find Booking"}
            </Button>
          </CardContent>
        </Card>

        {/* Booking Details and Seat Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <i className="fas fa-chair mr-2"></i>
              Seat Selection
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!hasSearched ? (
              <div className="text-center py-12">
                <i className="fas fa-search text-4xl text-slate-300 mb-4"></i>
                <p className="text-slate-600">Enter your booking reference to view seat selection</p>
              </div>
            ) : isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-8 w-full" />
              </div>
            ) : error || !booking ? (
              <div className="text-center py-12">
                <i className="fas fa-exclamation-triangle text-4xl text-amber-400 mb-4"></i>
                <h3 className="text-lg font-medium text-slate-900 mb-2">Booking Not Found</h3>
                <p className="text-slate-600">
                  Please check your booking reference and try again.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Flight Details */}
                <div className="bg-slate-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-slate-900 mb-2">Flight Details</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-slate-600">Flight:</span>
                      <span className="ml-2 font-medium">{booking.flight.flightNumber}</span>
                    </div>
                    <div>
                      <span className="text-slate-600">Airline:</span>
                      <span className="ml-2 font-medium">{booking.flight.airline.name}</span>
                    </div>
                    <div>
                      <span className="text-slate-600">Route:</span>
                      <span className="ml-2 font-medium">
                        {booking.flight.origin} → {booking.flight.destination}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-600">Aircraft:</span>
                      <span className="ml-2 font-medium">{booking.flight.aircraft}</span>
                    </div>
                  </div>
                </div>

                {/* Seat Map */}
                <SeatMap
                  flightId={booking.flight.id}
                  onSeatSelect={handleSeatSelect}
                  selectedSeat={selectedSeat}
                />

                {/* Check-in Button */}
                <div className="space-y-2">
                  {selectedSeat && (
                    <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
                      <p className="text-sm text-primary">
                        <i className="fas fa-chair mr-2"></i>
                        Selected Seat: <strong>{selectedSeat}</strong>
                      </p>
                    </div>
                  )}
                  <Button 
                    onClick={handleConfirmCheckIn}
                    className="w-full"
                    disabled={!selectedSeat}
                  >
                    <i className="fas fa-check mr-2"></i>
                    Confirm Check-in
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
