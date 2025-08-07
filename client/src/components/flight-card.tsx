import { FlightWithAirline } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";

interface FlightCardProps {
  flight: FlightWithAirline;
  onSelect?: (flight: FlightWithAirline) => void;
  showPrice?: boolean;
}

export default function FlightCard({ flight, onSelect, showPrice = false }: FlightCardProps) {
  const formatTime = (date: Date | string) => {
    return format(new Date(date), "HH:mm");
  };

  const formatDuration = (departure: Date | string, arrival: Date | string) => {
    const dep = new Date(departure);
    const arr = new Date(arrival);
    const diffMs = arr.getTime() - dep.getTime();
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  const getStatusBadge = (status: string) => {
    const baseClass = "airport-status-badge";
    switch (status.toLowerCase()) {
      case "scheduled":
      case "on time":
        return `${baseClass} airport-status-ontime`;
      case "delayed":
        return `${baseClass} airport-status-delayed`;
      case "boarding":
        return `${baseClass} airport-status-boarding`;
      case "cancelled":
        return `${baseClass} airport-status-cancelled`;
      default:
        return `${baseClass} airport-status-ontime`;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center">
              <i className="fas fa-plane text-primary text-sm"></i>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900">{flight.airline.name}</h4>
              <p className="text-sm text-slate-600">{flight.flightNumber}</p>
            </div>
            <span className={getStatusBadge(flight.status)}>
              {flight.status.charAt(0).toUpperCase() + flight.status.slice(1)}
            </span>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-2xl font-bold text-slate-900">
                {formatTime(flight.departureTime)}
              </p>
              <p className="text-sm text-slate-600">{flight.origin}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-slate-600">
                {formatDuration(flight.departureTime, flight.arrivalTime)}
              </p>
              <div className="flex items-center justify-center my-2">
                <div className="h-px bg-slate-300 flex-1"></div>
                <i className="fas fa-plane text-slate-400 mx-2"></i>
                <div className="h-px bg-slate-300 flex-1"></div>
              </div>
              <p className="text-sm text-slate-600">Non-stop</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-slate-900">
                {formatTime(flight.arrivalTime)}
              </p>
              <p className="text-sm text-slate-600">{flight.destination}</p>
            </div>
          </div>
          
          {flight.gate && (
            <div className="mt-4 flex space-x-4 text-sm text-slate-600">
              <span>Gate: <strong>{flight.gate}</strong></span>
              {flight.terminal && <span>Terminal: <strong>{flight.terminal}</strong></span>}
            </div>
          )}
        </div>
        
        {showPrice && (
          <div className="ml-6 text-right">
            <p className="text-2xl font-bold text-primary">
              ${(flight.price / 100).toFixed(0)}
            </p>
            {onSelect && (
              <Button 
                onClick={() => onSelect(flight)} 
                className="mt-2"
              >
                Select Flight
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
