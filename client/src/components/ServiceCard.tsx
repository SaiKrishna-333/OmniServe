import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Clock } from "lucide-react";

interface ServiceCardProps {
  id: string;
  name: string;
  type: 'food' | 'home' | 'grocery';
  location: string;
  rating: number;
  deliveryTime: string;
  image?: string;
  minPrice: number;
}

const categoryColors = {
  food: 'bg-chart-2/10 text-chart-2 border-chart-2/30',
  home: 'bg-chart-3/10 text-chart-3 border-chart-3/30',
  grocery: 'bg-chart-4/10 text-chart-4 border-chart-4/30'
};

const categoryGradients = {
  food: 'from-chart-2/20 to-chart-2/5',
  home: 'from-chart-3/20 to-chart-3/5',
  grocery: 'from-chart-4/20 to-chart-4/5'
};

export default function ServiceCard({ id, name, type, location, rating, deliveryTime, minPrice }: ServiceCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-200" data-testid={`card-service-${id}`}>
      <div className={`aspect-video bg-gradient-to-br ${categoryGradients[type]} flex items-center justify-center relative`}>
        <Badge className={`absolute top-3 right-3 ${categoryColors[type]}`}>
          {type.charAt(0).toUpperCase() + type.slice(1)}
        </Badge>
        <div className="text-6xl opacity-20">
          {type === 'food' ? '🍕' : type === 'home' ? '🔧' : '🛒'}
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-lg mb-1">{name}</h3>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {location}
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-chart-5 text-chart-5" />
              {rating}
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="w-3 h-3" />
            {deliveryTime}
          </div>
          <div className="text-sm font-medium">
            From ₹{minPrice}
          </div>
        </div>
        
        <Button 
          className="w-full" 
          data-testid={`button-order-${id}`}
          onClick={() => console.log(`Order from ${name}`)}
        >
          Order Now
        </Button>
      </div>
    </Card>
  );
}
