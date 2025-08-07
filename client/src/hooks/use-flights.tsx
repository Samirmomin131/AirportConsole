import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { FlightWithAirline, InsertFlight } from "@shared/schema";

export function useFlights(searchParams?: { origin?: string; destination?: string; date?: string }) {
  const queryParams = new URLSearchParams();
  if (searchParams?.origin) queryParams.set("origin", searchParams.origin);
  if (searchParams?.destination) queryParams.set("destination", searchParams.destination);
  if (searchParams?.date) queryParams.set("date", searchParams.date);

  return useQuery<FlightWithAirline[]>({
    queryKey: ["/api/flights", queryParams.toString()],
    queryFn: async () => {
      const url = `/api/flights${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch flights");
      }
      return response.json();
    },
  });
}

export function useFlight(id: string) {
  return useQuery<FlightWithAirline>({
    queryKey: ["/api/flights", id],
    enabled: !!id,
  });
}

export function useCreateFlight() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (flight: InsertFlight) => {
      const response = await apiRequest("POST", "/api/flights", flight);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/flights"] });
    },
  });
}

export function useUpdateFlight() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<InsertFlight> }) => {
      const response = await apiRequest("PUT", `/api/flights/${id}`, updates);
      return response.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/flights"] });
      queryClient.invalidateQueries({ queryKey: ["/api/flights", variables.id] });
    },
  });
}

export function useDeleteFlight() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/flights/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/flights"] });
    },
  });
}

export function useStats() {
  return useQuery<{
    activeFlights: number;
    passengersToday: number;
    delayedFlights: number;
    availableGates: number;
  }>({
    queryKey: ["/api/stats"],
  });
}
