import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dashboard from "@/pages/Dashboard";
import Reporting from "@/pages/Reporting";
import Business from "@/pages/Business";
import Accounting from "@/pages/Accounting";
import Production from "@/pages/Production";
import QualityControl from "@/pages/QualityControl";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/reporting" component={Reporting} />
      <Route path="/business" component={Business} />
      <Route path="/accounting" component={Accounting} />
      <Route path="/production" component={Production} />
      <Route path="/quality-control" component={QualityControl} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
