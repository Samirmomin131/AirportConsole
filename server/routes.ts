import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFlightSchema, insertPassengerSchema, insertBookingSchema } from "@shared/schema";
import { randomBytes } from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  // Airlines
  app.get("/api/airlines", async (req, res) => {
    try {
      const airlines = await storage.getAirlines();
      res.json(airlines);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch airlines" });
    }
  });

  // Flights
  app.get("/api/flights", async (req, res) => {
    try {
      const { origin, destination, date } = req.query;
      const flights = await storage.searchFlights(
        origin as string,
        destination as string,
        date as string
      );
      res.json(flights);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch flights" });
    }
  });

  app.get("/api/flights/:id", async (req, res) => {
    try {
      const flight = await storage.getFlightWithAirline(req.params.id);
      if (!flight) {
        return res.status(404).json({ message: "Flight not found" });
      }
      res.json(flight);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch flight" });
    }
  });

  app.post("/api/flights", async (req, res) => {
    try {
      const result = insertFlightSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: "Invalid flight data", errors: result.error.errors });
      }

      const flight = await storage.createFlight(result.data);
      res.status(201).json(flight);
    } catch (error) {
      res.status(500).json({ message: "Failed to create flight" });
    }
  });

  app.put("/api/flights/:id", async (req, res) => {
    try {
      const flight = await storage.updateFlight(req.params.id, req.body);
      if (!flight) {
        return res.status(404).json({ message: "Flight not found" });
      }
      res.json(flight);
    } catch (error) {
      res.status(500).json({ message: "Failed to update flight" });
    }
  });

  app.delete("/api/flights/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteFlight(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Flight not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete flight" });
    }
  });

  // Passengers
  app.post("/api/passengers", async (req, res) => {
    try {
      const result = insertPassengerSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: "Invalid passenger data", errors: result.error.errors });
      }

      const passenger = await storage.createPassenger(result.data);
      res.status(201).json(passenger);
    } catch (error) {
      res.status(500).json({ message: "Failed to create passenger" });
    }
  });

  // Bookings
  app.post("/api/bookings", async (req, res) => {
    try {
      const bookingData = {
        ...req.body,
        bookingReference: randomBytes(3).toString('hex').toUpperCase()
      };

      const result = insertBookingSchema.safeParse(bookingData);
      if (!result.success) {
        return res.status(400).json({ message: "Invalid booking data", errors: result.error.errors });
      }

      const booking = await storage.createBooking(result.data);
      res.status(201).json(booking);
    } catch (error) {
      res.status(500).json({ message: "Failed to create booking" });
    }
  });

  app.get("/api/bookings/reference/:reference", async (req, res) => {
    try {
      const booking = await storage.getBookingByReference(req.params.reference);
      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }
      res.json(booking);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch booking" });
    }
  });

  app.put("/api/bookings/:id", async (req, res) => {
    try {
      const booking = await storage.updateBooking(req.params.id, req.body);
      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }
      res.json(booking);
    } catch (error) {
      res.status(500).json({ message: "Failed to update booking" });
    }
  });

  // Seat Maps
  app.get("/api/flights/:id/seats", async (req, res) => {
    try {
      const seats = await storage.getSeatMapByFlight(req.params.id);
      res.json(seats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch seat map" });
    }
  });

  app.put("/api/flights/:flightId/seats/:seatNumber", async (req, res) => {
    try {
      const { isAvailable } = req.body;
      const seat = await storage.updateSeat(req.params.flightId, req.params.seatNumber, isAvailable);
      if (!seat) {
        return res.status(404).json({ message: "Seat not found" });
      }
      res.json(seat);
    } catch (error) {
      res.status(500).json({ message: "Failed to update seat" });
    }
  });

  // Dashboard stats
  app.get("/api/stats", async (req, res) => {
    try {
      const flights = await storage.getFlights();
      const bookings = await storage.getBookings();
      
      const stats = {
        activeFlights: flights.length,
        passengersToday: bookings.length * 1.2, // Mock calculation
        delayedFlights: flights.filter(f => f.status === "delayed").length,
        availableGates: Math.floor(Math.random() * 10) + 5, // Mock data
      };

      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
