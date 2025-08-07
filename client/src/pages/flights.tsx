import { useState } from "react";
import { useFlights, useCreateFlight, useUpdateFlight, useDeleteFlight } from "@/hooks/use-flights";
import FlightCard from "@/components/flight-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertFlightSchema, type InsertFlight } from "@shared/schema";

export default function Flights() {
  const [searchFilters, setSearchFilters] = useState({
    flightNumber: "",
    destination: "",
    date: "",
    status: "",
  });
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  
  const { data: flights, isLoading } = useFlights(searchFilters);
  const createFlightMutation = useCreateFlight();
  const updateFlightMutation = useUpdateFlight();
  const deleteFlightMutation = useDeleteFlight();
  const { toast } = useToast();

  const form = useForm<InsertFlight>({
    resolver: zodResolver(insertFlightSchema),
    defaultValues: {
      flightNumber: "",
      airlineId: "",
      origin: "",
      destination: "",
      departureTime: new Date(),
      arrivalTime: new Date(),
      gate: "",
      terminal: "",
      status: "scheduled",
      aircraft: "",
      capacity: 150,
      price: 29900,
    },
  });

  const handleSearch = () => {
    // This will trigger a refetch with the current search filters
    // The filters are already stored in state and passed to useFlights
  };

  const handleReset = () => {
    setSearchFilters({
      flightNumber: "",
      destination: "",
      date: "",
      status: "",
    });
  };

  const onSubmit = async (data: InsertFlight) => {
    try {
      await createFlightMutation.mutateAsync(data);
      toast({
        title: "Success",
        description: "Flight created successfully",
      });
      setIsCreateDialogOpen(false);
      form.reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create flight",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string, flightNumber: string) => {
    if (!confirm(`Are you sure you want to delete flight ${flightNumber}?`)) {
      return;
    }

    try {
      await deleteFlightMutation.mutateAsync(id);
      toast({
        title: "Success",
        description: "Flight deleted successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete flight",
        variant: "destructive",
      });
    }
  };

  const filteredFlights = flights?.filter(flight => {
    if (searchFilters.flightNumber && !flight.flightNumber.toLowerCase().includes(searchFilters.flightNumber.toLowerCase())) {
      return false;
    }
    if (searchFilters.destination && !flight.destination.toLowerCase().includes(searchFilters.destination.toLowerCase())) {
      return false;
    }
    if (searchFilters.status && flight.status !== searchFilters.status) {
      return false;
    }
    if (searchFilters.date) {
      const flightDate = new Date(flight.departureTime).toISOString().split('T')[0];
      if (flightDate !== searchFilters.date) {
        return false;
      }
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Flight Management</h1>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <i className="fas fa-plus mr-2"></i>
              Add New Flight
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Flight</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="flightNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Flight Number</FormLabel>
                        <FormControl>
                          <Input placeholder="AA 1234" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="airlineId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Airline ID</FormLabel>
                        <FormControl>
                          <Input placeholder="Airline ID" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="origin"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Origin</FormLabel>
                        <FormControl>
                          <Input placeholder="ATL" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="destination"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Destination</FormLabel>
                        <FormControl>
                          <Input placeholder="JFK" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="departureTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Departure Time</FormLabel>
                        <FormControl>
                          <Input 
                            type="datetime-local" 
                            {...field}
                            value={field.value instanceof Date ? field.value.toISOString().slice(0, 16) : field.value}
                            onChange={(e) => field.onChange(new Date(e.target.value))}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="arrivalTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Arrival Time</FormLabel>
                        <FormControl>
                          <Input 
                            type="datetime-local" 
                            {...field}
                            value={field.value instanceof Date ? field.value.toISOString().slice(0, 16) : field.value}
                            onChange={(e) => field.onChange(new Date(e.target.value))}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createFlightMutation.isPending}>
                    {createFlightMutation.isPending ? "Creating..." : "Create Flight"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="flight-number">Flight Number</Label>
              <Input
                id="flight-number"
                placeholder="AA 1234"
                value={searchFilters.flightNumber}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, flightNumber: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="destination">Destination</Label>
              <Input
                id="destination"
                placeholder="JFK"
                value={searchFilters.destination}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, destination: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={searchFilters.date}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, date: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <Select value={searchFilters.status} onValueChange={(value) => setSearchFilters(prev => ({ ...prev, status: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Status</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="delayed">Delayed</SelectItem>
                  <SelectItem value="boarding">Boarding</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end mt-4 space-x-2">
            <Button variant="outline" onClick={handleReset}>
              Reset
            </Button>
            <Button onClick={handleSearch}>
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Flight List */}
      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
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
                      Airline
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Route
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Schedule
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Gate
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {filteredFlights?.map((flight) => (
                    <tr key={flight.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                        {flight.flightNumber}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                        {flight.airline.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                        {flight.origin} → {flight.destination}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                        {new Date(flight.departureTime).toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: false,
                        })} - {new Date(flight.arrivalTime).toLocaleTimeString("en-US", {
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
                            flight.status === "scheduled"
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
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <Button variant="ghost" size="sm" className="text-primary hover:text-primary-dark">
                          Edit
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-red-600 hover:text-red-900"
                          onClick={() => handleDelete(flight.id, flight.flightNumber)}
                          disabled={deleteFlightMutation.isPending}
                        >
                          Delete
                        </Button>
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
