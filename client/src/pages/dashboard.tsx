import { useEffect } from "react";
import { useStats, useFlights } from "@/hooks/use-flights";
import StatsCard from "@/components/stats-card";
import FlightCard from "@/components/flight-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useStats();
  const { data: flights, isLoading: flightsLoading } = useFlights();

  useEffect(() => {
    // Auto-refresh every 30 seconds
    const interval = setInterval(() => {
      window.location.reload();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Simple analytics data
  const getFlightStatusStats = () => {
    if (!flights) return { onTime: 0, delayed: 0, cancelled: 0, total: 0 };
    
    const onTime = flights.filter(f => f.status === 'on-time').length;
    const delayed = flights.filter(f => f.status === 'delayed').length;
    const cancelled = flights.filter(f => f.status === 'cancelled').length;
    
    return { onTime, delayed, cancelled, total: flights.length };
  };

  const statusStats = getFlightStatusStats();

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-sm p-6 border border-slate-200">
              <Skeleton className="h-8 w-8 rounded mb-4" />
              <Skeleton className="h-4 w-24 mb-2" />
              <Skeleton className="h-8 w-16" />
            </div>
          ))
        ) : (
          <>
            <StatsCard
              title="Active Flights"
              value={stats?.activeFlights || 0}
              icon="fas fa-plane-departure"
              iconColor="text-primary"
            />
            <StatsCard
              title="Passengers Today"
              value={Math.round(stats?.passengersToday || 0)}
              icon="fas fa-users"
              iconColor="text-green-600"
            />
            <StatsCard
              title="Delayed Flights"
              value={stats?.delayedFlights || 0}
              icon="fas fa-clock"
              iconColor="text-amber-600"
            />
            <StatsCard
              title="Gates Available"
              value={`${stats?.availableGates || 0}/24`}
              icon="fas fa-door-open"
              iconColor="text-blue-600"
            />
          </>
        )}
      </div>

      {/* Simple Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Flight Status Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium">On Time</span>
              </div>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                {statusStats.onTime}
              </Badge>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm font-medium">Delayed</span>
              </div>
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                {statusStats.delayed}
              </Badge>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm font-medium">Cancelled</span>
              </div>
              <Badge variant="secondary" className="bg-red-100 text-red-800">
                {statusStats.cancelled}
              </Badge>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{statusStats.total}</div>
                <div className="text-sm text-slate-600">Total Flights</div>
              </div>
              
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {statusStats.total > 0 ? Math.round((statusStats.onTime / statusStats.total) * 100) : 0}%
                </div>
                <div className="text-sm text-slate-600">On-Time Rate</div>
              </div>
              
              <div className="text-center p-4 bg-indigo-50 rounded-lg">
                <div className="text-2xl font-bold text-indigo-600">24</div>
                <div className="text-sm text-slate-600">Gates Active</div>
              </div>
              
              <div className="text-center p-4 bg-emerald-50 rounded-lg">
                <div className="text-2xl font-bold text-emerald-600">98%</div>
                <div className="text-sm text-slate-600">System Status</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Live Flight Board */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Live Departure Board</CardTitle>
            <p className="text-sm text-slate-600">Auto-refreshes every 30 seconds</p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-slate-500">
            <i className="fas fa-sync-alt animate-spin"></i>
            <span>Live</span>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {flightsLoading ? (
            <div className="p-6 space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex space-x-4 animate-pulse">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-12" />
                  <Skeleton className="h-4 w-24" />
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Flight
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Destination
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Scheduled
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Gate
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {flights?.slice(0, 10).map((flight) => (
                    <tr key={flight.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                        {flight.flightNumber}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                        {flight.destination}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                        {new Date(flight.departureTime).toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: false,
                        })}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                        {flight.gate || "TBA"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`airport-status-badge ${
                            flight.status === "scheduled" || flight.status === "on time"
                              ? "airport-status-ontime"
                              : flight.status === "delayed"
                              ? "airport-status-delayed"
                              : flight.status === "boarding"
                              ? "airport-status-boarding"
                              : "airport-status-cancelled"
                          }`}
                        >
                          {flight.status.charAt(0).toUpperCase() + flight.status.slice(1)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
