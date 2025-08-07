import { useState, useEffect } from "react";
import { SeatMap as SeatMapType } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";

interface SeatMapProps {
  flightId: string;
  onSeatSelect?: (seatNumber: string) => void;
  selectedSeat?: string;
}

export default function SeatMap({ flightId, onSeatSelect, selectedSeat }: SeatMapProps) {
  const { data: seats, isLoading } = useQuery<SeatMapType[]>({
    queryKey: ["/api/flights", flightId, "seats"],
    enabled: !!flightId,
  });

  const [localSelectedSeat, setLocalSelectedSeat] = useState<string | null>(selectedSeat || null);

  useEffect(() => {
    setLocalSelectedSeat(selectedSeat || null);
  }, [selectedSeat]);

  if (isLoading) {
    return (
      <div className="bg-slate-50 p-4 rounded-lg">
        <div className="animate-pulse space-y-2">
          <div className="h-4 bg-slate-200 rounded w-1/2 mx-auto"></div>
          <div className="grid grid-cols-6 gap-1">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="w-8 h-8 bg-slate-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!seats) {
    return (
      <div className="bg-slate-50 p-4 rounded-lg text-center text-slate-600">
        No seat map available
      </div>
    );
  }

  const handleSeatClick = (seat: SeatMapType) => {
    if (!seat.isAvailable) return;
    
    const newSelection = localSelectedSeat === seat.seatNumber ? null : seat.seatNumber;
    setLocalSelectedSeat(newSelection);
    
    if (onSeatSelect && newSelection) {
      onSeatSelect(newSelection);
    }
  };

  const getSeatClass = (seat: SeatMapType) => {
    let baseClass = "airport-seat";
    
    if (!seat.isAvailable) {
      return `${baseClass} airport-seat-occupied`;
    }
    
    if (localSelectedSeat === seat.seatNumber) {
      return `${baseClass} airport-seat-selected`;
    }
    
    if (seat.seatClass === "business") {
      return `${baseClass} airport-seat-business`;
    }
    
    return `${baseClass} airport-seat-available`;
  };

  const businessSeats = seats ? seats.filter((seat: SeatMapType) => seat.seatClass === "business") : [];
  const economySeats = seats ? seats.filter((seat: SeatMapType) => seat.seatClass === "economy") : [];

  const groupSeatsByRow = (seats: SeatMapType[]) => {
    const grouped: Record<string, SeatMapType[]> = {};
    seats.forEach(seat => {
      const row = seat.seatNumber.replace(/[A-Z]/g, '');
      if (!grouped[row]) grouped[row] = [];
      grouped[row].push(seat);
    });
    return grouped;
  };

  const businessRows = groupSeatsByRow(businessSeats);
  const economyRows = groupSeatsByRow(economySeats);

  return (
    <div className="bg-slate-50 p-4 rounded-lg">
      <div className="mb-4">
        <div className="flex justify-center mb-2">
          <div className="bg-slate-300 rounded-t-full w-12 h-6 flex items-center justify-center">
            <span className="text-xs">Front</span>
          </div>
        </div>
      </div>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {/* Business Class */}
        {Object.keys(businessRows).length > 0 && (
          <div>
            <div className="text-center text-xs text-slate-600 font-medium mb-2">
              Business Class
            </div>
            <div className="space-y-1">
              {Object.entries(businessRows)
                .sort((a, b) => parseInt(a[0]) - parseInt(b[0]))
                .map(([row, rowSeats]) => (
                  <div key={row} className="flex justify-center gap-1">
                    {rowSeats
                      .sort((a, b) => a.seatNumber.localeCompare(b.seatNumber))
                      .map(seat => (
                        <button
                          key={seat.seatNumber}
                          className={getSeatClass(seat)}
                          onClick={() => handleSeatClick(seat)}
                          disabled={!seat.isAvailable}
                          title={`Seat ${seat.seatNumber} ${seat.isWindow ? '(Window)' : seat.isAisle ? '(Aisle)' : ''}`}
                        >
                          {seat.seatNumber}
                        </button>
                      ))}
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Economy Class */}
        {Object.keys(economyRows).length > 0 && (
          <div>
            <div className="text-center text-xs text-slate-600 font-medium mb-2">
              Economy Class
            </div>
            <div className="space-y-1">
              {Object.entries(economyRows)
                .sort((a, b) => parseInt(a[0]) - parseInt(b[0]))
                .slice(0, 10) // Show only first 10 rows to prevent overflow
                .map(([row, rowSeats]) => (
                  <div key={row} className="flex justify-center gap-1">
                    {rowSeats
                      .sort((a, b) => a.seatNumber.localeCompare(b.seatNumber))
                      .map(seat => (
                        <button
                          key={seat.seatNumber}
                          className={getSeatClass(seat)}
                          onClick={() => handleSeatClick(seat)}
                          disabled={!seat.isAvailable}
                          title={`Seat ${seat.seatNumber} ${seat.isWindow ? '(Window)' : seat.isAisle ? '(Aisle)' : ''}`}
                        >
                          {seat.seatNumber}
                        </button>
                      ))}
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Legend */}
      <div className="flex justify-center space-x-4 mt-4 text-xs">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-100 border border-green-300 rounded mr-1"></div>
          <span>Available</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-red-100 border border-red-300 rounded mr-1"></div>
          <span>Occupied</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-primary border border-primary rounded mr-1"></div>
          <span>Selected</span>
        </div>
      </div>
      
      {localSelectedSeat && (
        <div className="mt-4 p-3 bg-white rounded border">
          <p className="text-sm text-slate-600">
            Selected Seat: <span className="font-medium">{localSelectedSeat}</span>
          </p>
        </div>
      )}
    </div>
  );
}
