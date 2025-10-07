import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/Header";
import Home from "@/pages/Home";
import Orders from "@/pages/Orders";
import Auth from "@/pages/Auth";
import NotFound from "@/pages/not-found";

function Router() {
  const [location, setLocation] = useLocation();
  const isAuthPage = location === '/auth';

  return (
    <div className="min-h-screen">
      {!isAuthPage && (
        <Header
          cartCount={2}
          onMenuClick={() => console.log('Menu clicked')}
          onCartClick={() => console.log('Cart clicked')}
          onProfileClick={() => setLocation('/auth')}
        />
      )}
      
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/orders" component={Orders} />
        <Route path="/auth" component={Auth} />
        <Route component={NotFound} />
      </Switch>
    </div>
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
