import { Button } from "@/components/ui/button";
import { Sparkles, ShoppingBag, Home, UtensilsCrossed } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[500px] md:min-h-[600px] bg-gradient-to-br from-primary/10 via-background to-chart-2/10">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              AI-Powered Recommendations
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              All Your Services
              <span className="block text-primary">In One Place</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              Order food, book home services, and shop groceries seamlessly. Get AI-powered recommendations and track everything in real-time.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" data-testid="button-get-started">
                Get Started
              </Button>
              <Button size="lg" variant="outline" data-testid="button-explore-services">
                Explore Services
              </Button>
            </div>
            <div className="flex items-center gap-8 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-muted border-2 border-background flex items-center justify-center text-sm font-medium"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="font-semibold">10,000+ Happy Users</div>
                <div className="text-muted-foreground">Across all services</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-chart-2/20 rounded-xl p-6 border border-chart-2/30 hover-elevate">
                  <UtensilsCrossed className="w-8 h-8 text-chart-2 mb-3" />
                  <h3 className="font-semibold mb-1">Food Delivery</h3>
                  <p className="text-sm text-muted-foreground">From your favorite restaurants</p>
                </div>
                <div className="bg-chart-4/20 rounded-xl p-6 border border-chart-4/30 hover-elevate">
                  <ShoppingBag className="w-8 h-8 text-chart-4 mb-3" />
                  <h3 className="font-semibold mb-1">Grocery</h3>
                  <p className="text-sm text-muted-foreground">Fresh produce delivered</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-chart-3/20 rounded-xl p-6 border border-chart-3/30 hover-elevate">
                  <Home className="w-8 h-8 text-chart-3 mb-3" />
                  <h3 className="font-semibold mb-1">Home Services</h3>
                  <p className="text-sm text-muted-foreground">Expert professionals</p>
                </div>
                <div className="bg-primary/20 rounded-xl p-6 border border-primary/30 hover-elevate">
                  <Sparkles className="w-8 h-8 text-primary mb-3" />
                  <h3 className="font-semibold mb-1">AI Suggestions</h3>
                  <p className="text-sm text-muted-foreground">Personalized for you</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
