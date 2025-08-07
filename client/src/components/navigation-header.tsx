import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: "fas fa-tachometer-alt",
  },
  {
    label: "Flights",
    path: "/flights",
    icon: "fas fa-plane-departure",
  },
  {
    label: "Passengers",
    path: "/passengers",
    icon: "fas fa-users",
  },
  {
    label: "Check-in",
    path: "/checkin",
    icon: "fas fa-check-circle",
  },
  {
    label: "Boarding Pass",
    path: "/boarding-pass",
    icon: "fas fa-qrcode",
  },
];

export default function NavigationHeader() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const isActive = (path: string) => {
    if (path === "/dashboard" && location === "/") return true;
    return location === path;
  };

  return (
    <header className="bg-white shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <i className="fas fa-plane text-primary text-2xl mr-3"></i>
            <h1 className="text-xl font-bold text-slate-900">AirportCentral</h1>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <button
                  className={`airport-nav-tab ${
                    isActive(item.path) ? "active" : ""
                  }`}
                >
                  <i className={`${item.icon} mr-2`}></i>
                  {item.label}
                </button>
              </Link>
            ))}
          </nav>
          
          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <i className="fas fa-bars text-xl"></i>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <div className="flex items-center mb-8">
                  <i className="fas fa-plane text-primary text-2xl mr-3"></i>
                  <h2 className="text-lg font-bold">AirportCentral</h2>
                </div>
                <nav className="space-y-4">
                  {navItems.map((item) => (
                    <Link key={item.path} href={item.path}>
                      <button
                        className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium ${
                          isActive(item.path)
                            ? "bg-primary text-white"
                            : "text-slate-700 hover:bg-slate-100"
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <i className={`${item.icon} mr-2`}></i>
                        {item.label}
                      </button>
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
          
          {/* User Section */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-slate-600 hover:text-slate-900">
              <i className="fas fa-bell text-lg"></i>
            </button>
            <div className="flex items-center space-x-2">
              <img
                className="h-8 w-8 rounded-full"
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
                alt="Admin avatar"
              />
              <span className="text-sm font-medium text-slate-700">Admin User</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
