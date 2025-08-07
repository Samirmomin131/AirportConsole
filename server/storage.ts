import { 
  type Airline, 
  type Flight, 
  type Passenger, 
  type Booking, 
  type SeatMap,
  type InsertAirline, 
  type InsertFlight, 
  type InsertPassenger, 
  type InsertBooking, 
  type InsertSeatMap,
  type FlightWithAirline,
  type BookingWithDetails
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Airlines
  createAirline(airline: InsertAirline): Promise<Airline>;
  getAirlines(): Promise<Airline[]>;
  getAirlineById(id: string): Promise<Airline | undefined>;

  // Flights
  createFlight(flight: InsertFlight): Promise<Flight>;
  getFlights(): Promise<Flight[]>;
  getFlightsWithAirlines(): Promise<FlightWithAirline[]>;
  getFlightById(id: string): Promise<Flight | undefined>;
  getFlightWithAirline(id: string): Promise<FlightWithAirline | undefined>;
  updateFlight(id: string, updates: Partial<Flight>): Promise<Flight | undefined>;
  deleteFlight(id: string): Promise<boolean>;
  searchFlights(origin?: string, destination?: string, date?: string): Promise<FlightWithAirline[]>;

  // Passengers
  createPassenger(passenger: InsertPassenger): Promise<Passenger>;
  getPassengerById(id: string): Promise<Passenger | undefined>;
  getPassengerByEmail(email: string): Promise<Passenger | undefined>;

  // Bookings
  createBooking(booking: InsertBooking): Promise<Booking>;
  getBookings(): Promise<Booking[]>;
  getBookingById(id: string): Promise<Booking | undefined>;
  getBookingByReference(reference: string): Promise<BookingWithDetails | undefined>;
  getBookingsByPassenger(passengerId: string): Promise<BookingWithDetails[]>;
  updateBooking(id: string, updates: Partial<Booking>): Promise<Booking | undefined>;

  // Seat Maps
  createSeatMap(seatMap: InsertSeatMap): Promise<SeatMap>;
  getSeatMapByFlight(flightId: string): Promise<SeatMap[]>;
  updateSeat(flightId: string, seatNumber: string, isAvailable: boolean): Promise<SeatMap | undefined>;
}

export class MemStorage implements IStorage {
  private airlines: Map<string, Airline> = new Map();
  private flights: Map<string, Flight> = new Map();
  private passengers: Map<string, Passenger> = new Map();
  private bookings: Map<string, Booking> = new Map();
  private seatMaps: Map<string, SeatMap> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Seed airlines
    const airlines = [
      { name: "American Airlines", code: "AA", logo: "https://logos.world/american-airlines/aa-logo/" },
      { name: "United Airlines", code: "UA", logo: "https://logos.world/united-airlines/ua-logo/" },
      { name: "Delta Air Lines", code: "DL", logo: "https://logos.world/delta-airlines/dl-logo/" },
    ];

    airlines.forEach(airline => {
      const id = randomUUID();
      this.airlines.set(id, { id, ...airline, logo: airline.logo || null });
    });

    // Seed flights
    const airlineIds = Array.from(this.airlines.keys());
    const flights = [
      {
        flightNumber: "AA1234",
        airlineId: airlineIds[0],
        origin: "ATL",
        destination: "JFK",
        departureTime: new Date("2024-12-15T14:30:00Z"),
        arrivalTime: new Date("2024-12-15T17:45:00Z"),
        gate: "A12",
        terminal: "T1",
        status: "scheduled",
        aircraft: "Boeing 737-800",
        capacity: 150,
        price: 29900,
      },
      {
        flightNumber: "UA567",
        airlineId: airlineIds[1],
        origin: "ATL",
        destination: "LAX",
        departureTime: new Date("2024-12-15T15:15:00Z"),
        arrivalTime: new Date("2024-12-15T17:30:00Z"),
        gate: "B7",
        terminal: "T2",
        status: "delayed",
        aircraft: "Boeing 777-200",
        capacity: 300,
        price: 27900,
      },
      {
        flightNumber: "DL890",
        airlineId: airlineIds[2],
        origin: "ATL",
        destination: "MIA",
        departureTime: new Date("2024-12-15T16:00:00Z"),
        arrivalTime: new Date("2024-12-15T18:15:00Z"),
        gate: "C15",
        terminal: "T1",
        status: "boarding",
        aircraft: "Airbus A320",
        capacity: 180,
        price: 19900,
      },
    ];

    flights.forEach(flight => {
      const id = randomUUID();
      this.flights.set(id, { 
        id, 
        ...flight, 
        gate: flight.gate || null,
        terminal: flight.terminal || null,
        aircraft: flight.aircraft || null
      });

      // Generate seat map
      this.generateSeatMap(id, flight.aircraft);
    });
  }

  private generateSeatMap(flightId: string, aircraft: string) {
    const seats: InsertSeatMap[] = [];
    
    if (aircraft === "Boeing 737-800") {
      // Business class: rows 1-3, seats A-D
      for (let row = 1; row <= 3; row++) {
        ['A', 'B', 'C', 'D'].forEach((letter, index) => {
          seats.push({
            flightId,
            seatNumber: `${row}${letter}`,
            seatClass: "business",
            isAvailable: true,
            isWindow: index === 0 || index === 3,
            isAisle: index === 1 || index === 2,
          });
        });
      }

      // Economy class: rows 4-25, seats A-F
      for (let row = 4; row <= 25; row++) {
        ['A', 'B', 'C', 'D', 'E', 'F'].forEach((letter, index) => {
          seats.push({
            flightId,
            seatNumber: `${row}${letter}`,
            seatClass: "economy",
            isAvailable: row !== 5 || letter !== 'D', // Make 5D unavailable
            isWindow: index === 0 || index === 5,
            isAisle: index === 2 || index === 3,
          });
        });
      }
    }

    seats.forEach(seat => {
      const id = randomUUID();
      this.seatMaps.set(id, { 
        id, 
        ...seat,
        isAvailable: seat.isAvailable ?? true,
        isWindow: seat.isWindow ?? false,
        isAisle: seat.isAisle ?? false
      });
    });
  }

  // Airlines
  async createAirline(airline: InsertAirline): Promise<Airline> {
    const id = randomUUID();
    const newAirline: Airline = { 
      id, 
      ...airline,
      logo: airline.logo || null
    };
    this.airlines.set(id, newAirline);
    return newAirline;
  }

  async getAirlines(): Promise<Airline[]> {
    return Array.from(this.airlines.values());
  }

  async getAirlineById(id: string): Promise<Airline | undefined> {
    return this.airlines.get(id);
  }

  // Flights
  async createFlight(flight: InsertFlight): Promise<Flight> {
    const id = randomUUID();
    const newFlight: Flight = { 
      id, 
      ...flight,
      status: flight.status || "scheduled",
      gate: flight.gate || null,
      terminal: flight.terminal || null,
      aircraft: flight.aircraft || null,
      capacity: flight.capacity || 150
    };
    this.flights.set(id, newFlight);
    return newFlight;
  }

  async getFlights(): Promise<Flight[]> {
    return Array.from(this.flights.values());
  }

  async getFlightsWithAirlines(): Promise<FlightWithAirline[]> {
    const flights = Array.from(this.flights.values());
    return flights.map(flight => ({
      ...flight,
      airline: this.airlines.get(flight.airlineId)!,
    }));
  }

  async getFlightById(id: string): Promise<Flight | undefined> {
    return this.flights.get(id);
  }

  async getFlightWithAirline(id: string): Promise<FlightWithAirline | undefined> {
    const flight = this.flights.get(id);
    if (!flight) return undefined;
    
    const airline = this.airlines.get(flight.airlineId);
    if (!airline) return undefined;

    return { ...flight, airline };
  }

  async updateFlight(id: string, updates: Partial<Flight>): Promise<Flight | undefined> {
    const flight = this.flights.get(id);
    if (!flight) return undefined;

    const updatedFlight = { ...flight, ...updates };
    this.flights.set(id, updatedFlight);
    return updatedFlight;
  }

  async deleteFlight(id: string): Promise<boolean> {
    return this.flights.delete(id);
  }

  async searchFlights(origin?: string, destination?: string, date?: string): Promise<FlightWithAirline[]> {
    let flights = await this.getFlightsWithAirlines();

    if (origin) {
      flights = flights.filter(flight => 
        flight.origin.toLowerCase().includes(origin.toLowerCase())
      );
    }

    if (destination) {
      flights = flights.filter(flight => 
        flight.destination.toLowerCase().includes(destination.toLowerCase())
      );
    }

    if (date) {
      const searchDate = new Date(date);
      flights = flights.filter(flight => {
        const flightDate = new Date(flight.departureTime);
        return flightDate.toDateString() === searchDate.toDateString();
      });
    }

    return flights;
  }

  // Passengers
  async createPassenger(passenger: InsertPassenger): Promise<Passenger> {
    const id = randomUUID();
    const newPassenger: Passenger = { 
      id, 
      ...passenger,
      phone: passenger.phone || null,
      passportNumber: passenger.passportNumber || null
    };
    this.passengers.set(id, newPassenger);
    return newPassenger;
  }

  async getPassengerById(id: string): Promise<Passenger | undefined> {
    return this.passengers.get(id);
  }

  async getPassengerByEmail(email: string): Promise<Passenger | undefined> {
    return Array.from(this.passengers.values()).find(
      passenger => passenger.email === email
    );
  }

  // Bookings
  async createBooking(booking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const newBooking: Booking = { 
      id, 
      ...booking,
      seatNumber: booking.seatNumber || null,
      checkedIn: booking.checkedIn ?? false,
      boardingPassGenerated: booking.boardingPassGenerated ?? false,
      createdAt: new Date()
    };
    this.bookings.set(id, newBooking);
    return newBooking;
  }

  async getBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values());
  }

  async getBookingById(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async getBookingByReference(reference: string): Promise<BookingWithDetails | undefined> {
    const booking = Array.from(this.bookings.values()).find(
      b => b.bookingReference === reference
    );
    if (!booking) return undefined;

    const passenger = this.passengers.get(booking.passengerId);
    const flight = await this.getFlightWithAirline(booking.flightId);
    
    if (!passenger || !flight) return undefined;

    return { ...booking, passenger, flight };
  }

  async getBookingsByPassenger(passengerId: string): Promise<BookingWithDetails[]> {
    const bookings = Array.from(this.bookings.values()).filter(
      b => b.passengerId === passengerId
    );

    const result: BookingWithDetails[] = [];
    for (const booking of bookings) {
      const passenger = this.passengers.get(booking.passengerId);
      const flight = await this.getFlightWithAirline(booking.flightId);
      
      if (passenger && flight) {
        result.push({ ...booking, passenger, flight });
      }
    }

    return result;
  }

  async updateBooking(id: string, updates: Partial<Booking>): Promise<Booking | undefined> {
    const booking = this.bookings.get(id);
    if (!booking) return undefined;

    const updatedBooking = { ...booking, ...updates };
    this.bookings.set(id, updatedBooking);
    return updatedBooking;
  }

  // Seat Maps
  async createSeatMap(seatMap: InsertSeatMap): Promise<SeatMap> {
    const id = randomUUID();
    const newSeatMap: SeatMap = { 
      id, 
      ...seatMap,
      isAvailable: seatMap.isAvailable ?? true,
      isWindow: seatMap.isWindow ?? false,
      isAisle: seatMap.isAisle ?? false
    };
    this.seatMaps.set(id, newSeatMap);
    return newSeatMap;
  }

  async getSeatMapByFlight(flightId: string): Promise<SeatMap[]> {
    return Array.from(this.seatMaps.values()).filter(
      seat => seat.flightId === flightId
    );
  }

  async updateSeat(flightId: string, seatNumber: string, isAvailable: boolean): Promise<SeatMap | undefined> {
    const seat = Array.from(this.seatMaps.values()).find(
      s => s.flightId === flightId && s.seatNumber === seatNumber
    );
    
    if (!seat) return undefined;

    const updatedSeat = { ...seat, isAvailable };
    this.seatMaps.set(seat.id, updatedSeat);
    return updatedSeat;
  }
}

export const storage = new MemStorage();
