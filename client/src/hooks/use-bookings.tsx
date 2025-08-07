import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { BookingWithDetails, InsertBooking, InsertPassenger } from "@shared/schema";

export function useBookingByReference(reference: string) {
  return useQuery<BookingWithDetails>({
    queryKey: ["/api/bookings/reference", reference],
    enabled: !!reference && reference.length >= 3,
  });
}

export function useCreateBooking() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: { passenger: InsertPassenger; booking: Omit<InsertBooking, "passengerId"> }) => {
      // First create passenger
      const passengerResponse = await apiRequest("POST", "/api/passengers", data.passenger);
      const passenger = await passengerResponse.json();
      
      // Then create booking with passenger ID
      const bookingResponse = await apiRequest("POST", "/api/bookings", {
        ...data.booking,
        passengerId: passenger.id,
      });
      
      return bookingResponse.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
    },
  });
}

export function useUpdateBooking() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<InsertBooking> }) => {
      const response = await apiRequest("PUT", `/api/bookings/${id}`, updates);
      return response.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      queryClient.invalidateQueries({ queryKey: ["/api/bookings", variables.id] });
    },
  });
}
