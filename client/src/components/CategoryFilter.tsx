import { Button } from "@/components/ui/button";
import { UtensilsCrossed, Home, ShoppingBag, Sparkles } from "lucide-react";

const categories = [
  { id: 'all', label: 'All Services', icon: Sparkles, gradient: 'from-primary to-chart-3' },
  { id: 'food', label: 'Food Delivery', icon: UtensilsCrossed, gradient: 'from-chart-2 to-chart-5' },
  { id: 'home', label: 'Home Services', icon: Home, gradient: 'from-chart-3 to-primary' },
  { id: 'grocery', label: 'Grocery', icon: ShoppingBag, gradient: 'from-chart-4 to-chart-2' },
];

interface CategoryFilterProps {
  selected: string;
  onSelect: (category: string) => void;
}

export default function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category) => {
        const Icon = category.icon;
        const isSelected = selected === category.id;
        
        return (
          <Button
            key={category.id}
            variant={isSelected ? "default" : "outline"}
            className={`
              flex items-center gap-2.5 whitespace-nowrap rounded-full px-6 h-12 text-base font-medium transition-all
              ${isSelected 
                ? `bg-gradient-to-r ${category.gradient} shadow-lg shadow-primary/25 scale-105` 
                : 'hover:scale-105 backdrop-blur-sm'
              }
            `}
            data-testid={`button-category-${category.id}`}
            onClick={() => onSelect(category.id)}
          >
            <Icon className="w-5 h-5" />
            {category.label}
          </Button>
        );
      })}
    </div>
  );
}
