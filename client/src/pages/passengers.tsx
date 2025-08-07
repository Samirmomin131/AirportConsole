import { useState } from "react";
import { useFlights } from "@/hooks/use-flights";
import FlightCard from "@/components/flight-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { FlightWithAirline } from "@shared/schema";

export default function Passengers() {
  const [searchParams, setSearchParams] = useState({
    origin: "",
    destination: "",
    date: "",
  });
  const [selectedFlight, setSelectedFlight] = useState<FlightWithAirline | null>(null);
  
  const { data: flights, isLoading } = useFlights(searchParams);
  const { toast } = useToast();

  const handleSearch = () => {
    // The search will be triggered automatically by the useFlights hook
    // when searchParams change
  };

  const handleFlightSelect = (flight: FlightWithAirline) => {
    setSelectedFlight(flight);
    toast({
      title: "Flight Selected",
      description: `You selected flight ${flight.flightNumber} to ${flight.destination}`,
    });
  };

  const handleBooking = () => {
    if (!selectedFlight) return;
    
    toast({
      title: "Booking Initiated",
      description: "Please proceed to check-in to complete your booking",
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Passenger Portal</h1>
      
      {/* Flight Search Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <i className="fas fa-search mr-2"></i>
            Search Flights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="origin">From</Label>
              <Input
                id="origin"
                placeholder="Atlanta (ATL)"
                value={searchParams.origin}
                onChange={(e) => setSearchParams(prev => ({ ...prev, origin: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="destination">To</Label>
              <Input
                id="destination"
                placeholder="New York (JFK)"
                value={searchParams.destination}
                onChange={(e) => setSearchParams(prev => ({ ...prev, destination: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="departure-date">Departure Date</Label>
              <Input
                id="departure-date"
                type="date"
                value={searchParams.date}
                onChange={(e) => setSearchParams(prev => ({ ...prev, date: e.target.value }))}
              />
            </div>
          </div>
          <div className="flex justify-end mt-4">
            <Button onClick={handleSearch}>
              <i className="fas fa-search mr-2"></i>
              Search Flights
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Flight Results */}
      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="space-y-3">
                  <Skeleton className="h-4 w-1/4" />
                  <Skeleton className="h-8 w-full" />
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : flights && flights.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Available Flights</h2>
            <p className="text-sm text-slate-600">{flights.length} flights found</p>
          </div>
          
          {flights.map((flight) => (
            <FlightCard
              key={flight.id}
              flight={flight}
              onSelect={handleFlightSelect}
              showPrice={true}
            />
          ))}
          
          {selectedFlight && (
            <Card className="border-2 border-primary">
              <CardHeader>
                <CardTitle className="text-primary">Selected Flight</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">
                      {selectedFlight.flightNumber} - {selectedFlight.airline.name}
                    </p>
                    <p className="text-sm text-slate-600">
                      {selectedFlight.origin} to {selectedFlight.destination}
                    </p>
                    <p className="text-lg font-bold text-primary">
                      ${(selectedFlight.price / 100).toFixed(0)}
                    </p>
                  </div>
                  <Button onClick={handleBooking} size="lg">
                    Proceed to Check-in
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <i className="fas fa-plane text-4xl text-slate-300 mb-4"></i>
            <h3 className="text-lg font-medium text-slate-900 mb-2">No flights found</h3>
            <p className="text-slate-600">
              Try adjusting your search criteria to find available flights.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
