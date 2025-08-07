import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NavigationHeader from "@/components/navigation-header";
import Dashboard from "@/pages/dashboard";
import Flights from "@/pages/flights";
import Passengers from "@/pages/passengers";
import CheckIn from "@/pages/checkin";
import BoardingPass from "@/pages/boarding-pass";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/flights" component={Flights} />
      <Route path="/passengers" component={Passengers} />
      <Route path="/checkin" component={CheckIn} />
      <Route path="/boarding-pass" component={BoardingPass} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-slate-100">
          <NavigationHeader />
          <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <Router />
          </main>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
