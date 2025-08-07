# AirportCentral - Professional Airport Management System

## Overview

AirportCentral is a comprehensive full-stack airport management system built with React.js and Express.js. The application provides both administrative and passenger-facing functionality, enabling flight management, passenger check-in, seat selection, and digital boarding pass generation. The system is designed to handle real-time flight operations with a modern, responsive user interface using the shadcn/ui component library.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Framework**: shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with custom airport-themed color variables
- **Routing**: wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Charts**: Chart.js with react-chartjs-2 for dashboard analytics

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with structured route handlers
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Validation**: Shared Zod schemas between client and server
- **Development**: Hot reload with Vite integration in development mode

### Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless database
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Session Storage**: PostgreSQL-based session storage with connect-pg-simple
- **File Structure**: Shared schema definitions between client and server

### Core Data Models
- **Airlines**: Airline information with codes and logos
- **Flights**: Flight details including routes, schedules, and status
- **Passengers**: Passenger information and contact details
- **Bookings**: Reservation system linking passengers to flights
- **Seat Maps**: Dynamic seat allocation and availability tracking

### Key Features Implementation
- **Flight Search**: Advanced filtering by origin, destination, date, and status
- **Check-in System**: Online check-in with seat selection interface
- **Boarding Pass Generation**: PDF generation with QR codes for validation
- **Admin Dashboard**: Real-time statistics and flight management
- **Responsive Design**: Mobile-first approach with adaptive navigation

### Development Architecture
- **Monorepo Structure**: Client, server, and shared code in single repository
- **Build Process**: Separate builds for frontend (Vite) and backend (esbuild)
- **Development Server**: Integrated Vite dev server with Express API proxy
- **Type Safety**: End-to-end TypeScript with shared type definitions

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle ORM**: Type-safe database operations and migrations

### UI and Styling
- **Radix UI**: Headless UI component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide Icons**: Icon library with React components
- **Font Awesome**: Additional icon library for aviation-specific icons

### Development Tools
- **Vite**: Frontend build tool and development server
- **esbuild**: Backend build tool for production
- **TypeScript**: Type checking and compilation
- **Replit Integration**: Development environment integration with runtime error overlay

### Chart and Data Visualization
- **Chart.js**: Canvas-based charts for dashboard analytics
- **react-chartjs-2**: React wrapper for Chart.js integration

### PDF and Document Generation
- **jsPDF**: Client-side PDF generation for boarding passes
- **html2canvas**: HTML to canvas conversion for PDF creation
- **QR Code Generation**: React QR code component for boarding pass validation

### Form and Input Handling
- **React Hook Form**: Form state management and validation
- **Zod**: Schema validation and type inference
- **date-fns**: Date manipulation and formatting utilities