import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const airlines = pgTable("airlines", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  code: text("code").notNull().unique(),
  logo: text("logo"),
});

export const flights = pgTable("flights", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  flightNumber: text("flight_number").notNull().unique(),
  airlineId: varchar("airline_id").references(() => airlines.id).notNull(),
  origin: text("origin").notNull(),
  destination: text("destination").notNull(),
  departureTime: timestamp("departure_time").notNull(),
  arrivalTime: timestamp("arrival_time").notNull(),
  gate: text("gate"),
  terminal: text("terminal"),
  status: text("status").notNull().default("scheduled"), // scheduled, boarding, departed, delayed, cancelled
  aircraft: text("aircraft"),
  capacity: integer("capacity").notNull().default(150),
  price: integer("price").notNull(), // in cents
});

export const passengers = pgTable("passengers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  passportNumber: text("passport_number"),
});

export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  bookingReference: text("booking_reference").notNull().unique(),
  passengerId: varchar("passenger_id").references(() => passengers.id).notNull(),
  flightId: varchar("flight_id").references(() => flights.id).notNull(),
  seatNumber: text("seat_number"),
  checkedIn: boolean("checked_in").notNull().default(false),
  boardingPassGenerated: boolean("boarding_pass_generated").notNull().default(false),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const seatMap = pgTable("seat_map", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  flightId: varchar("flight_id").references(() => flights.id).notNull(),
  seatNumber: text("seat_number").notNull(),
  seatClass: text("seat_class").notNull(), // business, economy
  isAvailable: boolean("is_available").notNull().default(true),
  isWindow: boolean("is_window").notNull().default(false),
  isAisle: boolean("is_aisle").notNull().default(false),
});

// Insert schemas
export const insertAirlineSchema = createInsertSchema(airlines).omit({
  id: true,
});

export const insertFlightSchema = createInsertSchema(flights).omit({
  id: true,
});

export const insertPassengerSchema = createInsertSchema(passengers).omit({
  id: true,
});

export const insertBookingSchema = createInsertSchema(bookings).omit({
  id: true,
  createdAt: true,
});

export const insertSeatMapSchema = createInsertSchema(seatMap).omit({
  id: true,
});

// Types
export type Airline = typeof airlines.$inferSelect;
export type Flight = typeof flights.$inferSelect;
export type Passenger = typeof passengers.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
export type SeatMap = typeof seatMap.$inferSelect;

export type InsertAirline = z.infer<typeof insertAirlineSchema>;
export type InsertFlight = z.infer<typeof insertFlightSchema>;
export type InsertPassenger = z.infer<typeof insertPassengerSchema>;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type InsertSeatMap = z.infer<typeof insertSeatMapSchema>;

// Extended types for UI
export type FlightWithAirline = Flight & {
  airline: Airline;
};

export type BookingWithDetails = Booking & {
  passenger: Passenger;
  flight: FlightWithAirline;
};
