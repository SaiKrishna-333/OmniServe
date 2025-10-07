import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, ArrowRight, Play } from "lucide-react";
import heroImage from "@assets/stock_images/modern_city_lifestyl_9fbf6a1f.jpg";

export default function Hero() {
  return (
    <section className="relative min-h-[700px] overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-chart-3/5 to-chart-2/10"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(var(--primary-rgb),0.1),transparent_50%)]"></div>
      
      {/* Hero Image with Overlay */}
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-30 lg:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10"></div>
        <img 
          src={heroImage} 
          alt="Modern lifestyle" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 z-10">
            <Badge className="inline-flex items-center gap-2 bg-primary/10 text-primary border-primary/20 px-4 py-2 hover-elevate">
              <Sparkles className="w-4 h-4" />
              <span className="font-medium">AI-Powered Smart Services</span>
            </Badge>
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight">
                Your Life,
                <span className="block bg-gradient-to-r from-primary via-chart-3 to-chart-2 bg-clip-text text-transparent">
                  Simplified
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
                One platform for all your needs. Order food, book services, shop groceries - all with AI recommendations and real-time tracking.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="text-base px-8 h-14 group"
                data-testid="button-get-started"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-base px-8 h-14 backdrop-blur-sm"
                data-testid="button-watch-demo"
              >
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-12 pt-6">
              <div className="space-y-1">
                <div className="text-3xl font-bold">50K+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold">100K+</div>
                <div className="text-sm text-muted-foreground">Orders Delivered</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold">4.9★</div>
                <div className="text-sm text-muted-foreground">User Rating</div>
              </div>
            </div>
          </div>

          {/* Feature Cards - Only visible on larger screens */}
          <div className="hidden lg:block relative z-10">
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: "Lightning Fast", desc: "30 min delivery", color: "from-chart-2/20 to-chart-2/5", border: "border-chart-2/30" },
                { title: "AI Powered", desc: "Smart suggestions", color: "from-primary/20 to-primary/5", border: "border-primary/30" },
                { title: "24/7 Support", desc: "Always here", color: "from-chart-3/20 to-chart-3/5", border: "border-chart-3/30" },
                { title: "Secure Pay", desc: "100% safe", color: "from-chart-4/20 to-chart-4/5", border: "border-chart-4/30" }
              ].map((feature, i) => (
                <div
                  key={i}
                  className={`bg-gradient-to-br ${feature.color} backdrop-blur-xl border ${feature.border} rounded-2xl p-6 hover:scale-105 transition-transform duration-300`}
                >
                  <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
}
