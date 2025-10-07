import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Clock, TrendingUp } from "lucide-react";
import foodImage1 from "@assets/stock_images/food_delivery_f4f02d8c.jpg";
import foodImage2 from "@assets/stock_images/food_delivery_17c5c4fc.jpg";
import homeImage1 from "@assets/stock_images/home_repair_service__4591c3fd.jpg";
import homeImage2 from "@assets/stock_images/home_repair_service__5bee3e72.jpg";
import groceryImage1 from "@assets/stock_images/fresh_grocery_shoppi_f486db40.jpg";
import groceryImage2 from "@assets/stock_images/fresh_grocery_shoppi_d81e007f.jpg";

interface ServiceCardProps {
  id: string;
  name: string;
  type: 'food' | 'home' | 'grocery';
  location: string;
  rating: number;
  deliveryTime: string;
  minPrice: number;
}

const serviceImages = {
  food: [foodImage1, foodImage2],
  home: [homeImage1, homeImage2],
  grocery: [groceryImage1, groceryImage2]
};

const categoryColors = {
  food: 'bg-chart-2/10 text-chart-2 border-chart-2/30',
  home: 'bg-chart-3/10 text-chart-3 border-chart-3/30',
  grocery: 'bg-chart-4/10 text-chart-4 border-chart-4/30'
};

export default function ServiceCard({ id, name, type, location, rating, deliveryTime, minPrice }: ServiceCardProps) {
  const imageIndex = parseInt(id) % 2;
  const image = serviceImages[type][imageIndex];
  
  return (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm" data-testid={`card-service-${id}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        
        <Badge className={`absolute top-4 right-4 ${categoryColors[type]} backdrop-blur-sm`}>
          {type.charAt(0).toUpperCase() + type.slice(1)}
        </Badge>
        
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-bold text-2xl text-white mb-1">{name}</h3>
          <div className="flex items-center gap-3 text-white/90 text-sm">
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {location}
            </div>
            <div className="flex items-center gap-1 bg-chart-5/90 px-2 py-0.5 rounded-full">
              <Star className="w-3 h-3 fill-white" />
              {rating}
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1 text-chart-4 text-sm font-medium">
            <TrendingUp className="w-4 h-4" />
            <span>Popular</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-xs text-muted-foreground mb-0.5">Starting from</div>
            <div className="text-2xl font-bold">₹{minPrice}</div>
          </div>
          <Button 
            className="flex-1 h-11"
            data-testid={`button-order-${id}`}
            onClick={() => console.log(`Order from ${name}`)}
          >
            Order Now
          </Button>
        </div>
      </div>
    </Card>
  );
}
